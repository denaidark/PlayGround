// Procedural low-poly model factory for every unit and structure in the game.
import * as THREE from './vendor/three.module.min.js';

// ------------------------------------------------------------------ material / geometry caches
const matCache = new Map();
export function mat(color, o = {}) {
  const key = `${color}|${o.r ?? 0.62}|${o.m ?? 0.22}|${o.e ?? 0}|${o.ei ?? 1}|${o.flat ? 1 : 0}|${o.opacity ?? 1}|${o.side ?? 0}`;
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({
      color,
      roughness: o.r ?? 0.62,
      metalness: o.m ?? 0.22,
      emissive: o.e ?? 0x000000,
      emissiveIntensity: o.ei ?? 1,
      flatShading: !!o.flat,
      transparent: (o.opacity ?? 1) < 1,
      opacity: o.opacity ?? 1,
      side: o.side ?? THREE.FrontSide,
    }));
  }
  return matCache.get(key);
}

const geoCache = new Map();
function geo(kind, ...args) {
  const key = kind + '|' + args.join(',');
  if (!geoCache.has(key)) {
    const G = THREE;
    let g;
    switch (kind) {
      case 'box': g = new G.BoxGeometry(...args); break;
      case 'cyl': g = new G.CylinderGeometry(...args); break;
      case 'cone': g = new G.ConeGeometry(...args); break;
      case 'sph': g = new G.SphereGeometry(...args); break;
      case 'tor': g = new G.TorusGeometry(...args); break;
      case 'oct': g = new G.OctahedronGeometry(...args); break;
      case 'dode': g = new G.DodecahedronGeometry(...args); break;
      case 'ico': g = new G.IcosahedronGeometry(...args); break;
      default: g = new G.BoxGeometry(1, 1, 1);
    }
    geoCache.set(key, g);
  }
  return geoCache.get(key);
}

function node(parent, geometry, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}
const B = (p, w, h, d, m, x, y, z, rx, ry, rz) => node(p, geo('box', w, h, d), m, x, y, z, rx, ry, rz);
const C = (p, rT, rB, h, seg, m, x, y, z, rx, ry, rz) => node(p, geo('cyl', rT, rB, h, seg), m, x, y, z, rx, ry, rz);
const CO = (p, r, h, seg, m, x, y, z, rx, ry, rz) => node(p, geo('cone', r, h, seg), m, x, y, z, rx, ry, rz);
const SP = (p, r, m, x, y, z, sx = 1, sy = 1, sz = 1, ws = 12, hs = 9, rx = 0, ry = 0, rz = 0) => node(p, geo('sph', r, ws, hs), m, x, y, z, rx, ry, rz, sx, sy, sz);
const G = (p) => { const g = new THREE.Group(); p.add(g); return g; };
const marker = (p, x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); p.add(o); return o; };

// ------------------------------------------------------------------ palette
const P = {
  blue: mat(0x2c78e0, { r: 0.42, m: 0.55 }),
  blueLight: mat(0x4b9bff, { r: 0.38, m: 0.5 }),
  blueDark: mat(0x1c3f7a, { r: 0.5, m: 0.5 }),
  metal: mat(0x9aa8b8, { r: 0.36, m: 0.78 }),
  dark: mat(0x232f3f, { r: 0.55, m: 0.6 }),
  black: mat(0x0c131d, { r: 0.5, m: 0.4 }),
  accent: mat(0xffb23e, { r: 0.4, m: 0.45 }),
  accentDark: mat(0xc9791d, { r: 0.5, m: 0.4 }),
  glow: mat(0x63dcff, { r: 0.25, m: 0.1, e: 0x35c8ff, ei: 2.2 }),
  glowWarm: mat(0xffb24a, { r: 0.3, m: 0.1, e: 0xff8a1f, ei: 2.0 }),
  glowRed: mat(0xff4a4a, { r: 0.3, m: 0.1, e: 0xff2020, ei: 1.8 }),
  glass: mat(0x0b1a2c, { r: 0.15, m: 0.8, e: 0x1a7fb0, ei: 0.7 }),
  // Swarm palette
  flesh: mat(0x6d3d72, { r: 0.72, m: 0.05, flat: true }),
  fleshDark: mat(0x3c2346, { r: 0.8, m: 0.04, flat: true }),
  carapace: mat(0x261a31, { r: 0.55, m: 0.25, flat: true }),
  bone: mat(0xd8c79f, { r: 0.58, m: 0.08, flat: true }),
  boneDark: mat(0x9e8b6c, { r: 0.65, m: 0.08, flat: true }),
  zGlow: mat(0xff7b2a, { r: 0.3, m: 0.05, e: 0xff5a12, ei: 2.4 }),
  zGlowGreen: mat(0xa8ff4a, { r: 0.3, m: 0.05, e: 0x7dff2a, ei: 1.9 }),
  zPool: mat(0xff6a22, { r: 0.25, m: 0.1, e: 0xff4a10, ei: 1.45 }),
  red: mat(0xc22f4a, { r: 0.45, m: 0.35 }),
  redDark: mat(0x6b1f35, { r: 0.55, m: 0.35 }),
};

// ------------------------------------------------------------------ units

function buildSCV() {
  const root = new THREE.Group();
  const body = G(root);
  // tracked chassis
  B(body, 0.92, 0.42, 1.35, P.dark, 0, 0.62, 0);
  for (const s of [-1, 1]) {
    B(body, 0.3, 0.44, 1.58, P.black, s * 0.62, 0.38, 0);
    for (let i = -1; i <= 1; i++) C(body, 0.21, 0.21, 0.34, 8, P.metal, s * 0.64, 0.38, i * 0.48, 0, 0, Math.PI / 2);
    B(body, 0.22, 0.16, 1.2, P.accent, s * 0.82, 0.61, 0);
  }
  // cockpit
  B(body, 0.86, 0.58, 0.78, P.blue, 0, 1.14, 0.05);
  B(body, 0.95, 0.16, 0.7, P.accent, 0, 1.48, 0.02);
  B(body, 0.72, 0.28, 0.08, P.glass, 0, 1.18, 0.45);
  B(body, 0.3, 0.07, 0.05, P.glow, 0, 1.41, 0.5);
  // side vents + exhausts
  B(body, 0.18, 0.4, 0.6, P.metal, -0.52, 1.02, -0.15);
  B(body, 0.18, 0.4, 0.6, P.metal, 0.52, 1.02, -0.15);
  for (const s of [-1, 1]) {
    C(body, 0.09, 0.11, 0.46, 8, P.dark, s * 0.3, 1.32, -0.56, 0.45);
    C(body, 0.09, 0.1, 0.08, 8, P.accent, s * 0.3, 1.53, -0.66, 0.45);
  }
  // hydraulic arms with claw
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = G(body);
    arm.position.set(s * 0.55, 1.18, 0.28);
    B(arm, 0.16, 0.18, 0.72, P.metal, 0, 0, 0.3);
    B(arm, 0.2, 0.22, 0.2, P.accent, 0, 0, 0.68);
    B(arm, 0.1, 0.12, 0.36, P.dark, s * 0.1, 0.03, 0.9, 0, s * 0.35, 0);
    B(arm, 0.1, 0.12, 0.36, P.dark, -s * 0.1, 0.03, 0.9, 0, -s * 0.35, 0);
    arm.rotation.x = -0.18;
    arms.push(arm);
  }
  // beacon + antenna
  C(body, 0.035, 0.035, 0.62, 6, P.metal, -0.32, 1.86, -0.05);
  SP(body, 0.075, P.glow, -0.32, 2.2, -0.05, 1, 1, 1, 8, 6);
  B(body, 0.36, 0.2, 0.36, P.dark, 0, 1.18, -0.45);
  // cargo indicator
  const cargo = SP(body, 0.24, mat(0x4fd6ff, { e: 0x33c2ff, ei: 2.2, r: 0.2, m: 0.1, flat: true }), 0, 1.82, -0.42, 1, 1, 1, 6, 4);
  cargo.visible = false;
  root.scale.setScalar(1.16);
  root.userData = { arms, cargo, bob: body, kind: 'scv' };
  return root;
}

function buildMarine() {
  const root = new THREE.Group();
  const body = G(root);
  // legs
  for (const s of [-1, 1]) {
    B(body, 0.3, 0.55, 0.36, P.dark, s * 0.22, 0.42, 0);
    B(body, 0.33, 0.2, 0.5, P.black, s * 0.22, 0.14, 0.06);
    B(body, 0.24, 0.2, 0.16, P.metal, s * 0.22, 0.6, 0.17);
  }
  // torso
  B(body, 0.86, 0.62, 0.52, P.blue, 0, 1.05, 0);
  B(body, 0.6, 0.28, 0.12, P.blueLight, 0, 1.18, 0.27);
  B(body, 0.72, 0.14, 0.56, P.accent, 0, 0.77, 0);
  B(body, 0.62, 0.5, 0.28, P.dark, 0, 1.12, -0.36);
  B(body, 0.16, 0.34, 0.08, P.metal, -0.2, 1.14, -0.52);
  B(body, 0.16, 0.34, 0.08, P.metal, 0.2, 1.14, -0.52);
  const jet = SP(body, 0.11, P.glowWarm, 0, 1.12, -0.54, 1, 1, 1, 8, 6);
  jet.castShadow = false;
  // shoulders
  for (const s of [-1, 1]) {
    B(body, 0.42, 0.34, 0.52, P.blueLight, s * 0.57, 1.36, 0);
    B(body, 0.46, 0.1, 0.56, P.accent, s * 0.57, 1.55, 0);
  }
  // helmet
  SP(body, 0.3, P.blueDark, 0, 1.68, 0.02, 1, 1.05, 1.05, 10, 8);
  B(body, 0.46, 0.18, 0.16, P.glass, 0, 1.7, 0.25);
  B(body, 0.36, 0.055, 0.05, P.glow, 0, 1.71, 0.335).castShadow = false;
  B(body, 0.1, 0.22, 0.3, P.accent, 0, 1.92, -0.02);
  // rifle
  const rifle = G(body);
  rifle.position.set(0.46, 1.08, 0.2);
  B(rifle, 0.14, 0.18, 0.95, P.dark, 0, 0, 0.38);
  B(rifle, 0.1, 0.1, 0.5, P.metal, 0, 0.02, 1.0);
  B(rifle, 0.16, 0.22, 0.2, P.accent, 0, -0.16, 0.2);
  B(rifle, 0.08, 0.06, 0.14, P.glow, 0, 0.12, 0.3).castShadow = false;
  const muzzle = marker(rifle, 0, 0.02, 1.3);
  // arm holding rifle
  B(body, 0.22, 0.22, 0.5, P.blue, 0.42, 1.16, 0.33, -0.3, 0, 0);
  B(body, 0.22, 0.3, 0.24, P.blue, -0.48, 1.1, 0.16, 0.4, 0, 0);
  root.scale.setScalar(1.28);
  root.userData = { muzzle, bob: body, rifle, kind: 'marine' };
  return root;
}

function buildMarauder() {
  const root = new THREE.Group();
  const body = G(root);
  for (const s of [-1, 1]) {
    B(body, 0.38, 0.6, 0.46, P.dark, s * 0.28, 0.45, 0);
    B(body, 0.42, 0.24, 0.62, P.black, s * 0.28, 0.15, 0.06);
    B(body, 0.3, 0.2, 0.18, P.metal, s * 0.28, 0.68, 0.2);
  }
  B(body, 1.12, 0.7, 0.66, P.blue, 0, 1.13, 0);
  B(body, 0.78, 0.34, 0.14, P.blueLight, 0, 1.28, 0.35);
  B(body, 0.94, 0.16, 0.7, P.accent, 0, 0.82, 0);
  B(body, 0.8, 0.62, 0.34, P.dark, 0, 1.2, -0.44);
  for (const s of [-1, 1]) {
    B(body, 0.56, 0.48, 0.64, P.blueLight, s * 0.72, 1.44, 0);
    B(body, 0.62, 0.13, 0.7, P.accent, s * 0.72, 1.7, 0);
    B(body, 0.16, 0.2, 0.3, P.metal, s * 0.72, 1.47, 0.36);
  }
  SP(body, 0.34, P.blueDark, 0, 1.88, 0.02, 1, 1.05, 1.08, 10, 8);
  B(body, 0.52, 0.2, 0.18, P.glass, 0, 1.89, 0.29);
  B(body, 0.4, 0.06, 0.06, P.glowWarm, 0, 1.9, 0.385).castShadow = false;
  // shoulder-mounted grenade launcher
  const rifle = G(body);
  rifle.position.set(0.78, 1.2, 0.32);
  C(rifle, 0.17, 0.17, 0.92, 10, P.dark, 0, 0, 0.42, Math.PI / 2);
  C(rifle, 0.21, 0.21, 0.2, 10, P.accent, 0, 0, 0.92, Math.PI / 2);
  C(rifle, 0.11, 0.11, 0.25, 8, P.black, 0, -0.25, 0.3);
  B(rifle, 0.1, 0.08, 0.2, P.glowWarm, 0, 0.17, 0.25).castShadow = false;
  const muzzle = marker(rifle, 0, 0, 1.1);
  // shield plate on left arm
  B(body, 0.2, 0.7, 0.58, P.blueDark, -0.92, 1.14, 0.26, 0, 0, 0.08);
  B(body, 0.06, 0.4, 0.34, P.accent, -1.03, 1.14, 0.26);
  root.scale.setScalar(1.26);
  root.userData = { muzzle, bob: body, rifle, kind: 'marauder' };
  return root;
}

function buildTank() {
  const root = new THREE.Group();
  const body = G(root);
  for (const s of [-1, 1]) {
    B(body, 0.62, 0.66, 2.75, P.black, s * 0.92, 0.48, 0);
    B(body, 0.5, 0.16, 2.4, P.accent, s * 0.92, 0.84, 0);
    for (let i = -1; i <= 1; i++) C(body, 0.38, 0.38, 0.66, 10, P.dark, s * 0.94, 0.42, i * 0.86, 0, 0, Math.PI / 2);
    B(body, 0.2, 0.14, 2.0, P.metal, s * 1.25, 0.83, 0);
  }
  B(body, 1.7, 0.62, 2.5, P.blue, 0, 0.92, 0);
  B(body, 1.46, 0.26, 0.6, P.blueLight, 0, 1.22, 1.1, -0.25, 0, 0);
  B(body, 1.3, 0.18, 0.5, P.metal, 0, 0.93, -1.3);
  B(body, 0.22, 0.14, 0.14, P.glow, -0.6, 0.98, -1.56).castShadow = false;
  B(body, 0.22, 0.14, 0.14, P.glow, 0.6, 0.98, -1.56).castShadow = false;
  // turret
  const turret = G(body);
  turret.position.set(0, 1.38, -0.05);
  C(turret, 0.72, 0.84, 0.36, 10, P.dark, 0, 0.02, 0);
  B(turret, 1.36, 0.5, 1.42, P.blueLight, 0, 0.32, 0);
  B(turret, 1.5, 0.14, 0.5, P.accent, 0, 0.57, -0.3);
  B(turret, 0.5, 0.2, 0.5, P.metal, -0.35, 0.65, -0.1);
  C(turret, 0.15, 0.19, 2.5, 10, P.metal, 0.08, 0.34, 1.55, Math.PI / 2);
  C(turret, 0.23, 0.23, 0.42, 10, P.dark, 0.08, 0.34, 2.82, Math.PI / 2);
  B(turret, 0.26, 0.14, 0.2, P.accent, 0.08, 0.34, 2.52);
  const muzzle = marker(turret, 0.08, 0.34, 2.95);
  root.scale.setScalar(1.22);
  root.userData = { turret, muzzle, bob: body, kind: 'tank' };
  return root;
}

function buildZergling() {
  const root = new THREE.Group();
  const body = G(root);
  // torso + plates
  SP(body, 0.55, P.flesh, 0, 0.82, 0, 0.92, 0.78, 1.35, 8, 6);
  const plate = node(body, geo('oct', 0.52), P.carapace, 0, 1.05, -0.15, 0, 0, 0, 0.95, 0.55, 1.4);
  node(body, geo('cone', 0.22, 0.62, 5), P.bone, 0, 1.27, -0.5, -0.95, 0, 0);
  node(body, geo('cone', 0.16, 0.48, 5), P.bone, 0, 1.28, 0.0, -0.85, 0, 0);
  // head
  const head = G(body);
  head.position.set(0, 0.98, 0.72);
  SP(head, 0.36, P.carapace, 0, 0, 0, 1.05, 0.8, 1.05, 8, 6);
  B(head, 0.34, 0.13, 0.42, P.fleshDark, 0, -0.13, 0.22);
  for (const s of [-1, 1]) {
    SP(head, 0.085, P.zGlow, s * 0.24, 0.12, 0.25, 1, 1, 1, 6, 4).castShadow = false;
    node(head, geo('cone', 0.1, 0.55, 5), P.bone, s * 0.25, 0.28, -0.15, -0.55, 0, s * -0.3);
    node(head, geo('cone', 0.07, 0.34, 5), P.bone, s * 0.15, -0.25, 0.42, 1.1, 0, s * 0.25);
  }
  // legs
  const legs = [];
  for (const [sx, sz, z] of [[-1, 1, 0.42], [1, 1, 0.42], [-1, -1, -0.45], [1, -1, -0.45]]) {
    const leg = G(body);
    leg.position.set(sx * 0.4, 0.72, z);
    node(leg, geo('cyl', 0.115, 0.065, 0.95, 5), P.fleshDark, sx * 0.26, -0.22, 0, 0, 0, sx * -0.75);
    node(leg, geo('cone', 0.08, 0.3, 5), P.bone, sx * 0.62, -0.38, 0.08 * sz, 1.1, 0, sx * -0.3);
    legs.push(leg);
  }
  // scythe arms
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = G(body);
    arm.position.set(s * 0.44, 0.92, 0.45);
    B(arm, 0.18, 0.14, 0.46, P.fleshDark, s * 0.12, 0, 0.12, 0, s * 0.35, 0);
    node(arm, geo('cone', 0.115, 1.15, 5), P.bone, s * 0.25, 0.06, 0.78, Math.PI / 2, 0, 0);
    node(arm, geo('cone', 0.07, 0.5, 5), P.bone, s * 0.33, 0.06, 0.42, Math.PI / 2, 0, s * -0.5);
    arm.rotation.x = -0.15;
    arms.push(arm);
  }
  // tail
  node(body, geo('cone', 0.2, 1.15, 5), P.fleshDark, 0, 0.8, -1.05, -1.35, 0, 0);
  root.scale.setScalar(1.24);
  root.userData = { arms, legs, bob: body, kind: 'zergling' };
  return root;
}

function buildHydralisk() {
  const root = new THREE.Group();
  const body = G(root);
  // serpentine lower body
  SP(body, 0.62, P.fleshDark, 0, 0.5, -0.25, 0.95, 0.72, 1.35, 8, 6);
  SP(body, 0.48, P.flesh, 0, 0.82, 0.15, 0.9, 0.85, 1.1, 8, 6);
  node(body, geo('cone', 0.36, 1.5, 6), P.fleshDark, 0, 0.56, -1.22, -1.5, 0, 0);
  C(body, 0.42, 0.52, 1.05, 7, P.flesh, 0, 1.35, 0.12, -0.12);
  // cobra hood
  const hood = G(body);
  hood.position.set(0, 1.82, -0.14);
  node(hood, geo('cone', 0.95, 1.35, 7), P.fleshDark, 0, 0.2, -0.2, 0, 0, Math.PI, 1, 1, 0.36);
  node(hood, geo('oct', 0.8), P.carapace, 0, 0.65, -0.28, 0, 0, 0, 0.95, 0.35, 0.55);
  for (const a of [-0.7, 0, 0.7]) {
    node(hood, geo('cone', 0.17, 0.95, 5), P.bone, Math.sin(a) * 0.65, 0.55 + Math.cos(a) * 0.2, -0.28, -0.3, 0, -a * 0.9);
  }
  // head
  const head = G(body);
  head.position.set(0, 2.08, 0.28);
  SP(head, 0.33, P.carapace, 0, 0, 0, 0.94, 0.8, 1.45, 8, 6);
  B(head, 0.32, 0.16, 0.5, P.flesh, 0, -0.13, 0.3);
  for (const s of [-1, 1]) {
    SP(head, 0.095, P.zGlowGreen, s * 0.21, 0.08, 0.35, 1, 1, 1, 6, 4).castShadow = false;
    node(head, geo('cone', 0.09, 0.7, 5), P.bone, s * 0.25, 0.3, -0.38, -0.8, 0, s * -0.3);
    node(head, geo('cone', 0.055, 0.35, 5), P.bone, s * 0.14, -0.2, 0.5, 1.3, 0, 0);
  }
  const muzzle = marker(head, 0, -0.05, 0.75);
  // scythe arms
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = G(body);
    arm.position.set(s * 0.46, 1.62, 0.18);
    B(arm, 0.2, 0.2, 0.62, P.flesh, s * 0.1, -0.08, 0.2, 0.35, s * 0.25, 0);
    node(arm, geo('cone', 0.16, 1.35, 5), P.bone, s * 0.22, -0.2, 0.85, Math.PI / 2 + 0.25, 0, s * -0.15);
    node(arm, geo('cone', 0.09, 0.6, 5), P.boneDark, s * 0.3, -0.05, 0.42, Math.PI / 2 + 0.2, 0, s * -0.5);
    arms.push(arm);
  }
  root.scale.setScalar(1.24);
  root.userData = { arms, muzzle, bob: body, hood, kind: 'hydralisk' };
  return root;
}

function buildUltralisk() {
  const root = new THREE.Group();
  const body = G(root);
  SP(body, 1.15, P.fleshDark, 0, 1.35, 0, 1.15, 0.85, 1.55, 10, 7);
  SP(body, 0.95, P.flesh, 0, 1.7, 0.35, 1.1, 0.8, 1.25, 9, 6);
  // massive back carapace
  node(body, geo('oct', 1.25), P.carapace, 0, 2.2, -0.25, 0, 0, 0, 0.95, 0.52, 1.35);
  for (let i = 0; i < 3; i++) {
    node(body, geo('cone', 0.34, 1.15, 5), P.bone, 0, 2.68, -0.95 + i * 0.62, -0.28, 0, 0);
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      SP(body, 0.16, P.zGlow, s * 0.98, 1.8, -0.65 + i * 0.62, 1, 1, 1, 6, 4).castShadow = false;
    }
  }
  // head
  const head = G(body);
  head.position.set(0, 1.55, 1.48);
  SP(head, 0.62, P.carapace, 0, 0, 0.1, 1.05, 0.82, 1.1, 8, 6);
  SP(head, 0.35, P.fleshDark, 0, -0.18, 0.42, 1.15, 0.6, 0.9, 8, 6);
  for (const s of [-1, 1]) {
    SP(head, 0.1, P.zGlow, s * 0.3, 0.13, 0.52, 1, 1, 1, 6, 4).castShadow = false;
    node(head, geo('cone', 0.17, 1.0, 5), P.bone, s * 0.42, 0.36, -0.1, -0.55, 0, s * -0.75);
    node(head, geo('cone', 0.1, 0.5, 5), P.bone, s * 0.2, -0.3, 0.62, 1.25, 0, s * 0.25);
  }
  // legs
  const legs = [];
  for (const [sx, z] of [[-1, 0.75], [1, 0.75], [-1, -0.8], [1, -0.8]]) {
    const leg = G(body);
    leg.position.set(sx * 0.82, 1.25, z);
    node(leg, geo('cyl', 0.34, 0.22, 1.2, 6), P.flesh, sx * 0.25, -0.35, 0, 0, 0, sx * -0.35);
    node(leg, geo('cyl', 0.2, 0.28, 0.42, 6), P.carapace, sx * 0.45, -0.95, 0.05);
    node(leg, geo('cone', 0.17, 0.5, 5), P.bone, sx * 0.52, -1.05, 0.35, 1.15, 0, 0);
    legs.push(leg);
  }
  // colossal kaiser blades
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = G(body);
    arm.position.set(s * 1.12, 1.95, 0.85);
    B(arm, 0.5, 0.42, 0.7, P.fleshDark, s * 0.15, 0, 0.1, 0, s * 0.2, 0);
    node(arm, geo('cone', 0.36, 2.4, 5), P.bone, s * 0.45, 0.78, 0.02, 0.5, 0, s * -0.55);
    node(arm, geo('cone', 0.26, 1.8, 5), P.boneDark, s * 0.72, 0.28, 0.55, 1.1, 0, s * -0.55);
    arm.rotation.x = -0.12;
    arms.push(arm);
  }
  root.scale.setScalar(1.36);
  root.userData = { arms, legs, bob: body, kind: 'ultralisk' };
  return root;
}

// ------------------------------------------------------------------ player structures

function buildCommandCenter() {
  const root = new THREE.Group();
  // landing pad and struts
  C(root, 3.25, 3.45, 0.42, 8, P.dark, 0, 0.21, 0, 0, Math.PI / 8);
  C(root, 2.95, 3.1, 0.22, 8, P.metal, 0, 0.5, 0, 0, Math.PI / 8);
  for (const [x, z] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) {
    B(root, 0.5, 0.75, 0.5, P.dark, x, 0.45, z);
    B(root, 0.62, 0.18, 0.62, P.accent, x, 0.86, z);
  }
  // primary hull tiers
  C(root, 2.55, 2.9, 1.45, 8, P.blue, 0, 1.35, 0, 0, Math.PI / 8);
  C(root, 2.6, 2.6, 0.24, 8, P.metal, 0, 2.16, 0, 0, Math.PI / 8);
  C(root, 1.95, 2.35, 0.78, 8, P.blueDark, 0, 2.65, 0, 0, Math.PI / 8);
  C(root, 1.55, 1.9, 0.24, 8, P.metal, 0, 3.13, 0, 0, Math.PI / 8);
  SP(root, 1.28, P.blue, 0, 3.24, 0, 1, 0.62, 1, 12, 8);
  C(root, 0.72, 0.72, 0.16, 12, P.metal, 0, 3.86, 0, 0, 0, 0).scale.set(1, 1, 1);
  // solar panels on dome sides
  for (const s of [-1, 1]) {
    B(root, 1.5, 0.1, 1.1, P.dark, s * 1.95, 2.55, -0.7, -0.5, 0, s * 0.55);
    B(root, 1.3, 0.06, 0.9, P.glass, s * 1.95, 2.62, -0.7, -0.5, 0, s * 0.55);
  }
  // front hangar and glowing doorway
  B(root, 2.2, 1.45, 0.85, P.dark, 0, 1.02, 2.78);
  B(root, 1.6, 0.95, 0.14, P.black, 0, 0.95, 3.21);
  B(root, 1.36, 0.08, 0.08, P.glow, 0, 1.36, 3.29).castShadow = false;
  B(root, 0.14, 0.72, 0.08, P.glow, -0.66, 0.94, 3.29).castShadow = false;
  B(root, 0.14, 0.72, 0.08, P.glow, 0.66, 0.94, 3.29).castShadow = false;
  B(root, 2.5, 0.22, 0.95, P.accent, 0, 1.82, 2.75);
  // glowing rim accents
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    if (Math.abs(a - Math.PI / 2) < 0.5) continue;
    const px = Math.cos(a) * 2.58, pz = Math.sin(a) * 2.58;
    B(root, 0.16, 0.14, 0.58, P.glow, px, 1.42, pz, 0, -a + Math.PI / 2, 0).castShadow = false;
  }
  // command tower / bridge at rear
  B(root, 1.15, 1.25, 1.05, P.blueDark, -1.65, 2.72, -1.55);
  B(root, 1.3, 0.18, 1.2, P.metal, -1.65, 3.39, -1.55);
  B(root, 0.86, 0.22, 0.08, P.glass, -1.65, 2.92, -1.0);
  B(root, 0.64, 0.07, 0.06, P.glow, -1.65, 2.92, -0.95).castShadow = false;
  // radar mast and rotating dish
  C(root, 0.13, 0.18, 1.15, 8, P.metal, 1.5, 3.95, -1.2);
  const radar = G(root);
  radar.position.set(1.5, 4.52, -1.2);
  node(radar, geo('sph', 0.95, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2), P.metal, 0, 0.15, 0, -0.75, 0, 0, 1, 0.48, 1);
  node(radar, geo('cyl', 0.07, 0.07, 0.6, 6), P.accent, 0, 0.05, 0, 0.65);
  SP(radar, 0.1, P.glow, 0, 0.43, 0.24, 1, 1, 1, 6, 4).castShadow = false;
  // antenna
  C(root, 0.05, 0.07, 1.25, 6, P.metal, 2.15, 3.35, 0.55);
  const beacon = SP(root, 0.12, P.glowWarm, 2.15, 4.03, 0.55, 1, 1, 1, 8, 6);
  beacon.castShadow = false;
  root.userData = { radar, beacon, kind: 'commandcenter' };
  return root;
}

function buildSupplyDepot() {
  const root = new THREE.Group();
  B(root, 3.15, 0.3, 2.95, P.dark, 0, 0.15, 0);
  for (const [x, z] of [[-1.35, -1.25], [1.35, -1.25], [-1.35, 1.25], [1.35, 1.25]]) B(root, 0.45, 0.55, 0.45, P.metal, x, 0.42, z);
  B(root, 2.85, 1.05, 2.65, P.blue, 0, 0.98, 0);
  B(root, 3.0, 0.15, 2.8, P.accent, 0, 1.47, 0);
  B(root, 2.6, 0.42, 2.4, P.blueDark, 0, 1.72, 0);
  for (let i = -1; i <= 1; i++) C(root, 0.34, 0.34, 2.45, 10, P.metal, i * 0.82, 2.02, 0, 0, 0, Math.PI / 2);
  B(root, 1.15, 0.75, 0.14, P.glass, 0, 1.04, 1.35);
  B(root, 0.86, 0.07, 0.08, P.glow, 0, 1.32, 1.44).castShadow = false;
  B(root, 0.34, 0.6, 0.34, P.accentDark, -1.22, 1.95, -0.95);
  B(root, 0.3, 0.45, 0.3, P.accent, 1.2, 1.86, -0.92);
  for (const s of [-1, 1]) B(root, 0.08, 0.5, 0.08, P.metal, s * 1.25, 1.72, 1.26);
  root.userData = { kind: 'supplydepot' };
  return root;
}

function buildBarracks() {
  const root = new THREE.Group();
  B(root, 5.0, 0.36, 4.0, P.dark, 0, 0.18, 0);
  B(root, 4.1, 0.3, 3.3, P.metal, -0.35, 0.46, 0);
  B(root, 4.25, 1.45, 3.35, P.blue, -0.35, 1.25, 0);
  B(root, 3.7, 0.34, 2.9, P.blueDark, -0.25, 2.12, -0.05);
  B(root, 4.4, 0.2, 3.55, P.accent, -0.35, 1.9, 0);
  // roof units
  B(root, 1.15, 0.42, 1.25, P.metal, -1.35, 2.42, -0.25);
  C(root, 0.26, 0.26, 0.26, 8, P.dark, -1.6, 2.72, -0.2);
  B(root, 1.45, 0.24, 0.9, P.dark, 0.75, 2.36, -0.6);
  B(root, 1.05, 0.06, 0.6, P.glass, 0.75, 2.5, -0.6);
  // reinforced front frames
  for (const s of [-1, 1]) {
    B(root, 0.34, 1.7, 0.28, P.metal, s * 1.0 - 0.35, 1.2, 1.72);
    B(root, 0.44, 0.3, 0.36, P.accent, s * 1.0 - 0.35, 2.06, 1.72);
  }
  // gate + door light
  B(root, 1.45, 1.22, 0.16, P.black, -0.35, 0.95, 1.7);
  for (let i = -2; i <= 2; i++) B(root, 1.3, 0.06, 0.06, P.dark, -0.35, 1.2 + i * 0.2, 1.79);
  B(root, 0.26, 0.08, 0.08, P.glow, -0.35, 1.58, 1.82).castShadow = false;
  B(root, 1.6, 0.16, 0.5, P.dark, -0.35, 2.02, 1.7);
  // right command wing
  B(root, 1.2, 1.85, 2.2, P.blueDark, 1.92, 1.12, 0.25);
  B(root, 1.32, 0.2, 2.36, P.metal, 1.92, 2.12, 0.25);
  B(root, 0.08, 0.55, 0.9, P.glass, 2.54, 1.45, 0.25);
  B(root, 0.08, 0.08, 0.62, P.glow, 2.59, 1.58, 0.25).castShadow = false;
  // antenna + flag
  C(root, 0.05, 0.06, 1.25, 6, P.metal, 1.55, 2.85, -0.8);
  SP(root, 0.09, P.glowRed, 1.55, 3.5, -0.8, 1, 1, 1, 6, 4).castShadow = false;
  C(root, 0.05, 0.05, 1.6, 6, P.metal, -2.05, 2.85, 1.45);
  B(root, 0.08, 0.5, 0.78, P.accent, -2.0, 3.4, 1.84);
  B(root, 0.1, 0.16, 0.34, P.blueDark, -1.96, 3.4, 1.84);
  root.userData = { kind: 'barracks' };
  return root;
}

function buildFactory() {
  const root = new THREE.Group();
  B(root, 5.0, 0.36, 4.0, P.dark, 0, 0.18, 0);
  B(root, 4.3, 1.8, 3.4, P.blueDark, 0, 1.24, 0);
  B(root, 4.38, 0.3, 3.48, P.blue, 0, 1.55, 0);
  B(root, 3.8, 0.36, 3.0, P.metal, 0, 2.3, 0);
  // saw-tooth roof block
  for (let i = -1; i <= 1; i++) {
    B(root, 0.95, 0.38, 2.5, P.blue, i * 1.15, 2.66, -0.1, 0, 0, -0.22);
    B(root, 0.5, 0.2, 2.1, P.glass, i * 1.15, 2.86, -0.15, 0, 0, -0.22);
  }
  // smokestacks
  for (const s of [-1, 1]) {
    C(root, 0.3, 0.38, 1.65, 10, P.dark, s * 1.65, 3.25, -1.15);
    C(root, 0.35, 0.35, 0.22, 10, P.accent, s * 1.65, 4.02, -1.15);
    C(root, 0.27, 0.3, 0.3, 10, P.black, s * 1.65, 4.16, -1.15);
  }
  // front assembly door
  B(root, 2.35, 1.52, 0.2, P.black, -0.25, 1.12, 1.72);
  B(root, 2.55, 0.24, 0.3, P.accent, -0.25, 1.96, 1.75);
  for (let i = -2; i <= 2; i++) B(root, 0.5, 0.08, 0.08, P.glowWarm, -0.25 + i * 0.48, 1.86, 1.86).castShadow = false;
  B(root, 0.26, 1.4, 0.26, P.metal, -1.36, 1.12, 1.8);
  B(root, 0.26, 1.4, 0.26, P.metal, 0.86, 1.12, 1.8);
  // hazard stripes
  for (let i = 0; i < 5; i++) {
    B(root, 0.42, 0.22, 0.08, i % 2 ? P.dark : P.accent, 1.35 + (i % 2) * 0.02, 0.48, 1.75, 0, 0, 0.5);
  }
  // crane arm
  const crane = G(root);
  crane.position.set(1.9, 2.5, 1.35);
  C(crane, 0.13, 0.17, 1.0, 8, P.metal, 0, 0.5, 0);
  B(crane, 1.3, 0.2, 0.22, P.accent, 0.4, 1.0, 0);
  C(crane, 0.045, 0.045, 0.8, 6, P.dark, 1.02, 0.62, 0);
  B(crane, 0.38, 0.3, 0.38, P.dark, 1.02, 0.22, 0);
  crane.rotation.y = -0.35;
  root.userData = { kind: 'factory', crane };
  return root;
}

function buildRefinery() {
  const root = new THREE.Group();
  C(root, 1.52, 1.62, 0.3, 8, P.dark, 0, 0.15, 0, 0, Math.PI / 8);
  // horizontal storage tanks
  for (const [x, z] of [[-0.85, -0.55], [0.85, -0.55]]) {
    C(root, 0.5, 0.5, 1.65, 10, P.blue, x, 0.82, z, Math.PI / 2);
    C(root, 0.53, 0.53, 0.18, 10, P.accent, x, 0.82, z + 0.45);
    C(root, 0.53, 0.53, 0.18, 10, P.accent, x, 0.82, z - 0.45);
    SP(root, 0.5, P.metal, x, 0.82, z + 0.82, 1, 1, 0.35, 10, 6);
    SP(root, 0.5, P.metal, x, 0.82, z - 0.82, 1, 1, 0.35, 10, 6);
    B(root, 0.22, 0.34, 0.8, P.dark, x, 0.42, z);
  }
  // derrick tower
  const tower = G(root);
  tower.position.set(0, 0.3, 0.1);
  for (const [x, z] of [[-0.62, -0.62], [0.62, -0.62], [-0.62, 0.62], [0.62, 0.62]]) {
    C(tower, 0.08, 0.11, 2.65, 6, P.metal, x * 0.75, 1.32, z * 0.75, -z * 0.1, 0, x * 0.1);
  }
  for (const h of [0.75, 1.45, 2.1]) {
    const w = 1.75 - h * 0.3;
    B(tower, w, 0.1, 0.1, P.accent, 0, h, -w / 2);
    B(tower, w, 0.1, 0.1, P.accent, 0, h, w / 2);
    B(tower, 0.1, 0.1, w, P.accent, -w / 2, h, 0);
    B(tower, 0.1, 0.1, w, P.accent, w / 2, h, 0);
  }
  B(tower, 1.15, 0.18, 1.15, P.dark, 0, 2.7, 0);
  C(tower, 0.18, 0.24, 1.55, 8, P.blue, 0, 1.25, 0);
  C(tower, 0.1, 0.12, 0.9, 8, P.metal, 0, 3.2, 0);
  SP(tower, 0.16, P.glow, 0, 3.68, 0, 1, 1, 1, 8, 6).castShadow = false;
  // pipes
  C(root, 0.11, 0.11, 1.4, 6, P.metal, -0.35, 1.6, 0.65, 0, 0, Math.PI / 2);
  C(root, 0.11, 0.11, 1.25, 6, P.metal, 0.35, 1.3, -1.0, 0, 0, Math.PI / 2);
  // flare stack
  C(root, 0.12, 0.16, 2.1, 8, P.dark, 1.25, 1.25, 1.0);
  C(root, 0.16, 0.12, 0.22, 8, P.metal, 1.25, 2.4, 1.0);
  const flare = CO(root, 0.2, 0.62, 7, P.glowWarm, 1.25, 2.86, 1.0);
  flare.castShadow = false;
  root.userData = { kind: 'refinery', flare, tower };
  return root;
}

function buildTurret() {
  const root = new THREE.Group();
  C(root, 1.18, 1.32, 0.34, 8, P.dark, 0, 0.17, 0);
  C(root, 0.92, 1.05, 0.22, 8, P.metal, 0, 0.45, 0, 0, Math.PI / 8);
  B(root, 0.45, 1.15, 0.45, P.blueDark, 0, 1.1, 0);
  C(root, 0.52, 0.62, 0.24, 10, P.metal, 0, 1.72, 0);
  for (const [x, z] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) {
    B(root, 0.22, 0.7, 0.22, P.dark, x, 0.6, z, 0, 0, 0);
    SP(root, 0.16, P.accent, x, 1.0, z, 1, 1, 1, 8, 5);
  }
  const turret = G(root);
  turret.position.set(0, 2.02, 0);
  B(turret, 1.12, 0.52, 0.95, P.blue, 0, 0.2, 0);
  B(turret, 0.7, 0.18, 0.7, P.blueLight, 0, 0.52, -0.1);
  for (const s of [-1, 1]) {
    B(turret, 0.42, 0.46, 1.25, P.dark, s * 0.46, 0.26, 0.2);
    B(turret, 0.46, 0.12, 0.3, P.accent, s * 0.46, 0.32, 0.8);
    for (const ox of [-0.1, 0.1]) {
      C(turret, 0.095, 0.1, 0.85, 8, P.metal, s * 0.46 + ox, 0.42, 0.38, Math.PI / 2);
      CO(turret, 0.11, 0.36, 8, P.red, s * 0.46 + ox, 0.42, 0.98, Math.PI / 2);
      CO(turret, 0.115, 0.22, 8, P.glowRed, s * 0.46 + ox, 0.42, 1.14, Math.PI / 2).castShadow = false;
    }
  }
  const muzzle = marker(turret, 0, 0.4, 1.25);
  root.userData = { turret, muzzle, kind: 'turret' };
  return root;
}

// ------------------------------------------------------------------ swarm structures

function addCreepRoots(root, count, radiusMin, radiusMax, material = P.fleshDark) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (i % 2) * 0.3;
    const r = radiusMin + (i % 3) * ((radiusMax - radiusMin) / 2);
    const len = 1.1 + (i % 3) * 0.45;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const p = G(root);
    p.position.set(x, 0.24, z);
    p.rotation.y = Math.atan2(x, z);
    node(p, geo('cone', 0.28, len, 6), i % 2 ? P.fleshDark : P.carapace, 0, 0, len * 0.35, Math.PI / 2 - 0.1, 0, 0, 1, 1, 0.55);
  }
}

function buildHive() {
  const root = new THREE.Group();
  SP(root, 3.25, P.fleshDark, 0, 0.55, 0, 1.05, 0.42, 1.05, 12, 7);
  SP(root, 2.75, P.flesh, 0, 1.1, -0.2, 1, 0.72, 1, 11, 7);
  SP(root, 2.05, P.fleshDark, 0, 2.05, -0.25, 1, 0.85, 1, 10, 7);
  SP(root, 1.45, P.flesh, 0, 3.0, -0.3, 1.05, 0.88, 1.05, 9, 6);
  // rib-like bone spines
  for (let i = 0; i < 10; i++) {
    if (i === 2 || i === 3) continue; // leave front for the maw
    const a = (i / 10) * Math.PI * 2;
    const r = 2.55;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const p = G(root);
    p.position.set(x, 1.25 + (i % 3) * 0.28, z);
    p.rotation.y = Math.atan2(x, z);
    node(p, geo('cone', 0.38, 2.25, 5), i % 2 ? P.bone : P.boneDark, 0, 0.65, 0.35, 0.85, 0, 0);
    p.rotation.x = 0;
  }
  // crown horns
  for (const [x, z, tilt] of [[-0.75, -0.2, -0.45], [0.82, -0.3, 0.45], [0, -0.9, 0]]) {
    const p = G(root);
    p.position.set(x, 3.35, z);
    p.rotation.z = tilt;
    node(p, geo('cone', 0.34, 2.15, 6), P.bone, 0, 0.9, 0, 0, 0, 0);
    node(p, geo('cone', 0.24, 1.3, 5), P.boneDark, 0.35, 0.25, 0.1, 0, 0, 0.55 * Math.sign(tilt || 1));
  }
  // fleshy maw facing south (+Z)
  const maw = G(root);
  maw.position.set(0, 2.15, 2.05);
  const ring = node(maw, geo('tor', 0.86, 0.26, 8, 14), P.fleshDark, 0, 0, 0.25, 0.15, 0, 0);
  const glowDisc = C(maw, 0.74, 0.74, 0.12, 12, P.zGlow, 0, 0, 0.12, Math.PI / 2);
  glowDisc.castShadow = false;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    node(maw, geo('cone', 0.14, 0.62, 5), P.bone, Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0.32, 0.2, 0, a + Math.PI / 2);
  }
  // side vents
  const vents = G(root);
  for (const [x, y, z] of [[-2.1, 1.85, 0.7], [2.05, 1.9, 0.75], [-1.85, 2.95, 0.25], [1.8, 3.0, 0.3]]) {
    const s = SP(vents, 0.26, P.zGlow, x, y, z, 1, 1.25, 0.7, 8, 5);
    s.castShadow = false;
    SP(vents, 0.38, P.fleshDark, x, y - 0.05, z - 0.06, 1, 1.25, 0.45, 8, 5);
  }
  // tentacles around base
  const tentacles = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.3;
    const t = G(root);
    t.position.set(Math.cos(a) * 2.15, 0.7, Math.sin(a) * 2.15);
    t.rotation.y = -a + Math.PI / 2;
    node(t, geo('cone', 0.3, 1.65, 6), i % 2 ? P.flesh : P.fleshDark, 0, -0.1, 0.6, 1.0, 0, 0);
    tentacles.push(t);
  }
  root.userData = { maw: ring, glowDisc, tentacles, vents, kind: 'hive' };
  return root;
}

function buildSpawningPool() {
  const root = new THREE.Group();
  addCreepRoots(root, 6, 2.3, 2.7);
  C(root, 2.35, 2.55, 0.34, 12, P.fleshDark, 0, 0.17, 0);
  const rim = node(root, geo('tor', 1.95, 0.32, 8, 18), P.flesh, 0, 0.48, 0, Math.PI / 2, 0, 0);
  rim.castShadow = true;
  const liquid = C(root, 1.78, 1.78, 0.1, 18, P.zPool, 0, 0.42, 0);
  liquid.castShadow = false;
  // bubbling sacs
  const bubbles = [];
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4, r = 0.45 + (i % 3) * 0.42;
    const s = SP(root, 0.2 + (i % 3) * 0.1, i % 2 ? P.zGlow : P.zPool, Math.cos(a) * r, 0.56, Math.sin(a) * r, 1, 0.9, 1, 8, 5);
    s.castShadow = false;
    bubbles.push(s);
  }
  // rim spikes
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.2;
    const p = G(root);
    p.position.set(Math.cos(a) * 2.0, 0.62, Math.sin(a) * 2.0);
    p.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
    node(p, geo('cone', 0.25, 1.5 + (i % 2) * 0.5, 5), i % 2 ? P.bone : P.boneDark, 0, 0.45, 0.15, 0.42, 0, 0);
  }
  // central hatching sac
  SP(root, 0.55, P.flesh, 0, 0.92, 0, 1, 1.15, 1, 8, 6);
  SP(root, 0.3, P.zGlowGreen, 0, 1.36, 0.1, 1, 0.85, 1, 7, 5).castShadow = false;
  root.userData = { bubbles, liquid, kind: 'spawningpool' };
  return root;
}

function buildHydraliskDen() {
  const root = new THREE.Group();
  addCreepRoots(root, 6, 2.2, 2.6);
  SP(root, 2.3, P.fleshDark, 0, 0.45, 0, 1, 0.52, 1, 11, 6);
  SP(root, 1.7, P.flesh, 0, 0.95, -0.15, 1, 0.75, 1, 10, 6);
  C(root, 0.55, 1.15, 2.3, 7, P.fleshDark, 0, 2.0, -0.15);
  SP(root, 0.7, P.carapace, 0, 1.55, 0.15, 1.15, 0.8, 1.1, 8, 6);
  // spired hood
  for (const [x, z, tilt, h] of [[-0.55, -0.15, -0.42, 2.3], [0.55, -0.15, 0.42, 2.3], [0, -0.5, 0, 2.6]]) {
    const p = G(root);
    p.position.set(x, 2.35, z);
    p.rotation.z = tilt;
    node(p, geo('cone', 0.3, h, 5), P.carapace, 0, 0.8, 0);
    node(p, geo('cone', 0.13, 0.8, 5), P.bone, 0, 1.9, 0.12);
  }
  // side bone horns sweeping forward
  for (const s of [-1, 1]) {
    const p = G(root);
    p.position.set(s * 1.55, 1.05, 0.1);
    p.rotation.y = s * 0.5;
    node(p, geo('cone', 0.34, 1.9, 5), P.bone, 0, 0.55, 0.35, 0.75, 0, s * -0.35);
    node(p, geo('cone', 0.25, 1.3, 5), P.boneDark, 0, 0.15, -0.35, -0.3, 0, s * -0.55);
  }
  // den entrance maw with glowing slit
  const maw = G(root);
  maw.position.set(0, 1.15, 1.5);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    node(maw, geo('cone', 0.16, 0.85, 5), P.bone, Math.cos(a) * 0.55, Math.sin(a) * 0.45, 0.25, 0, 0, 0).rotation.z = a;
  }
  SP(maw, 0.34, P.zGlowGreen, 0, 0, 0.12, 1, 1, 0.5, 7, 5).castShadow = false;
  // egg sacs
  for (const [x, z] of [[-1.15, 0.95], [1.1, 0.9], [-0.75, -1.05], [0.85, -0.95]]) {
    SP(root, 0.46, P.flesh, x, 0.7, z, 1, 1.15, 1, 8, 6);
    SP(root, 0.25, P.zGlowGreen, x, 1.03, z + 0.12, 1, 0.8, 1, 6, 4).castShadow = false;
  }
  root.userData = { kind: 'hydraden', maw };
  return root;
}

function buildSporeColony() {
  const root = new THREE.Group();
  SP(root, 1.05, P.fleshDark, 0, 0.35, 0, 1, 0.52, 1, 9, 5);
  addCreepRoots(root, 4, 0.8, 1.0);
  const stalk = G(root);
  stalk.position.set(0, 0.4, 0);
  node(stalk, geo('cyl', 0.26, 0.42, 1.75, 7), P.flesh, 0, 0.85, 0, 0.06, 0, 0.05);
  const head = G(root);
  head.position.set(0, 2.75, 0);
  SP(head, 0.86, P.flesh, 0, 0, 0, 1, 1.05, 1, 10, 7);
  SP(head, 0.64, P.carapace, 0, 0.15, 0, 1.08, 0.72, 1.08, 9, 5);
  // spikes
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const p = G(head);
    p.position.set(Math.cos(a) * 0.68, Math.sin(i * 1.7) * 0.2, Math.sin(a) * 0.68);
    p.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
    p.rotation.x = -0.3;
    node(p, geo('cone', 0.17, 0.95, 5), i % 1 ? P.bone : P.boneDark, 0, 0.15, 0.35, 0.85, 0, 0);
  }
  // glowing sacs
  for (const [x, y, z] of [[0.32, 0.25, 0.72], [-0.4, 0.2, 0.66], [0.0, -0.35, 0.78]]) {
    const s = SP(head, 0.2, P.zGlowGreen, x, y, z, 1, 1, 0.7, 7, 5);
    s.castShadow = false;
  }
  const muzzle = marker(head, 0, -0.1, 1.0);
  root.userData = { head, muzzle, kind: 'sporecolony' };
  return root;
}

// ------------------------------------------------------------------ public factory
const BUILDERS = {
  scv: buildSCV, marine: buildMarine, marauder: buildMarauder, tank: buildTank,
  zergling: buildZergling, hydralisk: buildHydralisk, ultralisk: buildUltralisk,
  commandcenter: buildCommandCenter, supplydepot: buildSupplyDepot, barracks: buildBarracks,
  factory: buildFactory, refinery: buildRefinery, turret: buildTurret,
  hive: buildHive, spawningpool: buildSpawningPool, hydraden: buildHydraliskDen, sporecolony: buildSporeColony,
};

export function createModel(id) {
  const fn = BUILDERS[id];
  if (!fn) throw new Error('Unknown model: ' + id);
  return fn();
}

export function createGhostModel(id, color) {
  const model = createModel(id);
  const ghostMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5, depthWrite: false });
  model.traverse((o) => {
    if (o.isMesh) { o.material = ghostMat; o.castShadow = false; }
  });
  return { model, material: ghostMat };
}

export const MATERIALS = P;

// ------------------------------------------------------------------ resource node models
export function createMineralNode(rich = true) {
  const root = new THREE.Group();
  const s = rich ? 1.12 : 0.94;
  SP(root, 1.05, P.carapace, 0, 0.24, 0, 1.2, 0.42, 1.05, 8, 5);
  SP(root, 0.72, mat(0x4b3e5e, { r: 0.8, m: 0.1, flat: true }), 0.32, 0.34, -0.15, 1.1, 0.5, 1.0, 7, 4);
  const crystalMat = mat(rich ? 0x45ccff : 0x68c8dd, { r: 0.16, m: 0.32, e: rich ? 0x178fd8 : 0x2d8ea8, ei: 1.25, flat: true });
  const crystalMatLight = mat(rich ? 0x9aeaff : 0x9bdfea, { r: 0.1, m: 0.25, e: rich ? 0x35b8ff : 0x3aa6c2, ei: 1.65, flat: true });
  const crystalMatDark = mat(rich ? 0x2372c9 : 0x3b7d9b, { r: 0.22, m: 0.4, e: rich ? 0x0d4e9e : 0x1d5169, ei: 0.9, flat: true });
  const spec = [
    [0.0, 0.0, 2.75, 0.52, 0.05, 0.02, crystalMat],
    [-0.62, 0.18, 2.05, 0.4, -0.3, 0.1, crystalMatLight],
    [0.58, 0.12, 2.25, 0.43, 0.28, 0.14, crystalMat],
    [-0.32, -0.55, 1.75, 0.36, -0.5, -0.22, crystalMatDark],
    [0.38, -0.52, 1.55, 0.34, -0.45, 0.24, crystalMatLight],
    [0.95, -0.22, 1.35, 0.3, -0.15, 0.55, crystalMatDark],
    [-0.95, -0.15, 1.25, 0.28, -0.1, -0.58, crystalMat],
    [0.12, 0.62, 1.45, 0.3, 0.48, 0.2, crystalMatLight],
  ];
  const crystals = [];
  for (const [x, z, h, r, rx, rz, m] of spec) {
    const g = G(root);
    g.position.set(x * s, 0.38, z * s);
    g.rotation.set(rx, 0, rz);
    const mesh = node(g, geo('cone', r * s, h * s, 5), m, 0, h * s * 0.45, 0, 0, 0, 0);
    mesh.castShadow = true;
    // bright cap facet
    const tip = node(g, geo('cone', r * s * 0.5, h * s * 0.34, 5), crystalMatLight, 0, h * s * 0.82, 0, 0, 0.4, 0);
    tip.castShadow = false;
    crystals.push(g);
  }
  // small shards on the ground
  for (const [x, z, h] of [[1.1, 0.55, 0.6], [-1.05, 0.6, 0.5], [0.2, -1.05, 0.55]]) {
    node(root, geo('cone', 0.18 * s, h * s, 5), crystalMatLight, x * s, 0.5, z * s, 0.2, 0, x * 0.1).castShadow = false;
  }
  root.userData = { crystals, kind: 'mineral' };
  return root;
}

export function createGeyserNode() {
  const root = new THREE.Group();
  const rock = mat(0x4b4250, { r: 0.9, m: 0.08, flat: true });
  const rockDark = mat(0x2c2735, { r: 0.9, m: 0.08, flat: true });
  // crater rim made from chunky rocks
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const r = 1.25 + (i % 2) * 0.15;
    const m = node(root, geo('dode', 0.48 + (i % 3) * 0.1, 0), i % 2 ? rock : rockDark, Math.cos(a) * r, 0.38, Math.sin(a) * r, i * 0.7, i * 1.3, 0, 1, 1.35, 1);
    m.castShadow = true;
  }
  C(root, 1.22, 1.36, 0.52, 10, rockDark, 0, 0.26, 0);
  const hole = C(root, 1.02, 1.02, 0.08, 12, mat(0x0c2a1d, { r: 0.4, m: 0.1, e: 0x0f8a4a, ei: 0.9 }), 0, 0.55, 0);
  hole.castShadow = false;
  // vent stalagmites tilted inward
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.4;
    const g = G(root);
    g.position.set(Math.cos(a) * 0.88, 0.5, Math.sin(a) * 0.88);
    g.rotation.z = Math.cos(a) * 0.28; g.rotation.x = -Math.sin(a) * 0.28;
    node(g, geo('cone', 0.2, 1.0, 5), i % 2 ? rock : rockDark, 0, 0.4, 0);
  }
  // glowing vent gas (animated)
  const gasMat = new THREE.MeshStandardMaterial({ color: 0x5dff9b, emissive: 0x25e07b, emissiveIntensity: 1.9, transparent: true, opacity: 0.42, roughness: 0.4, metalness: 0, depthWrite: false, flatShading: true });
  const gasMat2 = new THREE.MeshStandardMaterial({ color: 0xa5ffc8, emissive: 0x5dff9b, emissiveIntensity: 2.2, transparent: true, opacity: 0.5, roughness: 0.4, metalness: 0, depthWrite: false, flatShading: true });
  const vents = [];
  const v1 = SP(root, 0.55, gasMat, 0, 1.0, 0, 0.85, 1.5, 0.85, 7, 5); v1.castShadow = false; vents.push(v1);
  const v2 = SP(root, 0.38, gasMat2, 0.25, 1.55, -0.15, 0.8, 1.25, 0.8, 6, 4); v2.castShadow = false; vents.push(v2);
  const v3 = SP(root, 0.26, gasMat, -0.24, 1.95, 0.1, 0.8, 1.2, 0.8, 6, 4); v3.castShadow = false; vents.push(v3);
  const v4 = SP(root, 0.18, gasMat2, 0.08, 2.3, -0.05, 0.8, 1.1, 0.8, 6, 4); v4.castShadow = false; vents.push(v4);
  // green light spill pool
  const glowDisc = C(root, 0.86, 0.86, 0.04, 12, mat(0x63ffa4, { r: 0.3, m: 0, e: 0x35ff8a, ei: 1.8, opacity: 0.5 }), 0, 0.6, 0);
  glowDisc.castShadow = false;
  root.userData = { vents, glowDisc, kind: 'geyser' };
  return root;
}
