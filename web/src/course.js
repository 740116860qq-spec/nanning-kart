// fast_lane 中心线：仅用于复位投影、逆行/进度判定与小地图，不用于碰撞或边界几何。

export function makeCourse(track) {
  const raw = track.routes.fast_lane;
  const lane = raw.map((p) => ({ x: p[0], y: p[1], z: p[2], s: p[3], id: p[4] }));
  const N = lane.length;
  const tangents = lane.map((p, i) => {
    const a = lane[Math.max(0, i - 1)];
    const b = lane[Math.min(N - 1, i + 1)];
    const dx = b.x - a.x, dz = b.z - a.z;
    const l = Math.hypot(dx, dz) || 1;
    return { x: dx / l, z: dz / l };
  });
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of lane) {
    if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z; if (p.z > maxZ) maxZ = p.z;
  }
  const total = lane[N - 1].s;

  function nearestIndex(x, z, hint = null, window = 15) {
    if (hint === null || hint === undefined) {
      let best = 0, bd = Infinity;
      for (let i = 0; i < N; i++) {
        const dx = lane[i].x - x, dz = lane[i].z - z;
        const d = dx * dx + dz * dz;
        if (d < bd) { bd = d; best = i; }
      }
      return best;
    }
    let best = hint, bd = Infinity;
    for (let k = -window; k <= window; k++) {
      const i = ((hint + k) % N + N) % N;
      const dx = lane[i].x - x, dz = lane[i].z - z;
      const d = dx * dx + dz * dz;
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }

  return { lane, tangents, nearestIndex, bounds: { minX, maxX, minZ, maxZ }, total };
}
