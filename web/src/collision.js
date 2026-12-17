// 碰撞世界：读取 artifacts/track/collision.bin（只读原几何/原材质归属），
// 自建 4 m 均匀网格索引，提供向下贴地查询与硬墙圆形推出。纯 JS，无渲染依赖，可在 Node 单测。
import { CONFIG } from './config.js';

const CELL = 4.0;

export function buildCollisionWorld(buffer, track) {
  const sections = track.meshes;
  const surfaceIdOf = new Map();
  const surfaceKeys = [];
  const getId = (key) => {
    let id = surfaceIdOf.get(key);
    if (id === undefined) {
      id = surfaceKeys.length;
      surfaceIdOf.set(key, id);
      surfaceKeys.push(key);
    }
    return id;
  };

  let totalV = 0;
  let totalI = 0;
  for (const s of sections) {
    totalV += s.vertexCount;
    totalI += s.indexCount;
  }
  const totalT = totalI / 3;
  const faceSurf = new Uint8Array(totalT);

  let tBase = 0;
  for (const sec of sections) {
    const tris = sec.indexCount / 3;
    faceSurf.fill(getId(sec.surface), tBase, tBase + tris);
    tBase += tris;
  }
  const unpacked = decodeNkc1(buffer, track, totalV, totalI);
  let positions, indices;
  if (unpacked) ({ positions, indices } = unpacked);
  else {
    positions = new Float32Array(totalV * 3);
    indices = new Uint32Array(totalI);
    let vBase = 0, iBase = 0;
    for (const sec of sections) {
      const vSrc = new Float32Array(buffer, sec.vertexOffset, sec.vertexCount * 3);
      positions.set(vSrc, vBase * 3);
      const iSrc = new Uint16Array(buffer, sec.indexOffset, sec.indexCount);
      for (let k = 0; k < sec.indexCount; k++) indices[iBase + k] = iSrc[k] + vBase;
      vBase += sec.vertexCount;
      iBase += sec.indexCount;
    }
  }

  // 全局范围
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i], y = positions[i + 1], z = positions[i + 2];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  const cx0 = Math.floor(minX) - 2;
  const cz0 = Math.floor(minZ) - 2;
  const nx = Math.ceil((maxX - cx0 + 2) / CELL);
  const nz = Math.ceil((maxZ - cz0 + 2) / CELL);
  const cellCount = nx * nz;

  const counts = new Uint32Array(cellCount);
  const triCellMin = new Uint16Array(totalT * 4); // mincx, maxcx, mincz, maxcz
  const wallMask = new Uint8Array(totalT);
  const surfIdList = new Uint8Array(totalT);
  for (let t = 0; t < totalT; t++) surfIdList[t] = faceSurf[t];
  const wallIds = new Set();
  const concreteId = surfaceIdOf.get('CONCRETE');
  const wallSurfaceId = surfaceIdOf.get('WALL');
  if (concreteId !== undefined) wallIds.add(concreteId);
  if (wallSurfaceId !== undefined) wallIds.add(wallSurfaceId);

  let totalReg = 0;
  for (let t = 0; t < totalT; t++) {
    const i0 = indices[t * 3] * 3, i1 = indices[t * 3 + 1] * 3, i2 = indices[t * 3 + 2] * 3;
    const ax = positions[i0], az = positions[i0 + 2];
    const bx = positions[i1], bz = positions[i1 + 2];
    const cx = positions[i2], cz = positions[i2 + 2];
    let tminx = ax < bx ? (ax < cx ? ax : cx) : (bx < cx ? bx : cx);
    let tmaxx = ax > bx ? (ax > cx ? ax : cx) : (bx > cx ? bx : cx);
    let tminz = az < bz ? (az < cz ? az : cz) : (bz < cz ? bz : cz);
    let tmaxz = az > bz ? (az > cz ? az : cz) : (bz > cz ? bz : cz);
    let c0x = Math.floor((tminx - cx0) / CELL), c1x = Math.floor((tmaxx - cx0) / CELL);
    let c0z = Math.floor((tminz - cz0) / CELL), c1z = Math.floor((tmaxz - cz0) / CELL);
    if (c0x < 0) c0x = 0; if (c0z < 0) c0z = 0;
    if (c1x >= nx) c1x = nx - 1; if (c1z >= nz) c1z = nz - 1;
    if (c1x < c0x) c1x = c0x; if (c1z < c0z) c1z = c0z;
    triCellMin[t * 4] = c0x; triCellMin[t * 4 + 1] = c1x;
    triCellMin[t * 4 + 2] = c0z; triCellMin[t * 4 + 3] = c1z;
    for (let c = c0z; c <= c1z; c++) {
      const row = c * nx;
      for (let r = c0x; r <= c1x; r++) counts[row + r]++;
    }
    totalReg += (c1x - c0x + 1) * (c1z - c0z + 1);
    // 硬墙面：WALL/CONCRETE 且法线近水平（|ny| < 0.55|n|）
    if (wallIds.has(faceSurf[t])) {
      const ay = positions[i0 + 1], by = positions[i1 + 1], cy = positions[i2 + 1];
      const ux = bx - ax, uy = by - ay, uz = bz - az;
      const vx = cx - ax, vy = cy - ay, vz = cz - az;
      const nxv = uy * vz - uz * vy, nyv = uz * vx - ux * vz, nzv = ux * vy - uy * vx;
      const len = Math.hypot(nxv, nyv, nzv);
      if (len > 1e-12 && Math.abs(nyv) / len < 0.55) wallMask[t] = 1;
    }
  }

  const starts = new Uint32Array(cellCount + 1);
  for (let c = 0; c < cellCount; c++) starts[c + 1] = starts[c] + counts[c];
  const cursor = starts.slice();
  const triList = new Uint32Array(totalReg);
  for (let t = 0; t < totalT; t++) {
    const c0x = triCellMin[t * 4], c1x = triCellMin[t * 4 + 1];
    const c0z = triCellMin[t * 4 + 2], c1z = triCellMin[t * 4 + 3];
    for (let c = c0z; c <= c1z; c++) {
      const row = c * nx;
      for (let r = c0x; r <= c1x; r++) {
        const cell = row + r;
        triList[cursor[cell]++] = t;
      }
    }
  }

  const cellAt = (x, z) => {
    let r = Math.floor((x - cx0) / CELL);
    let c = Math.floor((z - cz0) / CELL);
    if (r < 0) r = 0; else if (r >= nx) r = nx - 1;
    if (c < 0) c = 0; else if (c >= nz) c = nz - 1;
    return c * nx + r;
  };

  const wallSurfaceId2 = surfaceIdOf.get('WALL');

  /** 向下贴地查询：返回 (x,z) 处从 fromY 向下的最高可行表面 */
  function groundAt(x, z, fromY = Infinity) {
    const cell = cellAt(x, z);
    const s = starts[cell], e = starts[cell + 1];
    let bestY = -Infinity, bestT = -1, bw0 = 0, bw1 = 0, bw2 = 0;
    for (let k = s; k < e; k++) {
      const t = triList[k];
      const sid = faceSurf[t];
      if (sid === wallSurfaceId2) continue;
      const i0 = indices[t * 3] * 3, i1 = indices[t * 3 + 1] * 3, i2 = indices[t * 3 + 2] * 3;
      const ax = positions[i0], az = positions[i0 + 2];
      const bx = positions[i1], bz = positions[i1 + 2];
      const cx = positions[i2], cz = positions[i2 + 2];
      const den = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
      if (den === 0) continue;
      const w0 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / den;
      const w1 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / den;
      const w2 = 1 - w0 - w1;
      if (w0 < -0.002 || w1 < -0.002 || w2 < -0.002) continue;
      const y = w0 * positions[i0 + 1] + w1 * positions[i1 + 1] + w2 * positions[i2 + 1];
      if (y <= fromY && y > bestY) {
        bestY = y; bestT = t; bw0 = w0; bw1 = w1; bw2 = w2;
      }
    }
    if (bestT < 0) return null;
    const i0 = indices[bestT * 3] * 3, i1 = indices[bestT * 3 + 1] * 3, i2 = indices[bestT * 3 + 2] * 3;
    const ax = positions[i0], ay = positions[i0 + 1], az = positions[i0 + 2];
    const bx = positions[i1], by = positions[i1 + 1], bz = positions[i1 + 2];
    const cx = positions[i2], cy = positions[i2 + 1], cz = positions[i2 + 2];
    const ux = bx - ax, uy = by - ay, uz = bz - az;
    const vx = cx - ax, vy = cy - ay, vz = cz - az;
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
    const len = Math.hypot(nx, ny, nz) || 1;
    const key = surfaceKeys[faceSurf[bestT]];
    return { y: bestY, nx: nx / len, ny: ny / len, nz: nz / len, surface: key, surfaceId: faceSurf[bestT] };
  }

  /** 圆形代理与硬墙的推出：返回 {x,z,nx,nz,depth,surface} 或 null */
  function resolveCircle(x, z, r) {
    let hit = null;
    let px = x, pz = z;
    for (let pass = 0; pass < 2; pass++) {
      let moved = false;
      let r0 = Math.floor((px - r - cx0) / CELL), r1 = Math.floor((px + r - cx0) / CELL);
      let c0 = Math.floor((pz - r - cz0) / CELL), c1 = Math.floor((pz + r - cz0) / CELL);
      if (r0 < 0) r0 = 0; if (c0 < 0) c0 = 0;
      if (r1 >= nx) r1 = nx - 1; if (c1 >= nz) c1 = nz - 1;
      for (let c = c0; c <= c1; c++) {
        const row = c * nx;
        for (let rr = r0; rr <= r1; rr++) {
          const cell = row + rr;
          const s = starts[cell], e = starts[cell + 1];
          for (let k = s; k < e; k++) {
            const t = triList[k];
            if (!wallMask[t]) continue;
            const i0 = indices[t * 3] * 3, i1 = indices[t * 3 + 1] * 3, i2 = indices[t * 3 + 2] * 3;
            const ax = positions[i0], az = positions[i0 + 2];
            const bx = positions[i1], bz = positions[i1 + 2];
            const cx = positions[i2], cz = positions[i2 + 2];
            let bestD2 = Infinity, qx = 0, qz = 0;
            // 三条边
            let ex = bx - ax, ez = bz - az;
            let l2 = ex * ex + ez * ez;
            let u = l2 > 1e-12 ? ((px - ax) * ex + (pz - az) * ez) / l2 : 0;
            u = u < 0 ? 0 : u > 1 ? 1 : u;
            let x1 = ax + ex * u, z1 = az + ez * u;
            let d2 = (px - x1) * (px - x1) + (pz - z1) * (pz - z1);
            if (d2 < bestD2) { bestD2 = d2; qx = x1; qz = z1; }
            ex = cx - bx; ez = cz - bz; l2 = ex * ex + ez * ez;
            u = l2 > 1e-12 ? ((px - bx) * ex + (pz - bz) * ez) / l2 : 0;
            u = u < 0 ? 0 : u > 1 ? 1 : u;
            x1 = bx + ex * u; z1 = bz + ez * u;
            d2 = (px - x1) * (px - x1) + (pz - z1) * (pz - z1);
            if (d2 < bestD2) { bestD2 = d2; qx = x1; qz = z1; }
            ex = ax - cx; ez = az - cz; l2 = ex * ex + ez * ez;
            u = l2 > 1e-12 ? ((px - cx) * ex + (pz - cz) * ez) / l2 : 0;
            u = u < 0 ? 0 : u > 1 ? 1 : u;
            x1 = cx + ex * u; z1 = cz + ez * u;
            d2 = (px - x1) * (px - x1) + (pz - z1) * (pz - z1);
            if (d2 < bestD2) { bestD2 = d2; qx = x1; qz = z1; }
            if (bestD2 < r * r) {
              let dist = Math.sqrt(bestD2);
              let nxv, nzv;
              if (dist > 1e-6) { nxv = (px - qx) / dist; nzv = (pz - qz) / dist; }
              else {
                // 圆心恰在墙线上：沿墙段左法向推出
                const tx = bx - ax, tz = bz - az, tl = Math.hypot(tx, tz) || 1;
                nxv = -tz / tl; nzv = tx / tl; dist = 0;
              }
              const depth = r - dist + 0.001;
              px += nxv * depth; pz += nzv * depth;
              hit = { x: px, z: pz, nx: nxv, nz: nzv, depth, surface: surfaceKeys[faceSurf[t]] };
              moved = true;
            }
          }
        }
      }
      if (!moved) break;
    }
    return hit;
  }

  const stats = {
    vertices: totalV, triangles: totalT, sections: sections.length,
    surfaces: Object.fromEntries(surfaceKeys.map((k) => [k, 0])),
    grid: { nx, nz, cell: CELL, registrations: totalReg, wallFaces: wallMask.reduce((a, b) => a + b, 0) },
  };
  for (let t = 0; t < totalT; t++) stats.surfaces[surfaceKeys[faceSurf[t]]]++;
  return { groundAt, resolveCircle, stats, bounds: { minX, maxX, minY, maxY, minZ, maxZ }, surfaceKeys };
}

// 上游 NKC1：按区域记录量化顶点位移和三角索引的增量化，解包到原有碰撞数据结构。
function decodeNkc1(buffer, track, totalV, totalI) {
  const dv = new DataView(buffer);
  if (dv.getUint32(0, true) !== 0x31434b4e) return null;
  const groups = dv.getUint32(4, true);
  const vertexCount = dv.getUint32(8, true), indexCount = dv.getUint32(12, true);
  const scale = track.collision?.positionScale || 10000;
  const bytes = new Uint8Array(buffer);
  const dataStart = 16 + groups * 32;
  if (vertexCount !== totalV || indexCount !== totalI || dataStart > bytes.length) {
    throw new Error('NKC1 counts do not match track manifest');
  }
  const positions = new Float32Array(totalV * 3);
  const indices = new Uint32Array(totalI);
  let vBase = 0, iBase = 0;
  for (let g = 0; g < groups; g++) {
    const at = 16 + g * 32;
    const ax = dv.getFloat32(at, true), ay = dv.getFloat32(at + 4, true), az = dv.getFloat32(at + 8, true);
    const nv = dv.getUint32(at + 12, true), ni = dv.getUint32(at + 16, true);
    if (vBase + nv > totalV || iBase + ni > totalI) throw new Error('Invalid NKC1 group counts');
    let offset = dataStart + dv.getUint32(at + 20, true);
    let x = 0, y = 0, z = 0;
    const nextInt = () => {
      let value = 0, shift = 0, byte;
      do {
        if (offset >= bytes.length) throw new Error('Truncated NKC1 vertex data');
        byte = bytes[offset++];
        value |= (byte & 127) << shift;
        shift += 7;
      } while (byte & 128);
      return (value >>> 1) ^ -(value & 1);
    };
    for (let i = 0; i < nv; i++) {
      x += nextInt(); y += nextInt(); z += nextInt();
      const p = (vBase + i) * 3;
      positions[p] = ax + x / scale;
      positions[p + 1] = ay + y / scale;
      positions[p + 2] = az + z / scale;
    }
    offset = dataStart + dv.getUint32(at + 24, true);
    let index = 0;
    for (let i = 0; i < ni; i++) {
      index += nextInt();
      indices[iBase + i] = index + vBase;
    }
    vBase += nv; iBase += ni;
  }
  if (vBase !== totalV || iBase !== totalI) throw new Error('NKC1 groups are incomplete');
  return { positions, indices };
}
