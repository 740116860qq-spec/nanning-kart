// 输入：键盘 + 触控统一合并。
// 操作方式两种（可在开始页/暂停页切换，持久化到 localStorage）：
//   wheel —— 触控方向盘（左下，手指按住盘面转动）+ 油门/刹车推杆（右下，向上推）
//   tilt  —— 左边刹车按钮、右边油门按钮（按住式）+ 体感（陀螺仪）转向；
//            只允许使用有效的浏览器姿态事件或 Android 原生传感器读数。
// 键盘 A/D 与触控/体感转向相加夹取；键盘与按钮/推杆油门刹车取大；失焦/切后台/转屏即清零。
import { clamp } from './config.js';

const KB_GAS = new Set(['KeyW', 'ArrowUp']);
const KB_BRAKE = new Set(['KeyS', 'ArrowDown', 'Space']);
const KB_LEFT = new Set(['KeyA', 'ArrowLeft']);
const KB_RIGHT = new Set(['KeyD', 'ArrowRight']);
const HOLD_CODES = new Set([...KB_GAS, ...KB_BRAKE, ...KB_LEFT, ...KB_RIGHT]);
const WHEEL_MAX_DEG = 85; // v8：满舵 110°→85°（配合更大盘面，拇指转幅更省力）
const PUSH_KNOB_PAD = 6;
const CTL_KEY = 'nkv1:controlMode';
const TILT_MAX_DEG = 32;    // 满舵对应的横向倾斜角
const TILT_DEAD_DEG = 2.5;  // 死区（度）
const TILT_SMOOTH = 16;     // 体感平滑 1/s
const TILT_STALE_MS = 1500; // 超过此时长没有传感器事件视为不可用
const HOLD_RISE = { gas: 9, brake: 12 }; // 按住按钮时每秒上升到满（松手立即归零）
const DEG = Math.PI / 180;

/**
 * 由 DeviceOrientation 的 beta/gamma 与屏幕方向角求「屏幕横向倾斜角」（度，右倾为正）。
 * 重力方向只取决于 beta/gamma（alpha 是绕重力轴的转动），因此不受万向节死锁影响。
 * 推导：重力在设备坐标系中为 (sinγ·cosβ, −sinβ, −cosγ·cosβ)，再按屏幕方向角投影到屏幕右/上。
 */
export function screenTiltDeg(beta, gamma, angle) {
  const b = beta * DEG, g = gamma * DEG;
  const gx = Math.sin(g) * Math.cos(b);
  const gy = -Math.sin(b);
  let right = gx, up = gy;
  const a = ((Math.round(angle) % 360) + 360) % 360;
  if (a === 90) { right = -gy; up = gx; }        // 横屏：设备顶部朝屏幕左侧
  else if (a === 270) { right = gy; up = -gx; }  // 横屏：设备顶部朝屏幕右侧
  else if (a === 180) { right = -gx; up = -gy; }
  // 屏幕朝上（up≈0）时 atan2 会过于敏感，用 0.25 的下限稳住
  return Math.atan2(right, Math.max(0.25, -up)) / DEG;
}

export class InputController {
  constructor() {
    this.keys = new Set();
    this.analog = {
      gas: { value: 0, pointerId: null, startY: 0, travel: 50, visTravel: 80 },
      brake: { value: 0, pointerId: null, startY: 0, travel: 50, visTravel: 80 },
    };
    this.wheel = { steer: 0, angleDeg: 0, dragging: false, pointerId: null, prevAngle: 0, radius: 90, maxDeg: WHEEL_MAX_DEG };
    // 操作方式：wheel（方向盘 + 推杆）| tilt（左刹车右油门按钮 + 体感）
    this.controlMode = 'wheel';
    this.restoreTilt = false;
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(CTL_KEY) : null;
      this.restoreTilt = saved === 'tilt';
    } catch (_) { /* ignore */ }
    this.hold = {
      gas: { value: 0, on: false, pointerId: null },
      brake: { value: 0, on: false, pointerId: null },
    };
    this.tilt = {
      listening: false, active: false, source: '', error: '', rawDeg: 0, offset: 0, value: 0,
      lastEvent: -Infinity, nextProbe: 0, needOffset: true, pending: false,
    };
    this.handlers = {};
    this.touchSeen = false;
    this.screenAngleOverride = null; // 测试/调试用：强制屏幕方向角（度）
    this._onOrient = (e) => {
      if (!Number.isFinite(e.beta) || !Number.isFinite(e.gamma) || Math.abs(e.beta) > 180 || Math.abs(e.gamma) > 90) return;
      const scr = typeof window !== 'undefined' ? window.screen : null;
      const angle = this.screenAngleOverride != null ? this.screenAngleOverride
        : (scr && scr.orientation && typeof scr.orientation.angle === 'number'
          ? scr.orientation.angle
          : (typeof window !== 'undefined' && typeof window.orientation === 'number' ? window.orientation : 0));
      this.tilt.rawDeg = screenTiltDeg(e.beta, e.gamma, angle);
      this.tilt.lastEvent = performance.now();
    };
  }

  on(evt, fn) {
    (this.handlers[evt] ||= []).push(fn);
  }

  emit(evt, arg) {
    for (const fn of this.handlers[evt] || []) fn(arg);
  }

  attach() {
    document.body.classList.toggle('ctl-tilt', this.controlMode === 'tilt');
    document.body.classList.toggle('ctl-wheel', this.controlMode !== 'tilt');
    window.addEventListener('keydown', (e) => {
      // 正在输入框里打字（昵称 / 房间主机地址）时不触发驾驶快捷键
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      const code = e.code;
      if (HOLD_CODES.has(code)) {
        e.preventDefault();
        if (!e.repeat) {
          if (ignoreDigitalKey(code)) return;
          this.keys.add(code);
          if (!this.playing) this.maybeStart(code);
        }
        return;
      }
      if (e.repeat) return;
      if (code === 'KeyR') { e.preventDefault(); this.emit('reset'); }
      else if (code === 'KeyC') { e.preventDefault(); this.emit('camera'); }
      else if (code === 'Escape' || code === 'KeyP') { e.preventDefault(); this.emit('pause'); }
      else if (code === 'KeyM') { e.preventDefault(); this.emit('audio'); }
      else if (code === 'Enter') { e.preventDefault(); this.emit('confirm'); }
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    const resetAll = () => {
      this.keys.clear();
      this._releasePush('gas');
      this._releasePush('brake');
      this._releaseWheel();
      this._releaseHold();
      this._syncPushes && this._syncPushes();
      const zone = document.getElementById('wheel-zone');
      if (zone) zone.classList.remove('grabbing');
    };
    window.addEventListener('blur', () => { resetAll(); this.emit('blur'); });
    window.addEventListener('orientationchange', resetAll);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { resetAll(); this.emit('hidden'); }
    });

    this._attachTouch();
    if (!this.tiltStatus().needsPermission) this._listenTilt();
  }

  maybeStart(code) {
    if (KB_GAS.has(code) || code === 'Enter' || code === 'Space') this.emit('startKey');
  }

  // ---------- 操作方式 ----------
  setControlMode(mode) {
    if (mode !== 'wheel' && mode !== 'tilt') return false;
    // 界面和快捷调用共用同一个检查，连上一次选择也不能绕过。
    if (mode === 'tilt' && (!this.tilt.active || this._readTilt(performance.now()) === null)) return false;
    this.restoreTilt = false;
    try { localStorage.setItem(CTL_KEY, mode); } catch (_) { /* 禁止存储时仅本局生效 */ }
    if (this.controlMode === mode) return true;
    this.clear();
    this.recalibrate();
    this.controlMode = mode;
    document.body.classList.toggle('ctl-tilt', mode === 'tilt');
    document.body.classList.toggle('ctl-wheel', mode === 'wheel');
    this.emit('controlmode', mode);
    return true;
  }

  _listenTilt() {
    if (this.tilt.listening) return;
    this.tilt.listening = true;
    window.addEventListener('deviceorientation', this._onOrient);
  }

  // 有些浏览器仅允许在用户点击时请求授权。获准后仍需收到实测值。
  async requestTiltPermission() {
    const t = this.tilt;
    if (t.pending || !this.tiltStatus().needsPermission) return;
    t.pending = true;
    this.emit('tilt');
    try {
      if (await window.DeviceOrientationEvent.requestPermission() === 'granted') {
        t.error = '';
        this._listenTilt();
      } else t.error = '未获体感权限';
    } catch (_) {
      t.error = '体感授权失败';
    } finally {
      t.pending = false;
      this.emit('tilt');
    }
  }

  _readTilt(now) {
    const t = this.tilt;
    if (now - t.lastEvent < TILT_STALE_MS) {
      t.source = 'sensor';
      return t.rawDeg;
    }
    const app = window.KartApp;
    if (app && typeof app.getTilt === 'function') {
      try {
        const angle = app.getTilt();
        if (Number.isFinite(angle) && Math.abs(angle) <= 180) {
          t.source = 'bridge';
          t.rawDeg = angle;
          return angle;
        }
      } catch (_) { /* 原生桥暂不可用 */ }
    }
    t.source = '';
    return null;
  }

  /** 重新校准零偏：把当前握持角度当作正前方。 */
  recalibrate() {
    this.tilt.needOffset = true;
    this.tilt.value = 0;
  }

  tiltStatus() {
    const t = this.tilt;
    return {
      controlMode: this.controlMode, listening: t.listening, active: t.active, source: t.source,
      pending: t.pending, error: t.error,
      needsPermission: !t.listening && !t.active && window.isSecureContext &&
        typeof window.DeviceOrientationEvent?.requestPermission === 'function',
    };
  }

  update(dt, inLobby = false) {
    const t = this.tilt;
    const now = performance.now();
    // 方向盘模式低频探测，避免每帧跨 WebView 调用原生桥。
    if (!inLobby) this.restoreTilt = false;
    if (this.controlMode === 'tilt' || now >= t.nextProbe) {
      t.nextProbe = now + 200;
      const previous = t.source;
      const deg = this._readTilt(now);
      if (previous !== t.source) this.recalibrate();
      if (t.active !== (deg !== null)) {
        t.active = deg !== null;
        if (t.active && this.restoreTilt) this.setControlMode('tilt');
        if (!t.active && this.controlMode === 'tilt') {
          this.setControlMode('wheel');
          this.emit('tiltlost');
        }
        this.emit('tilt');
      }
      if (this.controlMode === 'tilt' && deg !== null) {
        if (t.needOffset) { t.offset = deg; t.needOffset = false; }
        const d = deg - t.offset;
        const a = Math.abs(d);
        const target = a <= TILT_DEAD_DEG ? 0
          : Math.sign(d) * Math.min(1, (a - TILT_DEAD_DEG) / (TILT_MAX_DEG - TILT_DEAD_DEG));
        t.value += (target - t.value) * Math.min(1, TILT_SMOOTH * dt);
      }
    }
    for (const act of ['gas', 'brake']) {
      const st = this.hold[act];
      st.value = st.on ? Math.min(1, st.value + HOLD_RISE[act] * dt) : 0;
      this._syncHold(act);
    }
  }

  _releaseWheel() {
    this.wheel.dragging = false;
    this.wheel.pointerId = null;
    this.wheel.steer = 0;
    this.wheel.angleDeg = 0;
  }

  _releasePush(act) {
    const st = this.analog[act];
    if (!st) return;
    st.pointerId = null;
    st.value = 0;
  }

  _releaseHold() {
    for (const act of ['gas', 'brake']) {
      const st = this.hold[act];
      st.on = false;
      st.pointerId = null;
      st.value = 0;
      this._syncHold(act);
    }
  }

  _syncHold(act) {
    const ref = this._holdEls && this._holdEls[act];
    if (!ref) return;
    const st = this.hold[act];
    if (ref.value === st.value && ref.down === st.on) return;
    ref.value = st.value;
    ref.down = st.on;
    const bottom = PUSH_KNOB_PAD + st.value * (ref.travel || 0);
    ref.el.classList.toggle('pushing', st.on);
    ref.el.setAttribute('aria-valuenow', st.value.toFixed(2));
    ref.knob.style.bottom = bottom + 'px';
    ref.fill.style.height = bottom + 'px';
  }

  _pushTravel(act) {
    const ref = this._pushEls && this._pushEls[act];
    if (!ref) return 80;
    const h = ref.track.clientHeight - ref.knob.offsetHeight - PUSH_KNOB_PAD * 2;
    return Math.max(44, h);
  }

  _syncPushes() {
    if (!this._pushEls) return;
    for (const act of ['gas', 'brake']) {
      const ref = this._pushEls[act];
      if (!ref) continue;
      const st = this.analog[act];
      const bottom = PUSH_KNOB_PAD + st.value * (st.visTravel || st.travel);
      ref.knob.style.bottom = `${bottom.toFixed(1)}px`;
      ref.fill.style.height = `${bottom.toFixed(1)}px`;
      ref.el.setAttribute('aria-valuenow', st.value.toFixed(2));
      ref.el.classList.toggle('pushing', st.pointerId !== null);
    }
  }

  _attachTouch() {
    // 兜底：任意位置首次触摸（含 pointerdown / 旧式 touchstart）即显示触控层
    const enableTouch = () => {
      if (!document.body.classList.contains('touch')) document.body.classList.add('touch');
      if (!this.touchSeen) { this.touchSeen = true; this.emit('touchdetected'); }
    };
    window.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') enableTouch(); }, true);
    window.addEventListener('touchstart', enableTouch, { capture: true, passive: true });

    // ---- 右下 油门 / 刹车：竖直推杆（向上推 = 加大；松手自动回 0） ----
    this._pushEls = {};
    for (const el of document.querySelectorAll('[data-push]')) {
      const act = el.dataset.push; // 'gas' | 'brake'
      const ref = {
        el,
        track: el.querySelector('.push-track'),
        knob: el.querySelector('.push-knob'),
        fill: el.querySelector('.push-fill'),
      };
      this._pushEls[act] = ref;
      const st = this.analog[act];
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (e.pointerType === 'touch') enableTouch();
        if (st.pointerId !== null) return; // 一根推杆同时只跟一根手指
        try { el.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
        st.pointerId = e.pointerId;
        // 以推杆上下限的旋钮中心为基准，按下和拖动使用同一绝对坐标。
        const rect = ref.track.getBoundingClientRect();
        st.travel = st.visTravel = this._pushTravel(act);
        st.bottomY = rect.top + (rect.height + st.travel) / 2;
        st.value = clamp((st.bottomY - e.clientY) / st.travel, 0, 1);
        this._syncPushes();
        if (!this.playing) this.maybeStart(act === 'gas' ? 'KeyW' : 'Enter');
      });
      el.addEventListener('pointermove', (e) => {
        if (st.pointerId !== e.pointerId) return;
        e.preventDefault();
        // 向上（clientY 减小）为正；推满整段行程 = 1；可中途松手/回推减小
        st.value = clamp((st.bottomY - e.clientY) / st.travel, 0, 1);
        this._syncPushes();
      });
      const release = (e) => {
        if (st.pointerId !== e.pointerId) return;
        st.pointerId = null;
        st.value = 0; // 放手自动回位
        this._syncPushes();
      };
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.addEventListener('lostpointercapture', release);
    }
    this._syncPushes();

    // ---- 「按钮 + 体感」模式：左刹车 / 右油门 按住式按钮 ----
    this._holdEls = {};
    for (const el of document.querySelectorAll('[data-hold]')) {
      const act = el.dataset.hold; // 'gas' | 'brake'
      const ref = this._holdEls[act] = { el, track: el.querySelector('.push-track'),
        knob: el.querySelector('.push-knob'), fill: el.querySelector('.push-fill') };
      const st = this.hold[act];
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (e.pointerType === 'touch') enableTouch();
        if (st.pointerId !== null && st.pointerId !== e.pointerId) return;
        try { el.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
        st.pointerId = e.pointerId;
        ref.travel = Math.max(0, ref.track.clientHeight - ref.knob.offsetHeight - PUSH_KNOB_PAD * 2);
        st.on = true;
        this._syncHold(act);
        if (!this.playing) this.maybeStart(act === 'gas' ? 'KeyW' : 'Enter');
      });
      const release = (e) => {
        if (st.pointerId !== e.pointerId) return;
        st.pointerId = null;
        st.on = false;
        st.value = 0; // 松手立即归零
        this._syncHold(act);
      };
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.addEventListener('lostpointercapture', release);
      el.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    // ---- 左下 手指转动方向盘：按住盘面绕圆心拖动，累计转角（度）→ steer，松手回正 ----
    const zone = document.getElementById('wheel-zone');
    if (zone) {
      const centerOf = () => {
        const r = zone.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      };
      const angleAt = (e, c) => Math.atan2(e.clientY - c.y, e.clientX - c.x) * (180 / Math.PI);
      zone.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.wheel.dragging) return;
        if (e.pointerType === 'touch') enableTouch();
        try { zone.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
        const c = centerOf();
        this.wheel.dragging = true;
        this.wheel.pointerId = e.pointerId;
        this.wheel.prevAngle = angleAt(e, c);
        this.wheel.radius = zone.getBoundingClientRect().width / 2;
        zone.classList.add('grabbing');
      });
      zone.addEventListener('pointermove', (e) => {
        if (!this.wheel.dragging || e.pointerId !== this.wheel.pointerId) return;
        e.preventDefault();
        const c = centerOf();
        const a = angleAt(e, c);
        let d = a - this.wheel.prevAngle;
        while (d > 180) d -= 360;
        while (d < -180) d += 360;
        this.wheel.prevAngle = a;
        // 近盘心防抖：按当前半径比例衰减（盘心 45% 半径内等效切向位移），盘沿 1:1 跟手
        const dist = Math.hypot(e.clientX - c.x, e.clientY - c.y);
        const ref = Math.max(dist, this.wheel.radius * 0.45);
        d *= dist / ref;
        this.wheel.angleDeg = clamp(this.wheel.angleDeg + d, -this.wheel.maxDeg, this.wheel.maxDeg);
        this.wheel.steer = this.wheel.angleDeg / this.wheel.maxDeg; // 顺时针（右转）= 正
      });
      const release = (e) => {
        if (e.pointerId !== this.wheel.pointerId) return;
        this._releaseWheel();
        zone.classList.remove('grabbing');
      };
      zone.addEventListener('pointerup', release);
      zone.addEventListener('pointercancel', release);
      zone.addEventListener('lostpointercapture', release);
    }
  }

  /** 体感转向量（仅「按钮 + 体感」模式生效）。 */
  get tiltSteer() {
    return this.controlMode === 'tilt' ? this.tilt.value : 0;
  }

  get steer() {
    const kb = (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) - (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0);
    return clamp(kb + this.wheel.steer + this.tiltSteer, -1, 1);
  }

  get throttle() {
    const kb = this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0;
    return Math.max(kb, this.analog.gas.value, this.hold.gas.value);
  }

  get brake() {
    const kb = this.keys.has('KeyS') || this.keys.has('ArrowDown') || this.keys.has('Space') ? 1 : 0;
    return Math.max(kb, this.analog.brake.value, this.hold.brake.value);
  }

  snapshot() {
    return { steer: this.steer, throttle: this.throttle, brake: this.brake };
  }

  clear() {
    clearKeys();
    this.keys.clear();
    this._releasePush('gas');
    this._releasePush('brake');
    this._releaseWheel();
    this._releaseHold();
    const zone = document.getElementById('wheel-zone');
    if (zone) zone.classList.remove('grabbing');
    this._syncPushes && this._syncPushes();
  }
}

import {clearKeys,ignoreDigitalKey} from './controls.js';
