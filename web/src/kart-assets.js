// 卡丁车模型装载：KART240701 各车型 KN5 转换产物（自有/已授权）。
// 部件：body / steer（方向盘+仪表，绕转向轴旋转）/ wheel_FL|FR|RL|RR（前轮随转向、四轮随速度滚动）
// 另加原创程序化车手（头盔+躯干）——各 mod 本身均不含车手模型。
import * as THREE from 'three';
import { buildDriver, rigDriver } from './driver.js';
import { parseNksGeometry } from './track.js';
import { openPackage } from './asset-package.js';

export function disposeKartModel(model) {
  const resources = new Set();
  model.root.traverse(mesh => {
    if (!mesh.isMesh) return;
    resources.add(mesh.geometry);
    resources.add(mesh.material);
    for (const value of Object.values(mesh.material)) if (value?.isTexture) resources.add(value);
  });
  for (const resource of resources) resource.dispose();
}

export async function loadKartModel(renderer, modelId, textureOverrides, onProgress) {
  const pack = await openPackage(`kart/${modelId}`, (p, label) => onProgress && onProgress(p * 0.7, label));
  const manifest = await pack.read('manifest.json', 'json');
  const overrides = textureOverrides || {};
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const texLoader = new THREE.TextureLoader();
  const totalSteps = manifest.parts.reduce((a, p) => a + p.bins.length, 0) + manifest.materials.length;
  let done = 0;
  const tick = (label) => { done++; onProgress && onProgress(0.7 + done / totalSteps * 0.3, label); };
  const texCache = new Map();

  async function loadTex(rel, srgb) {
    if (!rel) return null;
    if (!texCache.has(rel)) {
      const p = pack.texture(texLoader, rel).then((t) => {
        t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.anisotropy = maxAniso;
        t.needsUpdate = true;
        return t;
      });
      texCache.set(rel, p);
    }
    return texCache.get(rel);
  }

  // ---- 材质（每材质独立贴图对象，UV 区间来自 manifest.uvMin/uvRange；支持皮肤覆写）----
  const mats = {};
  for (const m of manifest.materials) {
    const tx = m.textures || {};
    const cfg = { name: m.name, color: m.color ? Number(m.color) : 0xffffff, roughness: m.roughness, metalness: m.metalness };
    const applyUV = (t) => {
      if (!t) return t;
      t.repeat.set(m.uvRange[0], m.uvRange[1]);
      t.offset.set(m.uvMin[0], m.uvMin[1]);
      return t;
    };
    const baseRel = overrides[m.name + '.BaseColor'] || tx.BaseColor;
    const normalRel = overrides[m.name + '.Normal'] || tx.Normal;
    if (baseRel) cfg.map = applyUV(await loadTex(baseRel, true));
    if (normalRel) {
      cfg.normalMap = applyUV(await loadTex(normalRel, false));
      cfg.normalScale = new THREE.Vector2(0.85, 0.85);
    }
    if (m.emissive) {
      cfg.emissive = new THREE.Color(0xffffff);
      cfg.emissiveIntensity = m.emissive;
      if (cfg.map) cfg.emissiveMap = cfg.map;
    }
    if (m.side === 'DoubleSide') cfg.side = THREE.DoubleSide;
    mats[m.id] = new THREE.MeshStandardMaterial(cfg);
    tick('kart mat ' + m.name);
  }

  // ---- 部件 ----
  const root = new THREE.Group();
  root.name = 'kartModel';
  const body = new THREE.Group(); body.name = 'kartBody';
  root.add(body);
  let steerPivot = null;
  const wheels = {};
  for (const part of manifest.parts) {
    const grp = new THREE.Group();
    grp.name = part.name;
    for (const b of part.bins) {
      const buf = await pack.read(b.file);
      const geo = parseNksGeometry(buf, { ...b, name: part.name + '_' + b.material });
      const mesh = new THREE.Mesh(geo, mats[b.material]);
      mesh.name = part.name + '_' + b.material;
      grp.add(mesh);
      tick('kart ' + part.name);
    }
    if (part.name === 'body') {
      body.add(grp);
    } else if (part.name === 'steer') {
      steerPivot = new THREE.Group();
      steerPivot.position.fromArray(part.pivot);
      steerPivot.add(grp);
      root.add(steerPivot);
    } else if (part.name.startsWith('wheel_')) {
      const key = part.name.slice(6);
      const pivot = new THREE.Group();
      pivot.position.fromArray(part.pivot);
      const steerWrap = new THREE.Group();
      const spinWrap = new THREE.Group();
      steerWrap.add(spinWrap);
      spinWrap.add(grp);
      pivot.add(steerWrap);
      root.add(pivot);
      wheels[key] = { pivot, steerWrap, spinWrap, front: key[0] === 'F' };
    }
  }

  const driver = buildDriver(manifest);
  const poseDriver = rigDriver(driver,manifest);
  root.add(driver);
  poseDriver(0);

  const steerAxis = new THREE.Vector3().fromArray(manifest.steer.axis).normalize();
  const steerMaxRad = (manifest.steer.maxDeg * Math.PI) / 180;
  const q = new THREE.Quaternion();

  return {
    root,
    modelId,
    camera: manifest.camera,
    manifest,
    groundOffsetY: manifest.groundOffsetY || 0,
    setPose(x, y, z, yaw, pitch, roll) {
      root.position.set(x, y, z);
      root.rotation.order = 'YXZ';
      root.rotation.set(pitch, yaw, roll);
    },
    /** 转向/滚动：steer[-1..1]、wheelSpin 弧度 */
    update(steer, wheelSpin, view) {
      if (view !== 'cockpit') poseDriver(steer);
      if (steerPivot) {
        // 轴统一指向 +Z（车头方向）：正角 = 驾驶员看顺时针（右转）
        q.setFromAxisAngle(steerAxis, steer * steerMaxRad);
        steerPivot.quaternion.copy(q);
      }
      for (const key of Object.keys(wheels)) {
        const w = wheels[key];
        // 屏幕右 = -X：右转前轮绕 +Y 负向
        if (w.front) w.steerWrap.rotation.y = -steer * 0.45;
        w.spinWrap.rotation.x = wheelSpin;
      }
      driver.visible = view !== 'cockpit';
    },
    setDriverColor(color) { driver.getObjectByName('helmetLivery').material.color.setHex(color); },
    setView(view) {
      driver.visible = view !== 'cockpit';
    },
  };
}
