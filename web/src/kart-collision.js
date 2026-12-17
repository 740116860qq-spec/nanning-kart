// 联机「斗车」用的车-车碰撞（各端本地物理）。
// 浏览器本地跑物理、服务器只转发位置，所以碰撞在各自端上对「自车」求解：
// 对方在它自己的设备上用同一套规则修正自己，两端合计正好等于一次等质量碰撞。
//
// 车体近似为前后两个圆（胶囊体）：半径 0.58 m、圆心沿车头方向 ±0.36 m，
// 与 kart.js 的硬墙碰撞（半径 0.42、偏移 ±0.45）分开取值——车宽约 1.3 m，
// 斗车体取略小于半宽，避免贴墙时与墙体判定互相打架。
//
// 网络延迟补偿：对方位置是 20 Hz 采样 + 110 ms 插值，主动撞上去的一端会先把自己
// 推回到刚好接触的距离，于是被撞的一端看不到「重叠」。因此判定分两档：
//   · 圆心距 < 2R           → 真正重叠：位置修正（每步限幅）+ 冲量
//   · 圆心距 < 2R + hitMargin → 擦碰/顶推：只给冲量（对方正在靠近时），不改位置
// 这样被撞的一端同样会被顶开，双方都记录到碰撞。
// 响应：等质量法向冲量（自车承担一半）+ 少量切向摩擦
//       + 按接触点力臂算出的横摆扰动（估算，参数见 KART_BODY）。
import { CONFIG } from './config.js';

export const KART_BODY = {
  radius: 0.58,
  offset: 0.36,
  hitMargin: 0.18,    // 擦碰判定的额外余量（m）
  maxPush: 0.10,      // 单个物理步的最大位置修正（m）
  restitution: 0.30,  // 法向恢复系数
  friction: 0.06,     // 切向速度损失比例
  yawKick: 0.5,       // 横摆扰动相对刚体理论值的比例（估算）
  maxYawKick: 2.4,    // 单次碰撞附加横摆角速度上限（rad/s）
  maxYawNudge: 0.05,  // 单次碰撞直接附加的航向角上限（rad）
  maxHeightGap: 1.6,  // 高差超过此值视为不在同一路面，不碰撞（m）
  impulseCooldown: 0.10,      // 同一对手两次冲量的最短间隔（秒，传入 now 时）
  impulseCooldownSteps: 24,   // 未传 now 时按调用次数计（240 Hz ≈ 0.10 s）
};

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

/** 最近的一对圆（自车 vs 对方）。 */
function nearestPair(ax, az, as, ac, bx, bz, bs, bc, cfg) {
  let best = null;
  for (const oa of [cfg.offset, -cfg.offset]) {
    const ax1 = ax + as * oa, az1 = az + ac * oa;
    for (const ob of [cfg.offset, -cfg.offset]) {
      const bx1 = bx + bs * ob, bz1 = bz + bc * ob;
      const dx = ax1 - bx1, dz = az1 - bz1;
      const d = Math.hypot(dx, dz);
      if (!best || d < best.d) best = { d, dx, dz, cx: (ax1 + bx1) / 2, cz: (az1 + bz1) / 2 };
    }
  }
  return best;
}

/**
 * 对自车求解与若干他车的碰撞。
 * @param kart  { pos:{x,y,z}, yaw, vx, vz, yawRate }
 * @param others [{ id, x, y, z, yaw, kmh?, vx?, vz? }]
 * @param cfg   KART_BODY
 * @param now   当前物理时间（秒）。传入时按时间做冲量冷却；不传则按调用次数计。
 * @returns 命中列表 [{ type:'kart', id, impact, nx, nz, depth, overlapping, applied }]
 *          impact 为法向接近速度 m/s；overlapping 表示是否真的重叠（做了位置修正）；
 *          applied 表示本次是否施加了冲量（冷却期内只做位置修正）
 */
export function resolveKartCollisions(kart, others, cfg = KART_BODY, now = null) {
  const hits = [];
  if (!others || !others.length) return hits;
  const touchDist = cfg.radius * 2;
  const reach = touchDist + cfg.hitMargin + cfg.offset * 2 + 0.5;
  const inertia = (CONFIG.kart.mass * (1.9 * 1.9 + 1.3 * 1.3)) / 12; // 长 1.9 m × 宽 1.3 m 的均质板
  // 冲量冷却：持续顶在一起时不能每个物理步都施加冲量，否则车会被「钉」在原地
  const bump = kart._kartBump || (kart._kartBump = { calls: 0, last: new Map() });
  bump.calls++;
  const clock = now != null && Number.isFinite(now) ? now : bump.calls;
  for (const o of others) {
    if (!o || !Number.isFinite(o.x) || !Number.isFinite(o.z) || !Number.isFinite(o.yaw)) continue;
    if (o.y != null && Number.isFinite(o.y) && Math.abs(o.y - kart.pos.y) > cfg.maxHeightGap) continue;
    if (Math.hypot(o.x - kart.pos.x, o.z - kart.pos.z) > reach) continue;
    const s = Math.sin(kart.yaw), c = Math.cos(kart.yaw);
    const os = Math.sin(o.yaw), oc = Math.cos(o.yaw);
    const best = nearestPair(kart.pos.x, kart.pos.z, s, c, o.x, o.z, os, oc, cfg);
    if (!best) continue;
    const pen = touchDist - best.d; // >0 真正重叠
    if (pen <= -cfg.hitMargin) continue;
    // 法线：由对方指向自车
    let nx = s, nz = c;
    if (best.d > 1e-4) { nx = best.dx / best.d; nz = best.dz / best.d; }

    // 1) 位置修正（仅真正重叠时，限幅）
    const overlapping = pen > 0;
    const corr = overlapping ? Math.min(pen, cfg.maxPush) : 0;
    kart.pos.x += nx * corr;
    kart.pos.z += nz * corr;

    // 2) 速度：对方无显式速度时按航向 + 时速估算（只算了前进分量）
    let ovx = o.vx, ovz = o.vz;
    if (!Number.isFinite(ovx) || !Number.isFinite(ovz)) {
      const v = Math.max(0, Number(o.kmh) || 0) / 3.6;
      ovx = os * v; ovz = oc * v;
    }
    const rvx = kart.vx - ovx, rvz = kart.vz - ovz;
    const vn = rvx * nx + rvz * nz;
    let impact = 0;
    let j = 0;
    let applied = false;
    if (vn < 0) {
      impact = -vn;
      const lastAt = bump.last.get(o.id);
      const cooled = lastAt != null
        && (now != null && Number.isFinite(now)
          ? clock - lastAt < cfg.impulseCooldown
          : clock - lastAt < cfg.impulseCooldownSteps);
      if (!cooled) {
        j = -(1 + cfg.restitution) * vn * 0.5; // 等质量：自车只承担一半冲量
        kart.vx += j * nx;
        kart.vz += j * nz;
        const tx = -nz, tz = nx;
        const vt = rvx * tx + rvz * tz;
        kart.vx -= tx * vt * cfg.friction;
        kart.vz -= tz * vt * cfg.friction;
        bump.last.set(o.id, clock);
        applied = true;
      }
    }
    if (!overlapping && impact <= 0) continue; // 只是靠得近、并没有在相互靠近

    // 3) 横摆扰动：力臂 × 冲量；没有接近速度时用位置修正量折算一个很小的推力
    const rx = best.cx - kart.pos.x, rz = best.cz - kart.pos.z;
    const push = impact > 0 ? j : corr * 30;
    const torque = rz * push * nx - rx * push * nz; // +Z 前、+X 左：力臂在车头、朝 +X 推 → yaw 增大
    const dYawRate = clamp(((torque * CONFIG.kart.mass) / inertia) * cfg.yawKick, -cfg.maxYawKick, cfg.maxYawKick);
    kart.yawRate += dYawRate;
    kart.yaw += clamp(dYawRate * 0.02, -cfg.maxYawNudge, cfg.maxYawNudge);

    hits.push({ type: 'kart', id: o.id, impact, nx, nz, depth: pen, overlapping, applied });
  }
  return hits;
}
