// 可选车辆（KART240701，自有/已授权）：车模、动力、相机与音效配置。
// 已接 5 台：OTK KZ / ACFL / TRKG 200·206·225；源包其余 3 台 Sodi（贴图为 1×1 占位、顶点法线无效、outdoor GX270 仅 data.acd）暂不接入。
// 动力数据取自各车 data/{power.lut, drivetrain.ini, engine.ini, tyres.ini, car.ini, brakes.ini}；
// 阻力 CdA 为按极速目标估算的标定值；横向抓地/转向/制动沿用统一估算（见 docs/验收报告-v3.md）。
export const VEHICLES = [
  {
    id: 'otk_kz', name: 'Tony Kart OTK KZ', tag: '二冲 125 · 6 挡序列式', gearsLabel: '6 挡自动',
    topKmh: 130, desc: '厂队竞技 KZ：4.149–1.8 六挡、14,000 rpm，极速约 130 km/h。', model: 'otk_kz', audioSet: 'otk_kz',
    camera: { eye: [0, 0.68846, -0.403113], pitchDeg: -6, fov: 62 },
    params: {
      mass: 145, wheelRadius: 0.139, gears: [4.149, 3.5, 3.1, 2.7, 2.149, 1.8], finalDrive: 2.7, reverseRatio: -2.298,
      torqueLut: [[0, 0], [1000, 5], [6000, 11], [8500, 15], [10500, 17], [12000, 18], [13200, 20], [14400, 14], [15700, 6], [16500, 5]],
      idleRpm: 3000, launchRpm: 8000, limiterRpm: 14000, shiftUpRpm: 13400, shiftDownRpm: 9500, downshiftCoastRpm: 8000,
      shiftUpTime: 0.13, shiftDownTime: 0.14, coastTorqueRef: 4.0, coastRpmRef: 12500, cdA: 0.715,
    },
    audio: {
      dir: 'otk_kz/audio', files: { idle: 'kz_idle', mid: 'kz_mid', high: 'kz_high', off: 'kz_off', skid: 'skid', roll: 'rolling', up: 'gearup', down: 'geardn' },
      refs: { idle: 3600, mid: 8500, high: 12000, off: 10000 },
    },
  },
  {
    id: 'acfl', name: 'ACFL Gokart', tag: '二冲 IAME X30 · 单挡', gearsLabel: '单挡直驱',
    topKmh: 97, desc: '高转二冲竞赛车：X30 扭矩曲线到 16,000 rpm，单齿比 2.855，极速约 97 km/h。', model: 'acfl', audioSet: 'acfl',
    camera: { eye: [-0.00186553, 0.752096, -0.460256], pitchDeg: 0, fov: 62 },
    params: {
      mass: 155, wheelRadius: 0.1275, gears: [2.855], finalDrive: 2.77, reverseRatio: -2.5,
      torqueLut: [[0, 0], [1000, 8], [2000, 8], [3000, 8], [4000, 8.4], [5000, 8.8], [6000, 9], [7000, 9.4], [8000, 10], [9000, 10.2],
        [10000, 12], [11000, 13.7], [12000, 14.1], [13000, 14], [13500, 13.5], [14000, 13], [15000, 11.2], [16000, 9], [16050, 0], [17000, 0]],
      idleRpm: 3000, launchRpm: 10000, limiterRpm: 16000, shiftUpRpm: 17000, shiftDownRpm: 0, downshiftCoastRpm: 0,
      shiftUpTime: 0, shiftDownTime: 0, coastTorqueRef: 2.5, coastRpmRef: 12000, cdA: 0.55,
    },
    audio: {
      dir: 'acfl/audio', files: { idle: 'idle', mid: 'mid', high: 'high', off: 'off', skid: 'skid', roll: 'roll' },
      refs: { idle: 5200, mid: 9500, high: 15200, off: 9500 },
    },
  },
  {
    id: 'trkg200', name: 'TRKG NO.200', tag: '四冲 200 · 单挡', gearsLabel: '单挡自动',
    topKmh: 56, desc: '入门四冲：齿比 0.838 × 3.7，3,700 rpm 断油，极速约 56 km/h。', model: 'trkg', audioSet: 'gx270',
    camera: { eye: [-0.004944, 0.655514, -0.295577], pitchDeg: -6, fov: 62 },
    params: {
      mass: 155, wheelRadius: 0.1275, gears: [0.838], finalDrive: 3.7, reverseRatio: -2.5,
      torqueLut: [[0, 0], [1000, 1], [1400, 12], [1600, 14], [2000, 18.231], [2500, 18.847], [2750, 17.639], [3000, 16.131], [3400, 13.581], [3650, 3], [3700, 0]],
      idleRpm: 1500, launchRpm: 2200, limiterRpm: 3700, shiftUpRpm: 3701, shiftDownRpm: 0, downshiftCoastRpm: 0,
      shiftUpTime: 0, shiftDownTime: 0, coastTorqueRef: 1.2, coastRpmRef: 3000, cdA: 0.75,
    },
    audio: {
      dir: 'gx270/audio', files: { idle: 'idle', mid: 'mid', high: 'high', off: 'off', skid: 'skid', roll: 'roll' },
      refs: { idle: 1500, mid: 2600, high: 3500, off: 1500 },
    },
  },
  {
    id: 'trkg206', name: 'TRKG NO.206', tag: '四冲 206 · 单挡', gearsLabel: '单挡自动',
    topKmh: 65, desc: '中阶四冲：齿比 1.149 × 3.7，6,100 rpm 断油，极速约 65 km/h。', model: 'trkg', audioSet: 'kart4t',
    overrides: { 'BODY.BaseColor': 'tex/body_206.webp' },
    camera: { eye: [-0.004944, 0.655514, -0.295577], pitchDeg: -6, fov: 62 },
    params: {
      mass: 155, wheelRadius: 0.1275, gears: [1.149], finalDrive: 3.7, reverseRatio: -2.5,
      torqueLut: [[0, 0], [500, 6], [1000, 10], [1300, 11], [2000, 12], [4300, 16], [5200, 11], [5500, 10], [5700, 6], [6100, 2]],
      idleRpm: 1500, launchRpm: 3000, limiterRpm: 6100, shiftUpRpm: 6101, shiftDownRpm: 0, downshiftCoastRpm: 0,
      shiftUpTime: 0, shiftDownTime: 0, coastTorqueRef: 2.0, coastRpmRef: 4800, cdA: 0.75,
    },
    audio: {
      dir: 'kart4t/audio', files: { idle: 'idle', mid: 'mid', high: 'high', off: 'off', skid: 'skid', roll: 'roll' },
      refs: { idle: 1600, mid: 3300, high: 5400, off: 5000 },
    },
  },
  {
    id: 'trkg225', name: 'TRKG NO.225', tag: '四冲 225 · 单挡', gearsLabel: '单挡自动',
    topKmh: 73, desc: '高阶四冲：齿比 1.149 × 3.7，6,500 rpm 断油，极速约 73 km/h。', model: 'trkg', audioSet: 'kart4t',
    overrides: { 'BODY.BaseColor': 'tex/body_225.webp' },
    camera: { eye: [-0.004944, 0.699756, -0.400412], pitchDeg: -6, fov: 62 },
    params: {
      mass: 155, wheelRadius: 0.1275, gears: [1.149], finalDrive: 3.7, reverseRatio: -2.5,
      torqueLut: [[0, 0], [500, 6], [1000, 10], [1300, 11], [2000, 12], [4500, 20], [5500, 19], [6000, 13], [6500, 6.5]],
      idleRpm: 1500, launchRpm: 3500, limiterRpm: 6500, shiftUpRpm: 6501, shiftDownRpm: 0, downshiftCoastRpm: 0,
      shiftUpTime: 0, shiftDownTime: 0, coastTorqueRef: 2.2, coastRpmRef: 5000, cdA: 0.75,
    },
    audio: {
      dir: 'kart4t/audio', files: { idle: 'idle', mid: 'mid', high: 'high', off: 'off', skid: 'skid', roll: 'roll' },
      refs: { idle: 1600, mid: 3300, high: 5400, off: 5000 },
    },
  },
];

export function getVehicle(id) {
  return VEHICLES.find((v) => v.id === id) || null;
}

/** 统一操控/阻力默认值 + 车辆动力参数 → CONFIG.kart 形态（kart.js 直接读取） */
export function buildKartConfig(v) {
  return {
    wheelbase: 1.05, trackWidth: 1.30, airDensity: 1.2, crr: 0.015,
    tractionAccel: 11.0, brakeDecel: 8.4, latGripAccel: 14.8, steerAssist: 0.95,
    maxSteer: (28 * Math.PI) / 180, steerBuildRate: 7.5, steerReturnRate: 10.0,
    reverseMaxSpeed: 8 / 3.6, reverseAccel: 2.2, reverseHoldTime: 0.35,
    bodyRadius: 0.42, bodyCircleOffset: 0.45, driveEfficiency: 0.92,
    ...v.params,
  };
}
