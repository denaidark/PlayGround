// Low-poly model factory. Everything is built from primitives so the game has
// no external 3D asset dependencies. Models face +Z; feet / foundations sit at y=0.
import * as THREE from 'three';

const matCache = new Map();
export function M(color, opts = {}) {
  const key = color + '|' + JSON.stringify(opts);
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({
      color, flatShading: true, roughness: 0.86, metalness: 0.02, ...opts,
    }));
  }
  return matCache.get(key);
}
export function basic(color, opts = {}) {
  const key = 'basic|' + color + '|' + JSON.stringify(opts);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshBasicMaterial({ color, ...opts }));
  return matCache.get(key);
}
export function glowMat(color, intensity = 2.2) {
  return M(color, { emissive: color, emissiveIntensity: intensity, roughness: 1 });
}

export const PAL = {
  wood: 0x7a4e2c, woodDark: 0x4a2f1e, woodLight: 0xa56b3f, woodPale: 0xc89662,
  thatch: 0xd9ab55, thatchDark: 0xb2823a, straw: 0xe8c672,
  stone: 0x92918c, stoneDark: 0x5f6168, stoneLight: 0xb9b3a4,
  mud: 0xc5925c, mudDark: 0x9a6e44, leather: 0x5b3a26,
  bone: 0xf1e2c2, gold: 0xffcf6a, skin: 0xc98a5c, skinDark: 0x9a6541, hair: 0x2c2019,
  ember: 0xff7a2e, flameY: 0xffd65a, white: 0xfff5e2, dark: 0x241a15,
  leafA: 0x4d8f3c, leafB: 0x66a94a, leafC: 0x3b7738, leafD: 0x82b956,
  crop: 0xe5bd57, soil: 0x6e4a30, water: 0x2f9fa4, rune: 0x7ce8dd,
};

export function addMesh(parent, geometry, material, x = 0, y = 0, z = 0, o = {}) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  if (o.rx || o.ry || o.rz) m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
  const s = o.s ?? 1;
  if (o.sx !== undefined || o.sy !== undefined || o.sz !== undefined) m.scale.set(o.sx ?? s, o.sy ?? s, o.sz ?? s);
  else if (s !== 1) m.scale.setScalar(s);
  m.castShadow = o.cast !== false;
  m.receiveShadow = o.receive !== false;
  if (o.dynamic) m.userData.dynamic = true;
  parent.add(m);
  return m;
}
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, seg = 8, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
export const cone = (r, h, seg = 8) => new THREE.ConeGeometry(r, h, seg);
export const ico = (r, detail = 0) => new THREE.IcosahedronGeometry(r, detail);
export const dodeca = (r) => new THREE.DodecahedronGeometry(r, 0);
export const octa = (r) => new THREE.OctahedronGeometry(r, 0);
export const sph = (r, ws = 8, hs = 6) => new THREE.SphereGeometry(r, ws, hs);
export const torus = (r, t, rs = 6, ts = 16, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, rs, ts, arc);

// Soft radial textures, shared by glows and smoke sprites.
let _glowTex, _smokeTex;
export function glowTexture() {
  if (_glowTex) return _glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,240,200,.75)');
  grad.addColorStop(0.55, 'rgba(255,200,140,.25)');
  grad.addColorStop(1, 'rgba(255,180,120,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
  _glowTex = new THREE.CanvasTexture(c); _glowTex.colorSpace = THREE.SRGBColorSpace;
  return _glowTex;
}
export function smokeTexture() {
  if (_smokeTex) return _smokeTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  for (let i = 0; i < 9; i++) {
    const x = 40 + Math.random() * 48, y = 40 + Math.random() * 48, r = 24 + Math.random() * 24;
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(255,255,255,.5)');
    grad.addColorStop(0.6, 'rgba(255,255,255,.18)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  _smokeTex = new THREE.CanvasTexture(c); _smokeTex.colorSpace = THREE.SRGBColorSpace;
  return _smokeTex;
}
export function addGlow(parent, color, x, y, z, scale, opacity = 0.6) {
  const mat = new THREE.SpriteMaterial({
    map: glowTexture(), color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
  });
  const s = new THREE.Sprite(mat);
  s.position.set(x, y, z); s.scale.setScalar(scale); s.userData.dynamic = true;
  parent.add(s);
  return s;
}
export function addHitProxy(parent, radius, y) {
  const m = new THREE.Mesh(sph(radius, 8, 6), new THREE.MeshBasicMaterial());
  m.position.y = y; m.visible = false; m.userData.hitProxy = true;
  parent.add(m);
  return m;
}

// A wavy cloth flag. Pivot is on the pole edge so it can swish around the pole.
export function flagGeometry(w = 1, h = 0.58, seg = 5) {
  const g = new THREE.PlaneGeometry(w, h, seg, 2);
  g.translate(w / 2, 0, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    p.setZ(i, Math.sin(x / w * Math.PI * 2.2) * 0.12 * (x / w));
    p.setY(i, p.getY(i) - (x / w) * 0.08);
  }
  g.computeVertexNormals();
  return g;
}
export function addBannerPole(parent, x, y, z, team, scale = 1, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(scale);
  addMesh(g, cyl(0.055, 0.085, 3.4, 6), M(PAL.woodDark), 0, 1.7, 0);
  addMesh(g, cone(0.11, 0.32, 5), M(PAL.gold), 0, 3.52, 0);
  addMesh(g, box(0.5, 0.07, 0.07), M(PAL.woodDark), 0.22, 3.12, 0);
  const cloth = addMesh(g, flagGeometry(1.05, 0.6), M(team.main, { side: THREE.DoubleSide, roughness: 0.95 }), 0.06, 3.05, 0, { dynamic: true, cast: true });
  addMesh(g, box(0.5, 0.06, 0.03), M(team.glow), 0.36, 2.69, 0.01, { cast: false });
  addMesh(g, dodeca(0.22), M(PAL.stoneDark), 0, 0.12, 0, { sy: 0.6, sx: 1.2, sz: 1.2 });
  parent.add(g);
  g.userData.flag = cloth;
  return g;
}

// ---------------------------------------------------------------- units ----
export function createUnitModel(kind, team) {
  const g = new THREE.Group();
  const tunic = M(team.main), tunicDark = M(team.dark), leather = M(PAL.leather), skin = M(PAL.skin);
  const wood = M(PAL.wood), woodDark = M(PAL.woodDark), bone = M(PAL.bone), gold = M(PAL.gold);
  const body = new THREE.Group(); g.add(body);

  // legs (pivot at hip so they can swing)
  const legGeo = box(0.17, 0.5, 0.2); legGeo.translate(0, -0.25, 0);
  const legL = addMesh(body, legGeo, leather, -0.14, 0.56, 0);
  const legR = addMesh(body, legGeo, leather, 0.14, 0.56, 0);
  // feet
  addMesh(legL, box(0.2, 0.12, 0.3), woodDark, 0, -0.5, 0.06);
  addMesh(legR, box(0.2, 0.12, 0.3), woodDark, 0, -0.5, 0.06);

  // torso
  addMesh(body, cyl(0.24, 0.31, 0.62, 6), tunic, 0, 0.86, 0);
  addMesh(body, cyl(0.325, 0.33, 0.13, 6), leather, 0, 0.62, 0);
  addMesh(body, box(0.16, 0.16, 0.08), gold, 0, 0.62, 0.3);
  addMesh(body, cyl(0.27, 0.3, 0.1, 6), tunicDark, 0, 1.11, 0, { open: true });
  // necklace / collar
  addMesh(body, dodeca(0.075), bone, 0, 1.05, 0.27);
  // head
  addMesh(body, sph(0.2, 8, 6), skin, 0, 1.32, 0);
  addMesh(body, dodeca(0.215), M(PAL.hair), 0, 1.44, -0.02, { sy: 0.62, sx: 1.03 });
  addMesh(body, cyl(0.212, 0.212, 0.075, 8), tunicDark, 0, 1.385, 0);
  addMesh(body, box(0.14, 0.075, 0.08), gold, 0, 1.39, 0.19);
  for (const sx of [-1, 1]) {
    addMesh(body, sph(0.026, 5, 4), M(PAL.dark), sx * 0.075, 1.31, 0.18, { cast: false });
    addMesh(body, sph(0.045, 5, 4), skin, sx * 0.205, 1.31, 0, { cast: false });
  }
  // feather crest
  addMesh(body, cone(0.07, 0.42, 4), M(team.glow), 0.09, 1.62, -0.07, { rz: -0.35, rx: -0.25 });
  addMesh(body, cone(0.055, 0.34, 4), M(bone), -0.06, 1.58, -0.1, { rz: 0.3, rx: -0.3 });

  // left arm (pivot at shoulder)
  const armGeo = box(0.14, 0.46, 0.16); armGeo.translate(0, -0.23, 0);
  const armL = addMesh(body, armGeo, skin, -0.34, 1.07, 0, { rz: -0.12 });
  addMesh(armL, sph(0.1, 6, 5), skin, 0, -0.48, 0);

  // right arm + weapon
  const armR = addMesh(body, armGeo, skin, 0.34, 1.07, 0, { rz: 0.16, rx: -0.55 });
  addMesh(armR, sph(0.1, 6, 5), skin, 0, -0.48, 0);
  let weapon;

  if (kind === 'warrior') {
    // round shield on the left arm, facing forward
    const shield = new THREE.Group(); shield.position.set(-0.45, 0.82, 0.2); shield.rotation.y = 0.25; body.add(shield);
    addMesh(shield, cyl(0.32, 0.32, 0.09, 10), tunicDark, 0, 0, 0, { rx: Math.PI / 2 });
    addMesh(shield, cyl(0.27, 0.27, 0.02, 10), tunic, 0, 0, 0.06, { rx: Math.PI / 2 });
    addMesh(shield, torus(0.27, 0.035, 5, 12), gold, 0, 0, 0.07);
    addMesh(shield, dodeca(0.095), gold, 0, 0, 0.1);
    // stone club held high
    weapon = new THREE.Group(); weapon.position.set(0.4, 0.84, 0.2); body.add(weapon);
    addMesh(weapon, cyl(0.045, 0.06, 0.88, 5), wood, 0, 0.42, 0);
    addMesh(weapon, dodeca(0.17), M(PAL.stone), 0, 0.95, 0.02, { sy: 1.15, sz: 0.85 });
    addMesh(weapon, cyl(0.07, 0.07, 0.08, 6), leather, 0, 0.82, 0);
    weapon.rotation.set(0.28, 0, -0.15);
  } else {
    // recurve bow held forward-left
    weapon = new THREE.Group(); weapon.position.set(-0.38, 0.95, 0.24); body.add(weapon);
    const arc = Math.PI * 1.25, R = 0.38;
    const bow = addMesh(weapon, torus(R, 0.035, 5, 12, arc), M(PAL.woodLight), 0, 0, 0, { rz: Math.PI - arc / 2 });
    bow.scale.setScalar(1.0);
    // string joins the two tips of the torus arc
    const tipX = -R * Math.cos(arc / 2) + 0.0;
    addMesh(weapon, box(0.018, R * 2 * Math.sin(arc / 2), 0.018), bone, tipX, 0, 0, { cast: false });
    addMesh(weapon, cyl(0.045, 0.045, 0.18, 6), leather, 0, 0, 0, { rz: Math.PI / 2, cast: false });
    weapon.rotation.set(0.1, 0.45, -0.15);
    // quiver on the back
    const quiver = new THREE.Group(); quiver.position.set(0.12, 0.98, -0.28); quiver.rotation.z = 0.34; body.add(quiver);
    addMesh(quiver, cyl(0.11, 0.09, 0.58, 6), woodDark, 0, 0, 0);
    addMesh(quiver, cyl(0.12, 0.12, 0.07, 6), leather, 0, 0.26, 0);
    for (const dx of [-0.04, 0.03]) {
      addMesh(quiver, cyl(0.014, 0.014, 0.5, 4), bone, dx, 0.45, dx * 0.5, { cast: false });
      addMesh(quiver, box(0.075, 0.13, 0.02), M(team.glow), dx, 0.68, dx * 0.5 + 0.03, { cast: false });
    }
    // headband feather cluster
    addMesh(body, box(0.24, 0.16, 0.1), tunic, 0, 1.48, 0.02);
  }

  // faction ground ring
  const ring = addMesh(g, torus(0.58, 0.035, 5, 22), basic(team.main, { transparent: true, opacity: 0.55 }), 0, 0.05, 0, { rx: Math.PI / 2, cast: false, receive: false, dynamic: true });
  addHitProxy(g, 0.85, 0.85);
  g.userData.anim = { legL, legR, armL, armR, weapon, body, ring, kind, phase: Math.random() * 6 };
  return g;
}

// ------------------------------------------------------------ buildings ----
// Small shared bits
function stoneRing(parent, radius, count, material, size = 0.36, y = 0.45) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    addMesh(parent, dodeca(size * (0.85 + 0.25 * Math.sin(i * 2.7))), material, Math.cos(a) * radius, y, Math.sin(a) * radius, { ry: i * 1.3, sy: 0.8 });
  }
}
function flameCluster(parent, color, y, count = 3, scale = 1, phase = 0) {
  const g = new THREE.Group(); parent.add(g);
  const cols = [0xff5a1f, color, 0xffd45a];
  const flames = [];
  for (let i = 0; i < count; i++) {
    const h = (1.55 - i * 0.32) * scale;
    const m = addMesh(g, cone((0.44 - i * 0.1) * scale, h, 5), glowMat(cols[i % 3], 2.4), (i - 1) * 0.05 * (count > 2 ? 1 : 0), y + h / 2, (i % 2) * 0.08, { rx: (i - 1) * 0.08, rz: (i - 1) * 0.12, cast: false, dynamic: true });
    m.userData.baseY = m.position.y; m.userData.phase = phase + i * 1.7; m.userData.baseScale = m.scale.clone();
    flames.push(m);
  }
  return { group: g, flames };
}
function addPointLight(parent, color, intensity, distance, x, y, z) {
  const l = new THREE.PointLight(color, intensity, distance, 2);
  l.position.set(x, y, z); l.userData.dynamic = true; parent.add(l);
  return l;
}
function addBraziers(parent, team, xOff, z, y = 0.75) {
  const flames = [];
  for (const sx of [-1, 1]) {
    addMesh(parent, cyl(0.28, 0.2, 0.34, 6), M(PAL.stoneDark), sx * xOff, y, z);
    addMesh(parent, cyl(0.34, 0.26, 0.16, 6), M(PAL.woodDark), sx * xOff, y + 0.23, z);
    const f = addMesh(parent, cone(0.17, 0.55, 5), glowMat(team.glow, 2.2), sx * xOff, y + 0.55, z, { cast: false, dynamic: true });
    f.userData.phase = sx * 1.4; f.userData.baseY = f.position.y; f.userData.baseScale = f.scale.clone();
    flames.push(f);
    addGlow(parent, team.glow, sx * xOff, y + 0.62, z, 1.7, 0.42);
  }
  return flames;
}

export function createHearthModel(team) {
  const g = new THREE.Group();
  // broad stone dais
  addMesh(g, cyl(3.2, 3.5, 0.3, 12), M(0x837e70), 0, 0.15, 0);
  addMesh(g, cyl(2.7, 2.9, 0.22, 12), M(0xa39a83), 0, 0.32, 0);
  // fire pit
  addMesh(g, cyl(1.12, 1.22, 0.22, 10), M(0x2b1d16), 0, 0.48, 0);
  stoneRing(g, 1.36, 11, M(PAL.stoneDark), 0.36, 0.58);
  // crossed logs
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 4 + 0.3;
    addMesh(g, cyl(0.13, 0.16, 1.6, 6), M(i % 2 ? PAL.wood : PAL.woodDark), 0, 0.68 + i * 0.02, 0, { rz: Math.PI / 2, ry: a });
  }
  // glowing embers
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4;
    addMesh(g, dodeca(0.11), glowMat(i % 2 ? 0xff7b2a : 0xffb23e, 1.6), Math.cos(a) * 0.42, 0.66, Math.sin(a) * 0.42, { cast: false, sx: 1.2, sy: 0.7 });
  }
  const fire = flameCluster(g, PAL.ember, 0.62, 3, 1.38, 0.3);
  addGlow(g, 0xff9a4d, 0, 1.45, 0, 5.6, 0.62);
  const light = addPointLight(g, 0xff9a4a, 46, 22, 0, 2.5, 0.2);

  // carved ancestral post behind the fire
  addMesh(g, cyl(0.4, 0.56, 2.6, 6), M(PAL.woodDark), 0, 1.62, -2.15);
  addMesh(g, cyl(0.52, 0.52, 0.18, 6), M(team.main), 0, 1.2, -2.15);
  addMesh(g, cyl(0.5, 0.5, 0.16, 6), M(PAL.gold), 0, 2.3, -2.15);
  // little mask on the post (faces the fire, +z)
  addMesh(g, box(0.72, 0.6, 0.24), M(PAL.wood), 0, 2.58, -1.88);
  for (const sx of [-1, 1]) {
    addMesh(g, sph(0.075, 6, 5), glowMat(team.glow, 2.4), sx * 0.19, 2.67, -1.75, { cast: false });
    addMesh(g, box(0.24, 0.07, 0.08), M(PAL.woodDark), sx * 0.2, 2.82, -1.74, { rz: sx * -0.3 });
  }
  addMesh(g, box(0.18, 0.3, 0.22), M(PAL.wood), 0, 2.53, -1.71);
  addMesh(g, box(0.46, 0.09, 0.08), M(PAL.dark), 0, 2.39, -1.74);
  // sweeping crest feathers
  for (let i = -2; i <= 2; i++) {
    addMesh(g, cone(0.11, 0.95 - Math.abs(i) * 0.12, 4), M(i % 2 === 0 ? team.main : PAL.bone), i * 0.14, 3.25 + (2 - Math.abs(i)) * 0.06, -2.15, { rz: i * 0.35, rx: 0.1 });
  }

  // banner poles flanking the back
  const flags = [];
  for (const [bx, bz, col, ry] of [[-2.8, -1.3, team.main, 0.2], [2.8, -1.3, team.dark, -0.2]]) {
    const pole = addBannerPole(g, bx, 0.3, bz, { main: col, glow: team.glow }, 1.05, ry);
    flags.push(pole.userData.flag);
  }
  // low palisade arc behind the dais
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * 1.12 + (i / 6) * Math.PI * 0.76;
    const px = Math.cos(a) * 3.7, pz = Math.sin(a) * 3.7;
    addMesh(g, cyl(0.17, 0.21, 1.25 + (i % 2) * 0.22, 5), M(i % 2 ? PAL.wood : PAL.woodDark), px, 0.75, pz);
    addMesh(g, cone(0.2, 0.34, 5), M(PAL.woodPale), px, 1.5 + (i % 2) * 0.11, pz);
  }
  // offering bowls and bones for flavour
  addMesh(g, dodeca(0.3), M(PAL.bone), 1.9, 0.5, 1.35, { sy: 0.6, ry: 0.7 });
  addMesh(g, dodeca(0.18), M(PAL.bone), 2.3, 0.46, 1.0, { sy: 0.7, ry: 1.7 });
  addHitProxy(g, 3.05, 1.6);
  g.userData.anim = { flames: fire.flames, flags, light, glow: g.children.find(c => c.isSprite) };
  g.userData.smokeOrigin = new THREE.Vector3(0, 2.5, 0);
  return g;
}

export function createTotemModel(team) {
  const g = new THREE.Group();
  // tiered stone base
  addMesh(g, cyl(1.65, 1.95, 0.34, 8), M(PAL.stoneDark), 0, 0.17, 0);
  addMesh(g, cyl(1.25, 1.45, 0.26, 8), M(PAL.stone), 0, 0.45, 0);
  // totem pole segments
  addMesh(g, cyl(0.62, 0.76, 1.35, 6), M(PAL.woodDark), 0, 1.25, 0);
  addMesh(g, cyl(0.78, 0.78, 0.22, 6), M(team.main), 0, 1.55, 0);
  addMesh(g, cyl(0.68, 0.78, 0.42, 6), M(PAL.woodPale), 0, 1.86, 0);
  // face block
  addMesh(g, box(1.22, 1.08, 0.72), M(PAL.wood), 0, 2.62, 0.05);
  addMesh(g, box(1.3, 0.16, 0.8), M(team.dark), 0, 3.2, 0.05);
  // eyes, brows, nose, fanged mouth
  for (const sx of [-1, 1]) {
    addMesh(g, sph(0.14, 8, 6), glowMat(team.glow, 2.8), sx * 0.33, 2.81, 0.4, { cast: false, sz: 0.55 });
    addMesh(g, cyl(0.075, 0.075, 0.045, 8), M(PAL.dark), sx * 0.33, 2.81, 0.465, { rx: Math.PI / 2, cast: false });
    addMesh(g, box(0.48, 0.11, 0.12), M(team.dark), sx * 0.3, 3.0, 0.43, { rz: sx * -0.32 });
    // ear discs with dangling gold rings
    addMesh(g, cyl(0.25, 0.25, 0.12, 8), M(team.main), sx * 0.75, 2.76, 0.08, { rz: Math.PI / 2 });
    addMesh(g, dodeca(0.12), M(PAL.gold), sx * 0.82, 2.45, 0.08);
  }
  addMesh(g, box(0.24, 0.48, 0.3), M(PAL.woodDark), 0, 2.62, 0.48);
  addMesh(g, box(0.72, 0.2, 0.12), M(PAL.dark), 0, 2.35, 0.43);
  for (const sx of [-0.24, -0.08, 0.08, 0.24]) {
    addMesh(g, cone(0.065, 0.17, 4), M(PAL.bone), sx, 2.38, 0.5, { rx: Math.PI });
  }
  addMesh(g, box(0.95, 0.13, 0.16), M(PAL.gold), 0, 2.06, 0.44);
  // crest feathers fanning off the top
  const feathers = [-0.75, -0.38, 0, 0.38, 0.75];
  feathers.forEach((r, i) => {
    const h = 1.05 - Math.abs(i - 2) * 0.13;
    addMesh(g, cone(0.13, h, 4), M(i % 2 === 0 ? team.main : PAL.bone), Math.sin(r) * 0.22, 3.55 + h * 0.32, -0.05, { rz: r, rx: 0.12 });
  });
  addMesh(g, cyl(0.11, 0.15, 1.25, 5), M(PAL.woodDark), 0, 3.8, -0.25, { rx: -0.2 });

  // outspread wings: stacked feather planks on each side
  for (const sx of [-1, 1]) {
    const wing = new THREE.Group(); wing.position.set(sx * 0.7, 3.05, -0.05); g.add(wing);
    const angles = [0.34, 0.1, -0.15, -0.42];
    angles.forEach((a, i) => {
      const len = 2.15 - i * 0.28;
      const col = i === 0 ? team.main : i === 1 ? PAL.bone : i === 2 ? team.dark : team.main;
      const f = addMesh(wing, box(len, 0.16, 0.34 - i * 0.03), M(col), sx * (len / 2 + 0.15), 0, -i * 0.09, { rz: sx * a, ry: sx * -0.1 });
      addMesh(f, box(0.24, 0.2, 0.38 - i * 0.03), M(PAL.gold), sx * (len / 2 - 0.08), 0, 0, { rz: 0 });
    });
    // hanging pennants under the wings
    addMesh(g, box(0.08, 1.55, 0.26), M(team.dark), sx * 1.5, 1.92, 0.18, { rz: sx * 0.08 });
    addMesh(g, box(0.2, 0.18, 0.3), M(PAL.gold), sx * 1.58, 1.14, 0.18);
  }
  // uneven steps / rune stones around the front
  for (let i = 0; i < 6; i++) {
    const a = 0.4 + i * 0.5;
    addMesh(g, dodeca(0.16), glowMat(team.glow, 1.8), Math.cos(a) * 1.95, 0.26, Math.sin(a) * 1.95, { sy: 0.6, cast: false });
  }
  // braziers
  const brazierFlames = addBraziers(g, team, 1.85, 1.1, 0.55);
  addGlow(g, team.glow, 0, 2.8, 0.9, 4.6, 0.35);
  addHitProxy(g, 2.55, 2.0);
  g.userData.anim = { flames: brazierFlames, flags: [] };
  g.userData.smokeOrigin = new THREE.Vector3(0, 4.2, -0.2);
  return g;
}

// ------------------------------------------------------- player buildings ----
export function createHutModel(team, rustic = false) {
  const g = new THREE.Group();
  const wall = rustic ? M(PAL.mudDark) : M(PAL.mud);
  addMesh(g, cyl(1.42, 1.56, 0.28, 9), M(PAL.stoneDark), 0, 0.14, 0, { sy: 0.8 });
  addMesh(g, cyl(0.98, 1.12, 1.24, 8), wall, 0, 0.86, 0);
  // timber studs and painted band
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 + 0.3;
    addMesh(g, box(0.1, 1.2, 0.1), M(PAL.woodDark), Math.cos(a) * 1.03, 0.86, Math.sin(a) * 1.03, { ry: -a });
  }
  addMesh(g, cyl(1.15, 1.15, 0.17, 8), M(team.main), 0, 1.1, 0);
  addMesh(g, cyl(1.17, 1.17, 0.045, 8), M(PAL.gold), 0, 1.2, 0, { cast: false });
  // thatch roof with overhang
  addMesh(g, cyl(1.66, 1.66, 0.13, 10), M(PAL.thatchDark), 0, 1.52, 0);
  addMesh(g, cone(1.72, 1.58, 10), M(PAL.thatch), 0, 2.34, 0, { ry: 0.2 });
  addMesh(g, cone(0.3, 0.42, 8), M(PAL.straw), 0, 3.24, 0);
  addMesh(g, torus(0.26, 0.07, 5, 8), M(PAL.woodDark), 0, 3.28, 0, { rx: Math.PI / 2 });
  // door + lintel
  addMesh(g, box(0.5, 0.82, 0.14), M(PAL.dark), 0, 0.64, 1.03);
  addMesh(g, box(0.68, 0.14, 0.2), M(PAL.woodDark), 0, 1.1, 1.05);
  addMesh(g, box(0.11, 0.9, 0.16), M(PAL.wood), -0.34, 0.62, 1.04);
  addMesh(g, box(0.11, 0.9, 0.16), M(PAL.wood), 0.34, 0.62, 1.04);
  addMesh(g, dodeca(0.1), M(team.glow), 0, 1.32, 1.2);
  // tiny round window and hanging charm
  addMesh(g, cyl(0.2, 0.2, 0.06, 8), M(PAL.woodDark), 0.72, 1.0, 0.74, { rx: Math.PI / 2, ry: 0.8 });
  addMesh(g, cyl(0.15, 0.15, 0.07, 8), M(0xffd27a, { emissive: 0xffa63d, emissiveIntensity: 0.55 }), 0.72, 1.0, 0.77, { rx: Math.PI / 2, ry: 0.8, cast: false });
  // roof poles poking out
  addMesh(g, cyl(0.045, 0.045, 0.6, 5), M(PAL.woodDark), 0.55, 3.15, -0.2, { rz: -0.8 });
  addMesh(g, cyl(0.045, 0.045, 0.6, 5), M(PAL.woodDark), -0.5, 3.12, -0.25, { rz: 0.85 });
  // pennant
  addMesh(g, box(0.04, 0.62, 0.04), M(PAL.woodDark), 0, 3.62, 0);
  addMesh(g, box(0.48, 0.25, 0.035), M(team.main, { side: THREE.DoubleSide }), 0.26, 3.82, 0);
  addHitProxy(g, 1.75, 1.5);
  g.userData.anim = { flames: [], flags: [] };
  g.userData.smokeOrigin = new THREE.Vector3(0.15, 3.4, 0);
  return g;
}

export function createFarmModel(team) {
  const g = new THREE.Group();
  // tilled earth and log border
  addMesh(g, box(2.75, 0.18, 2.5), M(PAL.soil), 0, 0.12, 0);
  for (let i = -1; i <= 1; i++) addMesh(g, box(2.45, 0.1, 0.38), M(0x7d5737), 0, 0.22, i * 0.72);
  for (const sx of [-1, 1]) addMesh(g, cyl(0.09, 0.1, 2.7, 5), M(PAL.wood), sx * 1.4, 0.3, 0, { rx: Math.PI / 2 });
  for (const sz of [-1, 1]) addMesh(g, cyl(0.09, 0.1, 2.8, 5), M(PAL.woodDark), 0, 0.3, sz * 1.27, { rz: Math.PI / 2 });
  // instanced crops
  const count = 36;
  const crops = new THREE.InstancedMesh(cone(0.12, 0.82, 4), M(0xffffff), count);
  crops.castShadow = true; crops.receiveShadow = true;
  const dummy = new THREE.Object3D(); const col = new THREE.Color();
  let n = 0;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) {
    const x = -1.08 + i * 0.196, z = -0.72 + r * 0.72 + Math.sin(i * 1.8 + r) * 0.05;
    const s = 0.8 + ((i * 7 + r * 3) % 5) * 0.09;
    dummy.position.set(x, 0.62 + s * 0.08, z); dummy.rotation.set((i % 3 - 1) * 0.09, i * 0.7, (r - 1) * 0.08); dummy.scale.set(s, s, s); dummy.updateMatrix();
    crops.setMatrixAt(n, dummy.matrix);
    crops.setColorAt(n, col.set(i % 4 === 0 ? 0xa7cc57 : i % 3 === 0 ? 0xe9bd52 : 0xd8c157));
    n++;
  }
  crops.instanceMatrix.needsUpdate = true; if (crops.instanceColor) crops.instanceColor.needsUpdate = true;
  g.add(crops);
  // scarecrow
  const sc = new THREE.Group(); sc.position.set(0.9, 0.2, -0.82); sc.rotation.y = -0.3; g.add(sc);
  addMesh(sc, cyl(0.055, 0.07, 1.75, 5), M(PAL.woodDark), 0, 0.88, 0);
  addMesh(sc, box(1.15, 0.09, 0.09), M(PAL.woodDark), 0, 1.3, 0);
  addMesh(sc, box(0.48, 0.55, 0.25), M(team.main), 0, 1.22, 0);
  addMesh(sc, sph(0.21, 7, 5), M(PAL.straw), 0, 1.78, 0);
  addMesh(sc, cone(0.38, 0.4, 7), M(PAL.thatchDark), 0, 2.08, 0);
  addMesh(sc, cyl(0.42, 0.42, 0.06, 8), M(PAL.woodDark), 0, 1.94, 0);
  // hay bale + basket
  addMesh(g, cyl(0.38, 0.38, 0.62, 8), M(PAL.straw), -1.1, 0.44, 1.05, { rz: Math.PI / 2, ry: 0.4 });
  addMesh(g, cyl(0.24, 0.18, 0.3, 6), M(PAL.woodLight), 1.1, 0.32, 1.05);
  addHitProxy(g, 1.95, 0.9);
  g.userData.anim = { flames: [], flags: [] };
  g.userData.smokeOrigin = null;
  return g;
}

export function createTimberModel(team) {
  const g = new THREE.Group();
  addMesh(g, box(3.3, 0.16, 3.1), M(0x6b5338), 0, 0.09, 0);
  // log pile
  const logMat = M(PAL.wood), logEnd = M(PAL.woodPale), logDark = M(PAL.woodDark);
  const logs = [[-1.0, 0.34, 0.7, 0.32], [-0.3, 0.34, 0.7, 0.32], [0.4, 0.34, 0.7, 0.32], [1.1, 0.34, 0.7, 0.3], [-0.65, 0.86, 0.65, 0.29], [0.05, 0.86, 0.65, 0.29], [0.75, 0.86, 0.65, 0.28]];
  logs.forEach(([x, y, z, r], i) => {
    const len = 1.9 - (i % 2) * 0.2;
    addMesh(g, cyl(r, r, len, 7), i % 3 === 0 ? logDark : logMat, x, y, z, { rz: Math.PI / 2, ry: 0.12 });
    for (const s of [-1, 1]) addMesh(g, cyl(r * 0.78, r * 0.78, 0.025, 7), logEnd, x + s * (len / 2 + 0.013), y, z - s * 0.12 * 0.5, { rz: Math.PI / 2, ry: 0.12, cast: false });
  });
  // stump with axe
  addMesh(g, cyl(0.42, 0.5, 0.62, 8), logMat, -1.05, 0.39, 1.1);
  addMesh(g, cyl(0.39, 0.39, 0.03, 8), logEnd, -1.05, 0.71, 1.1, { cast: false });
  addMesh(g, cyl(0.035, 0.045, 0.95, 5), M(PAL.woodDark), -0.93, 0.95, 1.08, { rz: -0.55, rx: 0.15 });
  addMesh(g, box(0.34, 0.26, 0.07), M(PAL.stone), -0.68, 1.24, 1.1, { rz: -0.55 });
  // open lean-to shelter with thatch roof
  for (const [px, pz, ph] of [[-1.35, -1.3, 2.2], [-0.2, -1.3, 2.55], [-1.35, -0.25, 1.9], [-0.2, -0.25, 2.2]]) {
    addMesh(g, cyl(0.085, 0.1, ph, 5), M(PAL.woodDark), px, ph / 2, pz);
  }
  addMesh(g, box(2.2, 0.13, 1.7), M(PAL.thatch), -0.65, 2.5, -0.8, { rz: 0.12, rx: 0.14 });
  addMesh(g, box(2.3, 0.08, 0.16), M(PAL.thatchDark), -0.65, 2.58, 0.02, { rz: 0.12 });
  // team pennant
  addMesh(g, box(0.035, 0.85, 0.035), M(PAL.woodDark), -0.2, 2.85, -1.3);
  addMesh(g, box(0.62, 0.3, 0.035), M(team.main, { side: THREE.DoubleSide }), 0.11, 3.13, -1.3);
  addMesh(g, dodeca(0.15), M(team.glow), 0, 0.25, 1.3, { cast: false });
  addHitProxy(g, 1.95, 1.2);
  g.userData.anim = { flames: [], flags: [] };
  g.userData.smokeOrigin = null;
  return g;
}

export function createQuarryModel(team) {
  const g = new THREE.Group();
  addMesh(g, cyl(2.15, 2.3, 0.18, 9), M(0x8a8579), 0, 0.1, 0);
  // rock cluster
  const rocks = [
    [-0.85, 0.7, -0.45, 1.05, PAL.stone], [0.35, 0.55, -1.0, 0.8, PAL.stoneDark],
    [0.45, 0.5, 0.1, 0.86, PAL.stone], [1.15, 0.42, -0.35, 0.62, PAL.stoneLight],
    [-0.1, 0.3, 0.65, 0.68, 0x7f7c76], [-1.35, 0.36, 0.65, 0.58, PAL.stone],
  ];
  rocks.forEach(([x, y, z, s, c], i) => {
    addMesh(g, dodeca(s), M(c), x, y, z, { ry: i * 1.4, rx: 0.2, sx: 1.05, sy: 0.85, sz: 0.95 });
  });
  // mineral veins
  for (const [x, y, z] of [[-0.72, 1.08, -0.05], [0.42, 0.92, -0.2], [0.98, 0.72, -0.22]]) {
    addMesh(g, octa(0.15), glowMat(team.glow, 1.35), x, y, z, { rx: 0.3, rz: 0.4, cast: false, sx: 1.2, sy: 0.65, sz: 0.5 });
  }
  // wooden hoist crane
  const cx = -0.2, cz = -0.55;
  addMesh(g, cyl(0.11, 0.15, 2.75, 6), M(PAL.woodDark), cx - 0.55, 1.45, cz + 0.45, { rz: -0.36 });
  addMesh(g, cyl(0.11, 0.15, 2.75, 6), M(PAL.woodDark), cx + 0.45, 1.45, cz + 0.45, { rz: 0.36 });
  addMesh(g, box(0.14, 0.16, 2.9), M(PAL.woodDark), cx, 3.05, cz + 0.05, { rx: -0.16 });
  addMesh(g, box(0.05, 1.35, 0.05), M(PAL.stoneLight), cx, 2.25, cz + 1.3);
  addMesh(g, dodeca(0.42), M(PAL.stoneDark), cx, 1.34, cz + 1.3);
  addMesh(g, torus(0.16, 0.045, 5, 8), M(PAL.woodLight), cx, 2.95, cz + 1.38);
  // crate, pickaxe
  addMesh(g, box(0.55, 0.5, 0.55), M(PAL.woodLight), 1.25, 0.55, 0.85, { ry: 0.35 });
  addMesh(g, box(0.6, 0.09, 0.6), M(PAL.woodDark), 1.25, 0.82, 0.85, { ry: 0.35 });
  addMesh(g, cyl(0.04, 0.045, 1.1, 5), M(PAL.woodDark), -1.5, 0.55, 0.95, { rz: 0.7, rx: 0.2 });
  addMesh(g, box(0.6, 0.09, 0.09), M(PAL.stone), -1.92, 0.94, 1.02, { rz: 0.7, rx: 0.2 });
  // faction banner
  addMesh(g, box(0.045, 1.4, 0.045), M(PAL.woodDark), 1.45, 1.15, -1.1);
  addMesh(g, box(0.58, 0.32, 0.035), M(team.main, { side: THREE.DoubleSide }), 1.74, 1.66, -1.1);
  addHitProxy(g, 2.05, 1.4);
  g.userData.anim = { flames: [], flags: [] };
  g.userData.smokeOrigin = null;
  return g;
}

export function createTowerModel(team) {
  const g = new THREE.Group();
  addMesh(g, box(2.2, 0.22, 2.2), M(PAL.stone), 0, 0.12, 0, { ry: Math.PI / 4, sy: 0.8 });
  // legs converging up to the platform
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    addMesh(g, cyl(0.13, 0.19, 3.0, 5), M(PAL.woodDark), sx * 0.9, 1.6, sz * 0.9, { rz: -sx * 0.14, rx: sz * 0.14 });
  }
  // cross braces
  for (const s of [-1, 1]) {
    addMesh(g, box(0.09, 2.2, 0.09), M(PAL.wood), s * 0.75, 1.25, 0, { rz: 0.42 });
    addMesh(g, box(0.09, 2.2, 0.09), M(PAL.wood), 0, 1.25, s * 0.75, { rx: 0.42 });
  }
  addMesh(g, cyl(1.08, 1.08, 0.1, 8), M(PAL.woodDark), 0, 1.35, 0);
  // platform + railing
  addMesh(g, cyl(1.32, 1.16, 0.25, 8), M(PAL.wood), 0, 3.12, 0);
  addMesh(g, cyl(1.4, 1.4, 0.12, 8), M(PAL.woodDark), 0, 3.3, 0);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + Math.PI / 8;
    addMesh(g, box(0.09, 0.72, 0.09), M(PAL.woodDark), Math.cos(a) * 1.16, 3.64, Math.sin(a) * 1.16);
  }
  addMesh(g, torus(1.16, 0.055, 5, 16), M(PAL.woodDark), 0, 3.95, 0, { rx: Math.PI / 2 });
  // roof on four posts
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    addMesh(g, cyl(0.07, 0.08, 1.35, 5), M(PAL.woodDark), sx * 0.92, 4.4, sz * 0.92);
  }
  addMesh(g, cone(1.72, 1.24, 8), M(PAL.thatch), 0, 5.42, 0);
  addMesh(g, cyl(1.74, 1.74, 0.09, 8), M(PAL.thatchDark), 0, 4.82, 0);
  addMesh(g, cone(0.16, 0.45, 5), M(PAL.gold), 0, 6.26, 0);
  addMesh(g, box(0.035, 0.75, 0.035), M(PAL.woodDark), 0, 6.65, 0);
  addMesh(g, box(0.62, 0.28, 0.035), M(team.main, { side: THREE.DoubleSide }), 0.32, 6.82, 0);
  // ladder on the front
  for (const sx of [-0.24, 0.24]) addMesh(g, cyl(0.045, 0.055, 3.0, 5), M(PAL.woodLight), sx, 1.65, 1.1, { rx: -0.16 });
  for (let i = 0; i < 6; i++) addMesh(g, box(0.58, 0.055, 0.055), M(PAL.woodLight), 0, 0.45 + i * 0.46, 1.2 - i * 0.075);
  // lookout details: shield, horn, brazier bucket
  addMesh(g, cyl(0.32, 0.32, 0.08, 8), M(team.dark), -0.85, 3.85, 0.72, { rx: Math.PI / 2, ry: -0.6 });
  addMesh(g, dodeca(0.1), M(PAL.gold), -0.85, 3.85, 0.8);
  addMesh(g, cyl(0.3, 0.24, 0.48, 6), M(PAL.woodDark), 0.75, 3.62, -0.65);
  const f = addMesh(g, cone(0.16, 0.45, 5), glowMat(team.glow, 2.2), 0.75, 4.05, -0.65, { cast: false, dynamic: true });
  f.userData.phase = 2.2; f.userData.baseY = f.position.y; f.userData.baseScale = f.scale.clone();
  addGlow(g, team.glow, 0.75, 4.1, -0.65, 1.4, 0.4);
  addHitProxy(g, 2.1, 2.9);
  g.userData.anim = { flames: [f], flags: [] };
  g.userData.towerOrigin = new THREE.Vector3(0, 4.05, 0);
  return g;
}

export function createBuildingModel(kind, team) {
  switch (kind) {
    case 'hut': return createHutModel(team);
    case 'farm': return createFarmModel(team);
    case 'timber': return createTimberModel(team);
    case 'quarry': return createQuarryModel(team);
    case 'tower': return createTowerModel(team);
    default: return createHutModel(team);
  }
}
