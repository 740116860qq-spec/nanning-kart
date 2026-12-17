// 原创原创极简卡丁车（程序化几何，非任何第三方模型）与驾驶舱覆盖层。
import * as THREE from 'three';

function std(color, roughness = 0.6, metalness = 0.2) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function box(w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}

export function buildKartVisual() {
  const kart = new THREE.Group();
  kart.name = 'kart';
  const matDark = std(0x181b20, 0.55, 0.35);
  const matFrame = std(0x343a44, 0.5, 0.55);
  const matAccent = std(0xffc21a, 0.42, 0.2);
  const matTyre = std(0x0d0e10, 0.92, 0.02);
  const matSeat = std(0x0c0d0f, 0.9, 0.02);
  const matMetal = std(0x9aa2ad, 0.32, 0.85);
  const matHelmet = std(0xf2f5f8, 0.3, 0.15);
  const matVisor = std(0x0c1620, 0.1, 0.6);

  // 底板 + 车架纵梁 + 侧箱
  kart.add(box(0.82, 0.045, 1.72, matDark, 0, 0.085, 0));
  kart.add(box(0.08, 0.07, 1.78, matFrame, 0.28, 0.125, 0));
  kart.add(box(0.08, 0.07, 1.78, matFrame, -0.28, 0.125, 0));
  for (const sx of [-1, 1]) {
    kart.add(box(0.17, 0.15, 0.86, matFrame, sx * 0.55, 0.17, -0.04));
    kart.add(box(0.18, 0.022, 0.78, matAccent, sx * 0.55, 0.252, -0.04));
  }
  // 前鼻锥 + 前保险杠
  kart.add(box(0.56, 0.11, 0.42, matFrame, 0, 0.155, 0.84));
  kart.add(box(0.36, 0.04, 0.3, matAccent, 0, 0.22, 0.86));
  const frontBar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.96, 10), matAccent);
  frontBar.rotation.z = Math.PI / 2; frontBar.position.set(0, 0.16, 1.02); kart.add(frontBar);
  // 后保险杠 + 发动机
  const rearBar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.1, 10), matFrame);
  rearBar.rotation.z = Math.PI / 2; rearBar.position.set(0, 0.2, -1.0); kart.add(rearBar);
  kart.add(box(0.34, 0.3, 0.36, matMetal, 0.26, 0.3, -0.6));
  kart.add(box(0.12, 0.1, 0.22, matDark, 0.44, 0.38, -0.52));
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.42, 10), matMetal);
  exhaust.rotation.x = Math.PI / 2 - 0.25; exhaust.position.set(0.34, 0.36, -0.86); kart.add(exhaust);

  // 座椅
  kart.add(box(0.42, 0.08, 0.44, matSeat, 0, 0.2, -0.3));
  kart.add(box(0.42, 0.52, 0.07, matSeat, 0, 0.46, -0.52, -0.22, 0, 0));
  // 车手：躯干 + 头盔
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.3, 6, 12), matDark);
  torso.position.set(0, 0.62, -0.26); torso.rotation.x = -0.2; kart.add(torso);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.148, 20, 14), matHelmet);
  helmet.position.set(0, 1.0, -0.2); kart.add(helmet);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.152, 16, 10, 0, Math.PI * 0.9, Math.PI * 0.32, Math.PI * 0.26), matVisor);
  visor.position.set(0, 1.0, -0.2); visor.rotation.y = -Math.PI * 0.1; kart.add(visor);
  const stripe = box(0.05, 0.05, 0.3, matAccent, 0, 1.13, -0.17); kart.add(stripe);

  // 方向盘（追尾可见）
  const wheelGroup = new THREE.Group();
  wheelGroup.position.set(0, 0.78, 0.18);
  wheelGroup.rotation.x = -0.6;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.02, 8, 20), matDark);
  wheelGroup.add(rim);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 10), matMetal);
  hub.rotation.x = Math.PI / 2; wheelGroup.add(hub);
  wheelGroup.add(box(0.22, 0.028, 0.028, matAccent, 0, 0, 0));
  kart.add(wheelGroup);

  // 车轮
  const wheels = [];
  const mkWheel = (x, z, r, w, front) => {
    const geo = new THREE.CylinderGeometry(r, r, w, 18);
    geo.rotateZ(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, matTyre);
    const hubGeo = new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.012, 12);
    hubGeo.rotateZ(Math.PI / 2);
    mesh.add(new THREE.Mesh(hubGeo, matMetal));
    const pivot = new THREE.Group();
    pivot.position.set(x, r, z);
    pivot.add(mesh);
    kart.add(pivot);
    wheels.push({ pivot, mesh, r, front });
  };
  mkWheel(0.65, 0.525, 0.135, 0.13, true);
  mkWheel(-0.65, 0.525, 0.135, 0.13, true);
  mkWheel(0.66, -0.525, 0.16, 0.17, false);
  mkWheel(-0.66, -0.525, 0.16, 0.17, false);

  // 贴地假阴影
  const blob = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 24),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false })
  );
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.025; kart.add(blob);

  // 驾驶舱覆盖层（相机子节点）
  const overlay = new THREE.Group();
  overlay.name = 'cockpit';
  // 转向柱与方向盘（贴近真实驾驶舱比例：小直径、偏低）
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(0, -0.3, -0.56);
  wheelPivot.rotation.x = -0.5;
  const spin = new THREE.Group();
  const rim2 = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.019, 10, 28), std(0x121418, 0.62, 0.25));
  spin.add(rim2);
  for (const sx of [-1, 1]) {
    const grip = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.055, 4, 8), std(0x1b1f25, 0.7, 0.05));
    grip.rotation.z = Math.PI / 2; grip.position.set(sx * 0.112, 0, 0); spin.add(grip);
  }
  spin.add(box(0.21, 0.022, 0.02, std(0x2c3138, 0.4, 0.65), 0, 0, 0));
  spin.add(box(0.022, 0.1, 0.02, std(0x2c3138, 0.4, 0.65), 0, 0.05, 0));
  const hub2 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.035, 12), std(0xffc21a, 0.42, 0.35));
  hub2.rotation.x = Math.PI / 2; spin.add(hub2);
  wheelPivot.add(spin);
  overlay.add(wheelPivot);
  // 前鼻板与仪表小灯（深色为主，细黄条点缀）
  const nose = box(0.96, 0.1, 0.6, std(0x1c2026, 0.6, 0.3), 0, -0.68, -1.18, 0.06, 0, 0);
  overlay.add(nose);
  overlay.add(box(0.38, 0.016, 0.12, std(0xffc21a, 0.45, 0.2), 0, -0.615, -0.99, 0.06, 0, 0));
  const dash = box(0.24, 0.06, 0.025, std(0x0c1015, 0.35, 0.4), 0, -0.415, -0.82, -0.5, 0, 0);
  overlay.add(dash);
  for (let i = 0; i < 5; i++) {
    const led = box(0.022, 0.015, 0.01, std(0x2f343a, 0.3, 0.2), -0.064 + i * 0.032, -0.405, -0.806, -0.5, 0, 0);
    led.name = 'led' + i;
    overlay.add(led);
  }
  // 前轮两侧边缘
  for (const sx of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.11, 16), std(0x0d0e10, 0.9, 0.02));
    w.geometry.rotateZ(Math.PI / 2);
    w.position.set(sx * 0.62, -0.76, -1.26);
    w.name = 'frontWheel' + sx;
    overlay.add(w);
  }
  overlay.visible = false;

  return { kart, overlay, wheels, steerWheelSpin: spin, cockpitLeds: [0, 1, 2, 3, 4].map((i) => overlay.getObjectByName('led' + i)) };
}
