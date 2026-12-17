// 局域网对战服务端（零依赖 WebSocket + 房间/倒计时/成绩协调）。
// 浏览器本地跑物理；服务器只做房间名单、3-2-1-GO、20Hz 状态转发、名次与结算。
import crypto from 'node:crypto';

const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
export const PLAYER_COLORS = [0xffd23f, 0x4da3ff, 0xff5c5c, 0x4cd964, 0xb07cff, 0xff9f43, 0x2ee6d6, 0xf2f5f8];
const ALLOWED_VEHICLES = new Set(['otk_kz', 'acfl', 'trkg200', 'trkg206', 'trkg225']);
const MAX_PLAYERS = 7;

class MiniWS {
  constructor(socket, onmessage, onclose) {
    this.socket = socket;
    this.onmessage = onmessage;
    this.onclose = onclose;
    this.buf = Buffer.alloc(0);
    this.frag = null;
    this.closed = false;
    this.fired = false;
    socket.on('data', (d) => this._data(d));
    socket.on('close', () => this.close());
    socket.on('error', () => this.close());
  }

  _data(chunk) {
    if (this.closed) return;
    this.buf = Buffer.concat([this.buf, chunk]);
    this._drain();
  }

  _drain() {
    for (;;) {
      const b = this.buf;
      if (b.length < 2) return;
      const b0 = b[0], b1 = b[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f;
      let off = 2;
      if (len === 126) {
        if (b.length < 4) return;
        len = b.readUInt16BE(2); off = 4;
      } else if (len === 127) {
        if (b.length < 10) return;
        len = Number(b.readBigUInt64BE(2)); off = 10;
      }
      let mask = null;
      if (masked) {
        if (b.length < off + 4) return;
        mask = b.subarray(off, off + 4); off += 4;
      }
      if (b.length < off + len) return;
      let payload = b.subarray(off, off + len);
      if (mask) {
        const out = Buffer.allocUnsafe(len);
        for (let i = 0; i < len; i++) out[i] = payload[i] ^ mask[i & 3];
        payload = out;
      } else payload = Buffer.from(payload);
      this.buf = b.subarray(off + len);
      this._frame(fin, opcode, payload);
      if (this.closed) return;
    }
  }

  _frame(fin, opcode, payload) {
    if (opcode === 0x8) { this.close(); return; }
    if (opcode === 0x9) { this._raw(0xa, payload); return; }
    if (opcode === 0xa) return;
    if (opcode === 0x1 || opcode === 0x0) {
      this.frag = this.frag ? Buffer.concat([this.frag, payload]) : payload;
      if (fin) {
        const txt = this.frag.toString('utf8');
        this.frag = null;
        try { this.onmessage && this.onmessage(txt); } catch (e) { console.warn('[lan] handler error', e); }
      }
    }
  }

  _raw(opcode, payload) {
    if (this.closed) return;
    const len = payload.length;
    let header;
    if (len < 126) header = Buffer.from([0x80 | opcode, len]);
    else if (len < 65536) {
      header = Buffer.alloc(4); header[0] = 0x80 | opcode; header[1] = 126; header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.alloc(10); header[0] = 0x80 | opcode; header[1] = 127; header.writeBigUInt64BE(BigInt(len), 2);
    }
    try { this.socket.write(Buffer.concat([header, payload])); } catch (_) { /* ignore */ }
  }

  send(text) {
    if (this.closed) return;
    this._raw(0x1, Buffer.from(text, 'utf8'));
  }

  close() {
    if (this.closed) return;
    try { this._raw(0x8, Buffer.alloc(0)); } catch (_) { /* ignore */ }
    this.closed = true;
    try { this.socket.end(); } catch (_) { /* ignore */ }
    if (!this.fired) { this.fired = true; try { this.onclose && this.onclose(); } catch (_) { /* ignore */ } }
  }
}

const cleanName = (raw) => {
  const s = String(raw == null ? '' : raw).replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 10);
  return s || '车手';
};
const num = (v, lo, hi, dflt = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : dflt;
};
const r3 = (v) => Math.round(v * 1000) / 1000;

export function attachLanServer(httpServer, opts = {}) {
  const DEFAULT_LAPS = Math.max(1, Math.min(9, Math.floor(Number(opts.laps ?? process.env.LAN_LAPS ?? 3)) || 3));
  // 房间设置：圈数 1..9；比赛时间 0 = 不限时（按 max(120s, 圈数×120s) 兜底超时），否则为限时秒数
  let laps = DEFAULT_LAPS;
  let timeLimitSec = Math.max(0, Math.min(3600, Math.floor(Number(opts.timeLimit ?? process.env.LAN_TIME_LIMIT ?? 0)) || 0));
  const clients = new Map();
  let idSeq = 0;
  let joinSeq = 0;
  const room = { phase: 'lobby', timers: [], snapTimer: null, finishGrace: null, raceTimeout: null };

  const sortedPlayers = () => [...clients.values()].sort((a, b) => a.joinSeq - b.joinSeq);
  /** 房主 = 最早加入且仍在房间的车手；房主掉线后自动顺延给下一位。 */
  const hostId = () => {
    const first = sortedPlayers()[0];
    return first ? first.id : null;
  };
  const publicPlayers = () => sortedPlayers().map((p) => ({
    id: p.id, name: p.name, vehicle: p.vehicle, colorIdx: p.colorIdx, color: PLAYER_COLORS[p.colorIdx],
    ready: !!p.ready, finished: !!p.finished, lapsDone: p.lapsDone || 0, slot: p.slot ?? -1, spectator: !!p.spectator,
  }));
  const broadcast = (obj) => {
    const s = JSON.stringify(obj);
    for (const p of clients.values()) p.ws.send(s);
  };
  const broadcastLobby = () => broadcast({
    t: 'lobby', phase: room.phase, laps, timeLimit: timeLimitSec, hostId: hostId(), max: MAX_PLAYERS, players: publicPlayers(),
  });

  function clearRoomTimers() {
    for (const t of room.timers) clearTimeout(t);
    room.timers = [];
    if (room.snapTimer) { clearInterval(room.snapTimer); room.snapTimer = null; }
    if (room.finishGrace) { clearTimeout(room.finishGrace); room.finishGrace = null; }
    if (room.raceTimeout) { clearTimeout(room.raceTimeout); room.raceTimeout = null; }
  }

  function resetPlayersForRace() {
    for (const p of clients.values()) {
      p.finished = false; p.lapsDone = 0; p.state = null; p.slot = -1; p.spectator = true;
      p.totalMs = null; p.bestMs = null; p.finishRank = null;
    }
  }

  function resetToLobby() {
    clearRoomTimers();
    room.phase = 'lobby';
    for (const p of clients.values()) {
      p.ready = false; p.finished = false; p.lapsDone = 0; p.state = null; p.slot = -1; p.spectator = false;
      p.totalMs = null; p.bestMs = null; p.finishRank = null;
    }
    broadcastLobby();
  }

  function startCountdown() {
    if (room.phase !== 'lobby') return;
    const ps = sortedPlayers().filter((p) => p.ready);
    if (ps.length < 2 || clients.size < 2) return;
    clearRoomTimers();
    resetPlayersForRace();
    room.phase = 'countdown';
    const grid = ps.slice(0, MAX_PLAYERS).map((p, i) => { p.slot = i; p.spectator = false; return { id: p.id, slot: i }; });
    const round = room.round = (room.round || 0) + 1;
    room.lighting = false;
    for (const p of ps) p.gridReady = !p.gridSync;
    broadcast({ t: 'countdown', laps, timeLimit: timeLimitSec, grid, secs: 5, lights: 5, round });
    // 仅本轮参赛客户端参与就位确认。超时退回大厅，绝不让尚未就位的车手被动起跑。
    room.timers.push(setTimeout(() => {
      if (room.phase === 'countdown' && room.round === round && !room.lighting) resetToLobby();
    }, 25000));
    checkGrid();
  }

  function checkGrid() {
    if (room.lighting || !orderedGridPlayers().every(p => p.gridReady)) return;
    room.lighting = true;
    const round = room.round;
    for (let lit = 1; lit <= 5; lit++) {
      room.timers.push(setTimeout(() => {
        if (room.phase === 'countdown' && room.round === round) broadcast({ t: 'tick', n: 6 - lit, lit, round });
      }, 400 + (lit - 1) * 1000));
    }
    room.timers.push(setTimeout(() => {
      if (room.phase !== 'countdown' || room.round !== round) return;
      room.phase = 'racing';
      const ts = Date.now();
      broadcast({ t: 'tick', n: 0, lit: 0, round });
      broadcast({ t: 'go', round, ts, laps, timeLimit: timeLimitSec });
      broadcastState();
      room.snapTimer = setInterval(broadcastState, 50);
      const limitMs = timeLimitSec > 0 ? timeLimitSec * 1000 : Math.max(120000, laps * 120000);
      room.raceTimeout = setTimeout(() => endRace('timeout'), limitMs);
    }, 4400 + 1000 + Math.floor(Math.random() * 1201)));
  }

  function orderedGridPlayers() {
    return sortedPlayers().filter((p) => !p.spectator && p.slot >= 0);
  }

  function rankedPlayers() {
    const ps = orderedGridPlayers().map((p) => ({ p, st: p.state || { s: 0 } }));
    ps.sort((a, b) => {
      const af = a.p.finished ? 0 : 1, bf = b.p.finished ? 0 : 1;
      if (af !== bf) return af - bf;
      if (af === 0) {
        const d = (a.p.totalMs ?? 1e12) - (b.p.totalMs ?? 1e12);
        if (d !== 0) return d;
      }
      const dl = (b.p.lapsDone || 0) - (a.p.lapsDone || 0);
      if (dl !== 0) return dl;
      return (b.st.s || 0) - (a.st.s || 0);
    });
    return ps.map((x) => x.p);
  }

  function broadcastState() {
    if (room.phase !== 'racing') return;
    const ranked = rankedPlayers();
    const order = ranked.map((p) => p.id);
    const list = orderedGridPlayers().map((p) => {
      const st = p.state;
      const state = {
        id: p.id, slot: p.slot, vehicle: p.vehicle, hasState: !!st,
        lapsDone: p.lapsDone || 0, finished: !!p.finished, progress: st ? r3(st.s) : 0,
      };
      if (st) Object.assign(state, {
        x: r3(st.x), y: r3(st.y), z: r3(st.z), yaw: r3(st.yaw), steer: r3(st.steer), kmh: Math.round(st.kmh),
      });
      return state;
    });
    broadcast({ t: 'state', ts: Date.now(), order, p: list });
  }

  function endRace(reason) {
    if (room.phase !== 'racing') return;
    room.phase = 'finished';
    if (room.snapTimer) { clearInterval(room.snapTimer); room.snapTimer = null; }
    if (room.finishGrace) { clearTimeout(room.finishGrace); room.finishGrace = null; }
    if (room.raceTimeout) { clearTimeout(room.raceTimeout); room.raceTimeout = null; }
    const ranked = rankedPlayers();
    const results = ranked.map((p, i) => ({
      id: p.id, rank: i + 1, name: p.name, vehicle: p.vehicle, colorIdx: p.colorIdx, color: PLAYER_COLORS[p.colorIdx],
      totalMs: p.finished ? p.totalMs : null, bestMs: p.bestMs ?? null, lapsDone: p.lapsDone || 0, finished: !!p.finished,
    }));
    broadcast({ t: 'raceEnd', reason, laps, timeLimit: timeLimitSec, results });
  }

  function onJoin(player, msg) {
    const newName = cleanName(msg.name);
    if (msg.vehicle && ALLOWED_VEHICLES.has(msg.vehicle)) player.vehicle = msg.vehicle;
    if (player.name !== newName) player.name = newName;
    if (room.phase === 'lobby') {
      const allReady = clients.size >= 2 && [...clients.values()].every((p) => p.ready);
      if (allReady) startCountdown(); else broadcastLobby();
    } else {
      broadcastLobby(); // 让比赛中的等待者/旁观者看到名单变化
    }
  }

  function onMessage(player, msg) {
    if (!msg || typeof msg !== 'object') return;
    switch (msg.t) {
      case 'join': onJoin(player, msg); break;
      case 'ready': {
        if (room.phase !== 'lobby') break;
        player.ready = !!msg.on;
        player.gridSync = msg.gridSync === true;
        const allReady = clients.size >= 2 && [...clients.values()].every((p) => p.ready);
        if (allReady) startCountdown(); else broadcastLobby();
        break;
      }
      case 'gridReady':
        if (room.phase === 'countdown' && msg.round === room.round && !player.spectator && !room.lighting) {
          player.gridReady = true;
          checkGrid();
        }
        break;
      case 'state': {
        if (room.phase !== 'racing' || player.spectator || player.slot < 0) break;
        // 没有完整位置时保留发车格或最后一帧，不能把对手移到原点。
        if (!Number.isFinite(msg.x) || !Number.isFinite(msg.y) || !Number.isFinite(msg.z)
            || ('yaw' in msg && !Number.isFinite(msg.yaw))) break;
        player.state = {
          x: num(msg.x, -500, 500), y: num(msg.y, -50, 200), z: num(msg.z, -500, 500),
          yaw: num(msg.yaw, -20, 20), steer: num(msg.steer, -1, 1), kmh: num(msg.kmh, 0, 300), s: num(msg.s, 0, 5000),
        };
        if (!player.finished && msg.lapsDone != null) player.lapsDone = Math.max(0, Math.min(laps, Math.floor(Number(msg.lapsDone) || 0)));
        break;
      }
      case 'settings': {
        // 只有房主、且只在等待厅可以改比赛圈数与时间；改完广播给所有人。
        if (room.phase !== 'lobby' || player.id !== hostId()) break;
        if (msg.laps != null) laps = Math.max(1, Math.min(9, Math.floor(num(msg.laps, 1, 9, laps))));
        if ('timeLimitSec' in msg) timeLimitSec = Math.max(0, Math.min(3600, Math.floor(num(msg.timeLimitSec, 0, 3600, timeLimitSec))));
        broadcastLobby();
        break;
      }
      case 'finish': {
        if (room.phase !== 'racing' || player.spectator || player.slot < 0 || player.finished) break;
        const totalMs = num(msg.totalMs, 500, 3600000, 3600000);
        const bestMs = msg.bestMs == null ? null : num(msg.bestMs, 0, 3600000, null);
        player.finished = true; player.totalMs = Math.round(totalMs); player.bestMs = bestMs ? Math.round(bestMs) : null;
        player.lapsDone = laps; player.finishRank = null;
        broadcastState();
        const gp = orderedGridPlayers();
        if (gp.every((p) => p.finished)) { endRace('all'); break; }
        if (!room.finishGrace) {
          room.finishGrace = setTimeout(() => endRace('grace'), 120000);
        }
        break;
      }
      case 'lobby': {
        if (room.phase === 'finished') resetToLobby();
        break;
      }
      default: break;
    }
  }

  function onConnection(ws) {
    const id = `p${++idSeq}`;
    let player = null;
    ws.onmessage = (txt) => {
      let msg;
      try { msg = JSON.parse(txt); } catch (_) { return; }
      if (!msg || typeof msg !== 'object') return;
      if (!player) {
        if (msg.t !== 'join') { ws.send(JSON.stringify({ t: 'error', error: '请先加入房间' })); return; }
        if (clients.size >= MAX_PLAYERS) {
          ws.send(JSON.stringify({ t: 'error', error: `房间已满（最多 ${MAX_PLAYERS} 人）` }));
          ws.close();
          return;
        }
        const colorIdx = (() => {
          const used = new Set([...clients.values()].map((p) => p.colorIdx));
          for (let i = 0; i < PLAYER_COLORS.length; i++) if (!used.has(i)) return i;
          return clients.size % PLAYER_COLORS.length;
        })();
        player = {
          id, ws, colorIdx, joinSeq: ++joinSeq, name: cleanName(msg.name), vehicle: ALLOWED_VEHICLES.has(msg.vehicle) ? msg.vehicle : 'otk_kz',
          ready: false, finished: false, lapsDone: 0, state: null, slot: -1, spectator: room.phase !== 'lobby',
          totalMs: null, bestMs: null, finishRank: null,
        };
        clients.set(id, player);
        ws.send(JSON.stringify({
          t: 'welcome', id, colorIdx, color: PLAYER_COLORS[colorIdx], laps, timeLimit: timeLimitSec, hostId: hostId(),
          max: MAX_PLAYERS, phase: room.phase,
        }));
        onJoin(player, msg);
        return;
      }
      onMessage(player, msg);
    };
    ws.onclose = () => {
      if (!player) return;
      const wasPlayer = player;
      clients.delete(player.id);
      if (clients.size === 0) { resetToLobby(); return; }
      if (room.phase === 'countdown') {
        if (wasPlayer.spectator) broadcastLobby(); else resetToLobby();
        return;
      }
      if (room.phase === 'racing') {
        broadcast({ t: 'playerLeft', id: wasPlayer.id });
        const gp = orderedGridPlayers();
        if (gp.length === 0) { resetToLobby(); return; }
        if (gp.every((p) => p.finished)) endRace('all'); else broadcastState();
        return;
      }
      broadcastLobby();
    };
  }

  httpServer.on('upgrade', (req, socket) => {
    try {
      const u = new URL(req.url, 'http://127.0.0.1');
      const key = req.headers['sec-websocket-key'];
      if (u.pathname !== '/ws' || !key) { socket.destroy(); return; }
      const accept = crypto.createHash('sha1').update(key + WS_GUID).digest('base64');
      socket.write(
        'HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n' +
        `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
      );
      socket.setNoDelay(true);
      const ws = new MiniWS(socket, null, null);
      onConnection(ws);
    } catch (e) {
      try { socket.destroy(); } catch (_) { /* ignore */ }
    }
  });

  return {
    get phase() { return room.phase; },
    get laps() { return laps; },
    get timeLimit() { return timeLimitSec; },
    get hostId() { return hostId(); },
    get playerCount() { return clients.size; },
  };
}
