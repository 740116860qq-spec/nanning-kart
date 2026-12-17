// 远端卡丁车。进入视野前先给出轻量车，近距离再显示对方选定的车模和涂装。
import { loadKartModel, disposeKartModel } from './kart-assets.js';
import { rigDriver } from './driver.js';
import { getVehicle } from './vehicles.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const M = new THREE.Matrix4();
const COL = new THREE.Color();

function part(geo, color, x, y, z, rx = 0, ry = 0, rz = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  M.makeRotationFromEuler(new THREE.Euler(rx, ry, rz));
  M.setPosition(x, y, z);
  g.applyMatrix4(M);
  COL.setHex(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = COL.r; arr[i * 3 + 1] = COL.g; arr[i * 3 + 2] = COL.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}

let wheelGeo = null;
let tyreMat = null;

let proxyCount = 0;

function buildProxy(accentHex) {
  const accent = accentHex || 0xffd23f;
  const dark = 0x1c2026, frame = 0x30363f, seat = 0x0f1114, metal = 0x8b939d, suit = 0x1b1f25, helmet = 0xeef2f6;
  const parts = [
    part(new THREE.BoxGeometry(0.82, 0.05, 1.7), dark, 0, 0.09, 0),
    part(new THREE.BoxGeometry(0.18, 0.15, 0.86), accent, 0.55, 0.17, -0.04),
    part(new THREE.BoxGeometry(0.18, 0.15, 0.86), accent, -0.55, 0.17, -0.04),
    part(new THREE.BoxGeometry(0.56, 0.12, 0.44), accent, 0, 0.16, 0.84),
    part(new THREE.BoxGeometry(0.34, 0.28, 0.34), metal, 0.25, 0.29, -0.58),
    part(new THREE.CylinderGeometry(0.032, 0.032, 0.96, 8), frame, 0, 0.17, 1.02, 0, 0, Math.PI / 2),
    part(new THREE.CylinderGeometry(0.036, 0.036, 1.08, 8), dark, 0, 0.2, -0.98, 0, 0, Math.PI / 2),
    part(new THREE.BoxGeometry(0.42, 0.08, 0.44), seat, 0, 0.2, -0.3),
    part(new THREE.BoxGeometry(0.42, 0.52, 0.07), seat, 0, 0.46, -0.52, -0.22, 0, 0),
    part(new THREE.CapsuleGeometry(0.16, 0.3, 4, 10), suit, 0, 0.62, -0.26, -0.2, 0, 0),
    part(new THREE.SphereGeometry(0.148, 14, 10), helmet, 0, 1.0, -0.2),
    part(new THREE.SphereGeometry(0.15, 14, 8, 0, Math.PI * 2, Math.PI * 0.36, Math.PI * 0.22), accent, 0, 1.0, -0.2),
    part(new THREE.TorusGeometry(0.125, 0.02, 6, 14), dark, 0, 0.78, 0.18, -0.6, 0, 0),
  ];
  const bodyGeo = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  const body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.18 }));
  if (!wheelGeo) {
    wheelGeo = new THREE.CylinderGeometry(0.145, 0.145, 0.15, 12);
    wheelGeo.rotateZ(Math.PI / 2);
    tyreMat = new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 0.92, metalness: 0.02 });
  }
  proxyCount++;
  const group = new THREE.Group();
  group.name = 'remoteProxy';
  group.add(body);
  const wheels = [];
  for (const [x, z, r, w] of [[0.63, 0.52, 0.135, 0.13], [-0.63, 0.52, 0.135, 0.13], [0.64, -0.52, 0.16, 0.17], [-0.64, -0.52, 0.16, 0.17]]) {
    const mesh = new THREE.Mesh(wheelGeo, tyreMat);
    mesh.rotation.order = 'YXZ';
    mesh.scale.set(w / 0.15, r / 0.145, r / 0.145);
    mesh.position.set(x, r, z);
    group.add(mesh);
    wheels.push({ mesh, r, front: z > 0 });
  }
  return {
    group,
    update(steer, spin) {
      for (const w of wheels) {
        if (w.front) w.mesh.rotation.y = -steer * 0.45;
        w.mesh.rotation.x = spin;
      }
    },
    dispose() {
      bodyGeo.dispose();
      body.material.dispose();
      if (--proxyCount === 0) {
        wheelGeo.dispose();
        tyreMat.dispose();
        wheelGeo = tyreMat = null;
      }
    },
  };
}

// 同车号共享加载任务、几何和材质。借用本地车模时不接管它的释放。
const pools = new WeakMap();

function acquire(renderer, vehicle, local) {
  if (local?.modelId === vehicle.model) return { ready: Promise.resolve(local), release() {} };
  if (!pools.has(renderer)) pools.set(renderer, new Map());
  const pool = pools.get(renderer);
  let entry = pool.get(vehicle.id);
  if (!entry) {
    const ready = loadKartModel(renderer, vehicle.model, vehicle.overrides);
    entry = { refs: 0, ready };
    pool.set(vehicle.id, entry);
  }
  entry.refs++;
  return {
    ready: entry.ready,
    release() {
      if (--entry.refs) return;
      pool.delete(vehicle.id);
      // 可能在请求完成前已离场。加载失败由显示逻辑回退为轻量车。
      entry.ready.then(disposeKartModel, () => {});
    },
  };
}

function instance(model, color) {
  const root = model.root.clone();
  // 清除本车的世界变换与驾驶舱隐藏状态，远端车各自驱动车轮和方向盘。
  root.position.set(0, model.groundOffsetY, 0);
  root.quaternion.identity();
  root.visible = true;
  const driver = root.getObjectByName('driver');
  driver.visible = true;
  const poseDriver = rigDriver(driver, model.manifest);
  const stripe = driver.getObjectByName('helmetLivery');
  if (stripe) {
    stripe.material = stripe.material.clone();
    stripe.material.color.setHex(color);
  }
  const pivot = root.getObjectByName('steer')?.parent;
  const axis = new THREE.Vector3().fromArray(model.manifest.steer.axis).normalize();
  const maxAngle = THREE.MathUtils.degToRad(model.manifest.steer.maxDeg);
  const wheels = model.manifest.parts.filter(p => p.name.startsWith('wheel_')).map(p => ({
    spinWrap: root.getObjectByName(p.name).parent,
    front: p.name.startsWith('wheel_F'),
  }));
  return {
    root,
    update(steer, spin) {
      poseDriver(steer);
      if (pivot) pivot.quaternion.setFromAxisAngle(axis, steer * maxAngle);
      for (const { spinWrap, front } of wheels) {
        if (front) spinWrap.parent.rotation.y = -steer * 0.45;
        spinWrap.rotation.x = spin;
      }
    },
    dispose() { stripe?.material.dispose(); },
  };
}

export function buildRemoteKart(color = 0xffd23f, vehicleId, renderer, local = null) {
  const vehicle = getVehicle(vehicleId);
  const group = new THREE.Group();
  const proxy = buildProxy(color);
  group.add(proxy.group);
  let detailed = null, asset = null, ready = null;
  let near = false, disposed = false;

  async function load() {
    try {
      asset = acquire(renderer, vehicle, local);
      const model = await asset.ready;
      if (disposed) return;
      detailed = instance(model, color);
      detailed.root.visible = near;
      proxy.group.visible = !near;
      group.add(detailed.root);
    } catch (err) {
      if (!disposed) console.warn('远端车模加载失败，使用轻量车', vehicle.id, err);
    }
  }

  return {
    group,
    radius: vehicle?.params.wheelRadius || 0.145,
    get ready() { return ready; },
    get realModel() { return detailed?.root ?? null; },
    update(x, y, z, yaw, steer, spin, cameraPosition, world) {
      if (disposed) return;
      group.position.set(x, y, z);
      // 两个切换距离避免临界点反复跳变。未加载或不可用时始终保留轻量车。
      near = group.position.distanceToSquared(cameraPosition) <= (near ? 36 * 36 : 28 * 28);
      if (near && !ready && vehicle && renderer) ready = load();
      const n = near && world?.groundAt(x, z, y + 0.8);
      let pitch = 0, roll = 0;
      if (n) {
        const s = Math.sin(yaw), c = Math.cos(yaw);
        pitch = Math.atan2(n.nx * s + n.nz * c, n.ny);
        roll = -Math.atan2(n.nx * c - n.nz * s, n.ny);
      }
      group.rotation.set(pitch, yaw, roll, 'YXZ');
      if (detailed) detailed.root.visible = near;
      proxy.group.visible = !detailed || !near;
      (proxy.group.visible ? proxy : detailed).update(steer, spin);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      group.clear();
      proxy.dispose();
      detailed?.dispose();
      detailed = null;
      asset?.release();
      asset = null;
    },
  };
}
