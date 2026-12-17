// 局域网客户端：WebSocket（/ws）连接、自动重连、消息分发。
// 默认连同源 ${location.host}/ws（浏览器打开 http://主机IP:4173/ 或 App 本机 127.0.0.1:4173）；
// 传入 host 时连到指定主机（App 内加入朋友开的房间，例如 "192.168.1.23" / "192.168.1.23:4173"）。

/** 把用户输入/配置的房间主机地址转成 WebSocket URL。空串 = 同源。 */
export function buildWsUrl(host, loc) {
  const raw = String(host == null ? '' : host).trim();
  const l = loc || (typeof location !== 'undefined' ? location : { protocol: 'http:', host: '127.0.0.1:4173' });
  if (!raw) {
    const proto = l.protocol === 'https:' ? 'wss://' : 'ws://';
    return `${proto}${l.host}/ws`;
  }
  const value = raw.replace(/：/g, ':');
  const bare = !/^[a-z]+:\/\//i.test(value);
  if (/\s/.test(value) || /^[:/]/.test(value)) throw new Error('bad host');
  const url = new URL(bare ? 'ws://' + value : value);
  if (!/^(?:https?|wss?):$/.test(url.protocol) || url.username || url.password || !url.hostname || url.port === '0') {
    throw new Error('bad host');
  }
  if (bare && !/:\d+$/.test(value.split(/[/?#]/)[0])) url.port = '4173';
  url.protocol = /^(https|wss):$/.test(url.protocol) ? 'wss:' : 'ws:';
  url.pathname = '/ws';
  url.search = url.hash = '';
  return url.href;
}

// 分享的是当前房间的网页地址，回环地址只在本机有效。
export function roomInvite(host, loc) {
  try {
    const url = new URL(buildWsUrl(host, loc));
    if (/^(?:localhost\.?|127\..*|0\.0\.0\.0|\[::1?\])$/i.test(url.hostname)) return '';
    url.protocol = url.protocol === 'wss:' ? 'https:' : 'http:';
    url.pathname = '/';
    url.search = '?lan=1';
    return url.href;
  } catch { return ''; }
}

export class LanClient {
  constructor() {
    this.ws = null;
    this.desired = false;
    this.connected = false;
    this.id = null;
    this.color = null;
    this.host = '';      // '' = 同源；否则为房间主机地址
    this.url = '';
    this.profile = { name: '车手', vehicle: 'otk_kz' };
    this.handlers = {};
    this.retryTimer = null;
    this.retryMs = 0;
  }

  on(evt, fn) {
    (this.handlers[evt] ||= []).push(fn);
  }

  emit(evt, arg) {
    for (const fn of this.handlers[evt] || []) {
      try { fn(arg); } catch (e) { console.error('[lan] handler', evt, e); }
    }
  }

  /** host 省略 = 沿用上次；'' = 同源；其余 = 指定房间主机 */
  connect(profile, host) {
    if (host !== undefined) this.host = String(host == null ? '' : host).trim();
    this.profile = { ...this.profile, ...profile };
    this.desired = true;
    this.retryMs = 0;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      if (this.ws.readyState === WebSocket.OPEN) this.send({ t: 'join', ...this.profile });
      return;
    }
    this._open();
  }

  /** 换主机：断开旧连接并立即连新地址（保留 desired=true） */
  reconnect(profile, host) {
    this.disconnect();
    this.connect(profile, host);
  }

  _open() {
    if (import.meta.env.MODE === 'online') return; // 在线构建：静态托管无 /ws，任何调用方都不发 WebSocket
    if (!this.desired) return;
    let ws;
    try {
      this.url = buildWsUrl(this.host);
      ws = new WebSocket(this.url);
    } catch (e) {
      this.emit('status', { state: 'error', error: '房间地址无效（例：192.168.1.23 或 192.168.1.23:4173）' });
      this.desired = false;
      return;
    }
    this.ws = ws;
    // 远端地址失效或握手无应答时，主动结束本次连接再重试。
    this.openTimer = setTimeout(() => {
      if (this.ws === ws) ws.close();
    }, 10000);
    this.emit('status', { state: 'connecting' });
    ws.addEventListener('open', () => {
      if (this.ws !== ws) return;
      this.send({ t: 'join', ...this.profile });
    });
    ws.addEventListener('message', (ev) => {
      if (this.ws !== ws) return;
      let m;
      try { m = JSON.parse(ev.data); } catch (_) { return; }
      if (!m || !m.t) return;
      if (m.t === 'welcome') {
        clearTimeout(this.openTimer);
        this.id = m.id;
        this.color = m.color;
        this.connected = true;
        this.retryMs = 0;
        this.emit('status', { state: 'open' });
      }
      this.emit('msg', m);
      this.emit(m.t, m);
    });
    ws.addEventListener('close', () => {
      if (this.ws !== ws) return;
      clearTimeout(this.openTimer);
      this.ws = null;
      this.connected = false;
      this.emit('status', { state: 'closed' });
      if (this.desired) this._scheduleRetry();
    });
    ws.addEventListener('error', () => { /* close 随后触发 */ });
  }

  _scheduleRetry() {
    if (!this.desired || this.retryTimer) return;
    this.retryMs = Math.min(3000, this.retryMs ? Math.round(this.retryMs * 1.6) : 800);
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      if (this.desired) this._open();
    }, this.retryMs);
  }

  disconnect() {
    clearTimeout(this.openTimer);
    this.desired = false;
    if (this.retryTimer) { clearTimeout(this.retryTimer); this.retryTimer = null; }
    this.retryMs = 0;
    const ws = this.ws;
    this.ws = null;
    this.connected = false;
    this.id = null;
    this.color = null;
    try { if (ws) ws.close(); } catch (_) { /* ignore */ }
  }

  send(obj) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try { this.ws.send(JSON.stringify(obj)); return true; } catch (_) { /* ignore */ }
    }
    return false;
  }

  updateProfile(profile) {
    this.profile = { ...this.profile, ...profile };
    if (this.connected) this.send({ t: 'join', ...this.profile });
  }

  setReady(on) { return this.send({ t: 'ready', on: !!on, gridSync: true }); }
  sendState(st) { return this.send({ t: 'state', ...st }); }
  sendFinish(f) { return this.send({ t: 'finish', ...f }); }
  /** 房主修改比赛设置：{ laps } 或 { timeLimitSec }（秒，0 = 不限时） */
  sendSettings(s) { return this.send({ t: 'settings', ...s }); }
  requestLobby() { return this.send({ t: 'lobby' }); }
}
