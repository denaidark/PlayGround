import * as THREE from 'three';
import { BOUNDS, PLAYER_BASE, ENEMY_BASE, GOLD_MINE_POS, OUTPOST_POS, ROAD, MINE_ROAD } from './data.js';

// ---------------------------------------------------------------------------
// Deterministic helpers
// ---------------------------------------------------------------------------
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const dist2 = (x, z, p) => Math.hypot(x - p.x, z - p.z);

export function distToSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const l2 = dx * dx + dz * dz;
  let t = l2 ? ((px - ax) * dx + (pz - az) * dz) / l2 : 0;
  t = clamp(t, 0, 1);
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}
export function distToPolyline(x, z, pts) {
  let d = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const v = distToSegment(x, z, a[0], a[1], b[0], b[1]);
    if (v < d) d = v;
  }
  return d;
}

// ---------------------------------------------------------------------------
// Terrain height — smooth rolling valley, flattened baileys, hills on the rim
// ---------------------------------------------------------------------------
const FLATS = [
  { x: PLAYER_BASE.x, z: PLAYER_BASE.z, r: 11.8, h: 0.16 },
  { x: ENEMY_BASE.x, z: ENEMY_BASE.z, r: 14.2, h: 0.16 },
  { x: GOLD_MINE_POS.x, z: GOLD_MINE_POS.z, r: 5.2, h: 0.0 },
  { x: OUTPOST_POS.x, z: OUTPOST_POS.z, r: 5.2, h: 0.16 },
];

export function terrainHeightAt(x, z) {
  let h = Math.sin(x * 0.13 + 0.7) * Math.cos(z * 0.11 - 0.4) * 0.55
    + Math.sin(x * 0.29 + z * 0.23 + 1.7) * 0.22
    + Math.cos(x * 0.06 - z * 0.08) * 0.34;
  for (const f of FLATS) {
    const d = Math.hypot(x - f.x, z - f.z);
    if (d < f.r) {
      const w = 1 - smooth(f.r * 0.6, f.r, d);
      h = lerp(h, f.h, w);
    }
  }
  const e = Math.sqrt(x * x * 0.82 + z * z * 1.02);
  const edge = smooth(41, 68, e);
  if (edge > 0) {
    const ridge = 3.4
      + 4.6 * (0.5 + 0.5 * Math.sin(x * 0.16 + 1.3) * Math.cos(z * 0.14 - 0.6))
      + 2.0 * (0.5 + 0.5 * Math.sin(x * 0.33 + z * 0.21));
    h += edge * ridge;
  }
  return h;
}

// ---------------------------------------------------------------------------
// Cloth waving helper (flags & banners)
// ---------------------------------------------------------------------------
export function makeClothGeometry(w, h, attachLeft = true) {
  const g = new THREE.PlaneGeometry(w, h, 10, 4);
  if (attachLeft) g.translate(w / 2, 0, 0);
  g.userData.base = Float32Array.from(g.attributes.position.array);
  g.userData.w = w;
  g.userData.h = h;
  return g;
}

export function animateCloth(mesh, time, amp = 0.16, speed = 4.2) {
  const g = mesh.geometry;
  const base = g.userData.base;
  if (!base) return;
  const pos = g.attributes.position;
  const w = g.userData.w || 1;
  const phase = mesh.userData.phase || 0;
  const arr = pos.array;
  for (let i = 0; i < pos.count; i++) {
    const bx = base[i * 3], by = base[i * 3 + 1];
    const k = bx / w;
    arr[i * 3 + 2] = Math.sin(bx * 2.7 - time * speed + phase + by * 0.6) * amp * k
      + Math.sin(bx * 5.2 - time * speed * 1.7 + phase) * amp * 0.28 * k;
    arr[i * 3 + 1] = by - k * k * 0.18 + Math.sin(bx * 1.8 - time * speed * 0.7 + phase) * 0.04 * k;
  }
  pos.needsUpdate = true;
}

// ---------------------------------------------------------------------------
// World
// ---------------------------------------------------------------------------
export class World {
  constructor(scene) {
    this.scene = scene;
    this.rng = mulberry32(0x51E6E);
    this.flags = [];
    this.fires = [];
    this.clouds = [];
    this.time = 0;
    this.sunOffset = new THREE.Vector3(-36, 44, 28);
    this.sunDir = this.sunOffset.clone().normalize();

    this._buildSky();
    this._buildLights();
    this._buildTerrain();
    this._buildUnderlayAndMountains();
    this._buildForest();
    this._buildGroundCover();
    this._buildRocks();
    this._buildCampDecor();
    this._buildClouds();
  }

  heightAt(x, z) { return terrainHeightAt(x, z); }

  // ------------------------------------------------------------------ sky
  _buildSky() {
    const uniforms = {
      topColor: { value: new THREE.Vector3(0.10, 0.25, 0.52) },
      midColor: { value: new THREE.Vector3(0.36, 0.58, 0.82) },
      horizonColor: { value: new THREE.Vector3(0.99, 0.86, 0.69) },
      sunColor: { value: new THREE.Vector3(1.0, 0.86, 0.62) },
      sunDir: { value: this.sunDir.clone() },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vDir;
        uniform vec3 topColor; uniform vec3 midColor; uniform vec3 horizonColor;
        uniform vec3 sunColor; uniform vec3 sunDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -0.15, 1.0);
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.24, h));
          col = mix(col, topColor, smoothstep(0.16, 0.82, h));
          float sd = max(dot(d, normalize(sunDir)), 0.0);
          col += sunColor * (pow(sd, 260.0) * 1.6 + pow(sd, 22.0) * 0.34 + pow(sd, 4.0) * 0.08);
          // Below the horizon fade to warm haze
          col = mix(vec3(0.93, 0.83, 0.70), col, smoothstep(-0.12, 0.02, d.y));
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(240, 32, 18), mat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;
    this.scene.add(this.sky);
    this.scene.fog = new THREE.FogExp2(0xd6d8c8, 0.0052);
    this.scene.background = new THREE.Color(0xc8d6d8);
  }

  // ---------------------------------------------------------------- lights
  _buildLights() {
    this.hemi = new THREE.HemisphereLight(0xc4dcff, 0x5d6b3f, 1.05);
    this.scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xffe3b4, 2.8);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.left = -31;
    this.sun.shadow.camera.right = 31;
    this.sun.shadow.camera.top = 31;
    this.sun.shadow.camera.bottom = -31;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 130;
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.normalBias = 0.035;
    this.scene.add(this.sun);
    this.sunTarget = new THREE.Object3D();
    this.scene.add(this.sunTarget);
    this.sun.target = this.sunTarget;

    this.fill = new THREE.DirectionalLight(0x9fb9ff, 0.42);
    this.fill.position.set(30, 22, -24);
    this.scene.add(this.fill);
  }

  setShadowQuality(size) {
    if (this.sun.shadow.mapSize.x === size) return;
    this.sun.shadow.mapSize.set(size, size);
    if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
  }

  // --------------------------------------------------------------- terrain
  _buildTerrain() {
    const SIZE = 150, SEG = 144;
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const cDark = new THREE.Color(0x3d672d);
    const cMid = new THREE.Color(0x5f8c3b);
    const cLight = new THREE.Color(0x8aa648);
    const cDry = new THREE.Color(0xa3a052);
    const cDirtA = new THREE.Color(0x8a6945);
    const cDirtB = new THREE.Color(0xb29565);
    const cCobble = new THREE.Color(0x9a927d);
    const cEnemyStone = new THREE.Color(0x635b4e);
    const cCampDirt = new THREE.Color(0x8f7a55);
    const cHill = new THREE.Color(0x4c6b3a);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const y = terrainHeightAt(x, z);
      pos.setY(i, y);

      // Base grass blend
      const n1 = Math.sin(x * 0.34 + 1.1) * Math.cos(z * 0.27 - 0.8) + Math.sin(x * 0.11 - z * 0.13) * 0.7;
      const n2 = Math.sin(x * 0.72 + z * 0.61) * Math.cos(x * 0.19 - z * 0.23);
      tmp.copy(cMid).lerp(cLight, clamp(n1 * 0.32 + 0.48, 0, 1));
      tmp.lerp(cDark, clamp(-n1 * 0.3 + 0.12, 0, 0.55));
      const dryMask = smooth(0.35, 0.95, Math.sin(x * 0.075 + 0.4) * Math.cos(z * 0.06 - 1.0) + n2 * 0.25);
      tmp.lerp(cDry, dryMask * 0.55);
      const speck = 0.94 + n2 * 0.06;
      tmp.multiplyScalar(speck);

      // Road
      const dr = distToPolyline(x, z, ROAD);
      const dRoad = Math.min(dr, distToPolyline(x, z, MINE_ROAD) * 1.15);
      const roadW = 1 - smooth(0.7, 2.6, dRoad + n2 * 0.35);
      if (roadW > 0.001) {
        const dc = cDirtA.clone().lerp(cDirtB, 1 - smooth(0.0, 1.7, dRoad));
        tmp.lerp(dc, roadW * 0.93);
      }

      // Courtyards
      const dp = dist2(x, z, PLAYER_BASE);
      const yardP = 1 - smooth(4.6, 7.2, dp + n2 * 0.5);
      if (yardP > 0.001) tmp.lerp(cCobble, yardP * 0.82);
      const de = dist2(x, z, ENEMY_BASE);
      const yardE = 1 - smooth(5.8, 8.6, de + n2 * 0.5);
      if (yardE > 0.001) tmp.lerp(cEnemyStone, yardE * 0.8);
      const dm = dist2(x, z, GOLD_MINE_POS);
      const yardM = 1 - smooth(3.8, 6.0, dm + n2 * 0.4);
      if (yardM > 0.001) tmp.lerp(cDirtA, yardM * 0.75);
      const dout = dist2(x, z, OUTPOST_POS);
      const yardO = 1 - smooth(2.4, 4.8, dout + n2 * 0.4);
      if (yardO > 0.001) tmp.lerp(cCampDirt, yardO * 0.82);

      // Outer hills get a slightly cooler tone
      const e = Math.sqrt(x * x * 0.82 + z * z * 1.02);
      const edge = smooth(46, 68, e);
      if (edge > 0) tmp.lerp(cHill, edge * 0.55);

      colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.97, metalness: 0.0 });
    this.terrain = new THREE.Mesh(geo, mat);
    this.terrain.receiveShadow = true;
    this.scene.add(this.terrain);
  }

  _buildUnderlayAndMountains() {
    // Large ground disc underneath to prevent any void at the horizon
    const under = new THREE.Mesh(
      new THREE.CircleGeometry(230, 48),
      new THREE.MeshStandardMaterial({ color: 0x5d7d4a, roughness: 1 })
    );
    under.rotation.x = -Math.PI / 2;
    under.position.y = -2.6;
    under.receiveShadow = false;
    this.scene.add(under);

    const rng = this.rng;
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x6f8499, roughness: 1, flatShading: true });
    const rockMat2 = new THREE.MeshStandardMaterial({ color: 0x7d8fa3, roughness: 1, flatShading: true });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xdde7ef, roughness: 0.9, flatShading: true });
    const mtns = new THREE.Group();
    const count = 22;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.16;
      const r = 82 + rng() * 26;
      const h = 20 + rng() * 20;
      const rad = 15 + rng() * 11;
      const x = Math.cos(a) * r * 1.08, z = Math.sin(a) * r;
      const g = new THREE.ConeGeometry(rad, h, 5 + Math.floor(rng() * 3), 3);
      // Jitter vertices for a craggy silhouette
      const p = g.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const py = p.getY(k);
        if (py < h * 0.45) {
          p.setX(k, p.getX(k) + (rng() - 0.5) * rad * 0.28);
          p.setZ(k, p.getZ(k) + (rng() - 0.5) * rad * 0.28);
          p.setY(k, py + (rng() - 0.5) * h * 0.08);
        }
      }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, i % 2 ? rockMat : rockMat2);
      m.position.set(x, h / 2 - 3, z);
      m.rotation.y = rng() * 6.28;
      mtns.add(m);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.4, h * 0.34, 5 + (i % 2), 1), snowMat);
      cap.position.set(x, h * 0.85 - 3, z);
      cap.rotation.y = m.rotation.y;
      mtns.add(cap);
    }
    this.scene.add(mtns);
  }

  // ---------------------------------------------------------------- forest
  _buildForest() {
    const rng = this.rng;
    this.MAX_PINES = 150;
    this.MAX_OAKS = 72;
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true });
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
    const trunkGeo = new THREE.CylinderGeometry(0.2, 0.34, 1, 6);
    const coneGeo = new THREE.ConeGeometry(1.3, 2.5, 7);
    const blobGeo = new THREE.IcosahedronGeometry(1.35, 1);

    const mkInst = (geo, mat, count, shadow = true) => {
      const m = new THREE.InstancedMesh(geo, mat, count);
      m.castShadow = shadow;
      m.receiveShadow = false;
      m.frustumCulled = false;
      m.count = count;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.scene.add(m);
      return m;
    };
    this.pineTrunks = mkInst(trunkGeo.clone().scale(1, 2.0, 1).translate(0, 1.0, 0), trunkMat, this.MAX_PINES);
    this.pineFoliage = [0, 1, 2].map(() => mkInst(coneGeo, foliageMat, this.MAX_PINES));
    this.oakTrunks = mkInst(trunkGeo.clone().scale(1.35, 2.6, 1.35).translate(0, 1.3, 0), trunkMat, this.MAX_OAKS);
    this.oakFoliage = [0, 1].map(() => mkInst(blobGeo, foliageMat, this.MAX_OAKS));

    // Initialise every instance as invisible
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    const zeroHidden = new THREE.Matrix4().makeTranslation(0, -200, 0).multiply(zero);
    for (const m of [this.pineTrunks, ...this.pineFoliage, this.oakTrunks, ...this.oakFoliage]) {
      for (let i = 0; i < m.count; i++) {
        m.setMatrixAt(i, zeroHidden);
        m.setColorAt(i, new THREE.Color(0x444444));
      }
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }

    this.pineCount = 0;
    this.oakCount = 0;
    this.trees = []; // handles
    this.treePositions = [];
    this.pinePalette = [0x2f5c2f, 0x396b33, 0x467a38, 0x54883c, 0x2c5538, 0x6b8f3b, 0x3f6a2f];
    this.oakPalette = [0x4f7f37, 0x5e8f3a, 0x77a143, 0x8fa84a, 0x4a743a, 0xa68b3c, 0xb5923e, 0xc39a45];
    this.trunkPalette = [0x5b4028, 0x6a4a2c, 0x4e3722, 0x755331];

    const reject = (x, z) => {
      if (dist2(x, z, PLAYER_BASE) < 11.4) return true;
      if (dist2(x, z, ENEMY_BASE) < 13.6) return true;
      if (dist2(x, z, GOLD_MINE_POS) < 5.7) return true;
      if (dist2(x, z, OUTPOST_POS) < 5.2) return true;
      const dr = Math.min(distToPolyline(x, z, ROAD), distToPolyline(x, z, MINE_ROAD) * 1.4);
      if (dr < 2.9) return true;
      if (Math.sqrt(x * x * 0.82 + z * z * 1.02) > 61) return true;
      return false;
    };
    const farEnough = (x, z, min = 1.5) => {
      for (const p of this.treePositions) {
        const dx = p.x - x, dz = p.z - z;
        if (dx * dx + dz * dz < min * min) return false;
      }
      return true;
    };

    const addTree = (x, z, forceKind = null) => {
      if (reject(x, z) || !farEnough(x, z, 1.55)) return false;
      let kind = forceKind || (rng() < 0.68 ? 'pine' : 'oak');
      if (kind === 'pine' && this.pineCount >= this.MAX_PINES) kind = 'oak';
      if (kind === 'oak' && this.oakCount >= this.MAX_OAKS) kind = 'pine';
      if (kind === 'pine' && this.pineCount >= this.MAX_PINES) return false;
      if (kind === 'oak' && this.oakCount >= this.MAX_OAKS) return false;
      const scale = 0.82 + rng() * 0.5;
      const rot = rng() * Math.PI * 2;
      const y = terrainHeightAt(x, z);
      const handle = {
        kind, x, z, y, scale, rot,
        idx: kind === 'pine' ? this.pineCount++ : this.oakCount++,
        trunkColor: this.trunkPalette[Math.floor(rng() * this.trunkPalette.length)],
        leafColor: kind === 'pine'
          ? this.pinePalette[Math.floor(rng() * this.pinePalette.length)]
          : this.oakPalette[Math.floor(rng() * this.oakPalette.length)],
        layerTint: [0.9 + rng() * 0.2, 0.9 + rng() * 0.2, 0.9 + rng() * 0.2],
        alive: true, shrink: 1,
      };
      this.trees.push(handle);
      this.treePositions.push({ x, z });
      this.updateTree(handle);
      return true;
    };
    this._addTreeAt = addTree;

    // Hand-placed groves (including the timber stand beside the player's keep)
    const clusters = [
      [-17.4, 15.4, 5], [-34.5, 13.0, 5], [-40, 10.5, 4], [-10, 15, 4], [10.5, 10, 5],
      [-12, -12, 5], [-35, -15.5, 5], [11, -18, 5], [-23, -16, 5], [16, 14, 4],
      [-2, 27, 6], [-42, 21, 4], [34, 9, 5], [9, 23, 4], [33, -24, 5], [36, -1.5, 4],
      [-44, -26, 4], [22, 22, 4], [-9, -25, 5], [41, -17, 4],
    ];
    for (const [cx, cz, n] of clusters) {
      let placed = 0, tries = 0;
      while (placed < n && tries < 40) {
        tries++;
        const a = rng() * 6.283, rr = Math.sqrt(rng()) * 3.9;
        const x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
        if (addTree(x, z, rng() < 0.62 ? 'pine' : 'oak')) placed++;
      }
    }
    // Extra wild forest scatter across the outskirts
    let tries = 0;
    while (this.pineCount + this.oakCount < 190 && tries < 5000) {
      tries++;
      const x = -55 + rng() * 106;
      const z = -47 + rng() * 91;
      const n = Math.sin(x * 0.19 + 1.2) * Math.cos(z * 0.17 - 0.4) + Math.sin(x * 0.07 + z * 0.09);
      const r = Math.hypot(x, z);
      if (n < 0.15 && r < 46) continue;
      addTree(x, z, rng() < 0.7 ? 'pine' : 'oak');
    }

    // Sort handles by position for easy nearest-tree search
    this.treePositions = this.trees.map(t => ({ x: t.x, z: t.z }));
  }

  updateTree(handle) {
    if (!handle.alive) { this.hideTree(handle); return; }
    const s = handle.scale * handle.shrink;
    const { x, z, y, rot, idx } = handle;
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot);
    const yAxis = new THREE.Vector3(0, 1, 0);
    const cTmp = new THREE.Color();
    if (handle.kind === 'pine') {
      const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(s, s, s));
      this.pineTrunks.setMatrixAt(idx, m);
      this.pineTrunks.setColorAt(idx, cTmp.setHex(handle.trunkColor));
      this.pineTrunks.instanceMatrix.needsUpdate = true;
      if (this.pineTrunks.instanceColor) this.pineTrunks.instanceColor.needsUpdate = true;
      const specs = [
        { y: 2.25, r: 1.02, h: 1.0 },
        { y: 3.35, r: 0.8, h: 0.9 },
        { y: 4.28, r: 0.58, h: 0.8 },
      ];
      for (let l = 0; l < 3; l++) {
        const sp = specs[l];
        const lm = new THREE.Matrix4().compose(
          new THREE.Vector3(x, y + sp.y * s, z), q,
          new THREE.Vector3(s * sp.r, s * sp.h, s * sp.r)
        );
        this.pineFoliage[l].setMatrixAt(idx, lm);
        this.pineFoliage[l].setColorAt(idx, cTmp.setHex(handle.leafColor).multiplyScalar(handle.layerTint[l]));
        this.pineFoliage[l].instanceMatrix.needsUpdate = true;
        if (this.pineFoliage[l].instanceColor) this.pineFoliage[l].instanceColor.needsUpdate = true;
      }
    } else {
      const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(s, s, s));
      this.oakTrunks.setMatrixAt(idx, m);
      this.oakTrunks.setColorAt(idx, cTmp.setHex(handle.trunkColor));
      this.oakTrunks.instanceMatrix.needsUpdate = true;
      if (this.oakTrunks.instanceColor) this.oakTrunks.instanceColor.needsUpdate = true;
      const main = new THREE.Matrix4().compose(
        new THREE.Vector3(x, y + 3.55 * s, z), q, new THREE.Vector3(s * 1.08, s * 0.95, s * 1.08));
      this.oakFoliage[0].setMatrixAt(idx, main);
      this.oakFoliage[0].setColorAt(idx, cTmp.setHex(handle.leafColor));
      this.oakFoliage[0].instanceMatrix.needsUpdate = true;
      if (this.oakFoliage[0].instanceColor) this.oakFoliage[0].instanceColor.needsUpdate = true;
      // side canopy offset in local space
      const off = new THREE.Vector3(0.85, 0, 0.3).applyQuaternion(q).multiplyScalar(s);
      const side = new THREE.Matrix4().compose(
        new THREE.Vector3(x + off.x, y + 2.85 * s, z + off.z), q, new THREE.Vector3(s * 0.7, s * 0.64, s * 0.7));
      this.oakFoliage[1].setMatrixAt(idx, side);
      this.oakFoliage[1].setColorAt(idx, cTmp.setHex(handle.leafColor).multiplyScalar(1.08));
      this.oakFoliage[1].instanceMatrix.needsUpdate = true;
      if (this.oakFoliage[1].instanceColor) this.oakFoliage[1].instanceColor.needsUpdate = true;
    }
  }

  hideTree(handle) {
    handle.alive = false;
    const zero = new THREE.Matrix4().makeTranslation(0, -200, 0).multiply(new THREE.Matrix4().makeScale(0, 0, 0));
    const idx = handle.idx;
    if (handle.kind === 'pine') {
      this.pineTrunks.setMatrixAt(idx, zero);
      this.pineTrunks.instanceMatrix.needsUpdate = true;
      for (const f of this.pineFoliage) { f.setMatrixAt(idx, zero); f.instanceMatrix.needsUpdate = true; }
    } else {
      this.oakTrunks.setMatrixAt(idx, zero);
      this.oakTrunks.instanceMatrix.needsUpdate = true;
      for (const f of this.oakFoliage) { f.setMatrixAt(idx, zero); f.instanceMatrix.needsUpdate = true; }
    }
  }

  setTreeShrink(handle, ratio) {
    handle.shrink = 0.72 + 0.28 * clamp(ratio, 0, 1);
    this.updateTree(handle);
  }

  // ------------------------------------------------------------ ground cover
  _buildGroundCover() {
    const rng = this.rng;
    const grassGeo = new THREE.ConeGeometry(0.11, 0.62, 3);
    grassGeo.translate(0, 0.28, 0);
    const grassMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true });
    const COUNT = 1000;
    const grass = new THREE.InstancedMesh(grassGeo, grassMat, COUNT);
    grass.receiveShadow = true;
    grass.castShadow = false;
    grass.frustumCulled = false;
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const greens = [0x5e8a3c, 0x6f9a43, 0x7fa54a, 0x557f37, 0x91a852, 0x86a24a];
    let n = 0, tries = 0;
    while (n < COUNT && tries < 9000) {
      tries++;
      const x = -56 + rng() * 112, z = -48 + rng() * 98;
      if (distToPolyline(x, z, ROAD) < 2.2) continue;
      if (distToPolyline(x, z, MINE_ROAD) < 1.8) continue;
      if (dist2(x, z, PLAYER_BASE) < 6.6 || dist2(x, z, ENEMY_BASE) < 7.6) continue;
      if (dist2(x, z, GOLD_MINE_POS) < 4.6 || dist2(x, z, OUTPOST_POS) < 3.2) continue;
      if (Math.sqrt(x * x * 0.82 + z * z * 1.02) > 63) continue;
      const s = 0.65 + rng() * 0.9;
      dummy.position.set(x, terrainHeightAt(x, z) + 0.02, z);
      dummy.rotation.set((rng() - 0.5) * 0.25, rng() * 6.28, (rng() - 0.5) * 0.25);
      dummy.scale.set(s, s * (0.8 + rng() * 0.6), s);
      dummy.updateMatrix();
      grass.setMatrixAt(n, dummy.matrix);
      grass.setColorAt(n, col.setHex(greens[Math.floor(rng() * greens.length)]).multiplyScalar(0.9 + rng() * 0.25));
      n++;
    }
    grass.count = n;
    grass.instanceMatrix.needsUpdate = true;
    if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
    this.scene.add(grass);

    // Tiny wildflowers for colour
    const flowerGeo = new THREE.IcosahedronGeometry(0.095, 0);
    const flowerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, flatShading: true });
    const FCOUNT = 130;
    const flowers = new THREE.InstancedMesh(flowerGeo, flowerMat, FCOUNT);
    flowers.frustumCulled = false;
    const petalCols = [0xfff3c8, 0xffe07a, 0xe7b2ef, 0xf29c8a, 0xa9d2ff, 0xffffff];
    let fn = 0; tries = 0;
    while (fn < FCOUNT && tries < 3000) {
      tries++;
      const x = -42 + rng() * 84, z = -34 + rng() * 70;
      if (distToPolyline(x, z, ROAD) < 2.4) continue;
      if (distToPolyline(x, z, MINE_ROAD) < 2.0) continue;
      if (dist2(x, z, PLAYER_BASE) < 4.6 || dist2(x, z, ENEMY_BASE) < 6.4) continue;
      if (dist2(x, z, GOLD_MINE_POS) < 4.0) continue;
      const s = 0.75 + rng() * 0.75;
      dummy.position.set(x, terrainHeightAt(x, z) + 0.46 * s, z);
      dummy.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      flowers.setMatrixAt(fn, dummy.matrix);
      flowers.setColorAt(fn, col.setHex(petalCols[Math.floor(rng() * petalCols.length)]));
      fn++;
    }
    flowers.count = fn;
    flowers.instanceMatrix.needsUpdate = true;
    if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
    this.scene.add(flowers);
  }

  // ---------------------------------------------------------------- rocks
  _buildRocks() {
    const rng = this.rng;
    const geo = new THREE.DodecahedronGeometry(1, 0);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true });
    const COUNT = 85;
    const rocks = new THREE.InstancedMesh(geo, mat, COUNT);
    rocks.castShadow = true; rocks.receiveShadow = true; rocks.frustumCulled = false;
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const greys = [0x77766e, 0x8b887d, 0x676a66, 0x9a9588, 0x70736f, 0x817d74];
    let n = 0, tries = 0;
    while (n < COUNT && tries < 2000) {
      tries++;
      const x = -54 + rng() * 108, z = -46 + rng() * 94;
      const e = Math.sqrt(x * x * 0.82 + z * z * 1.02);
      if (e < 24) continue;
      if (distToPolyline(x, z, ROAD) < 3.4 || distToPolyline(x, z, MINE_ROAD) < 3.0) continue;
      if (dist2(x, z, PLAYER_BASE) < 14 || dist2(x, z, ENEMY_BASE) < 15) continue;
      if (dist2(x, z, GOLD_MINE_POS) < 6.5 || dist2(x, z, OUTPOST_POS) < 4.5) continue;
      const big = rng() < 0.16;
      const s = big ? 1.5 + rng() * 1.6 : 0.35 + rng() * 0.7;
      dummy.position.set(x, terrainHeightAt(x, z) + s * 0.28, z);
      dummy.rotation.set(rng() * 3, rng() * 6, rng() * 3);
      dummy.scale.set(s * (0.9 + rng() * 0.6), s * (0.55 + rng() * 0.4), s * (0.9 + rng() * 0.5));
      dummy.updateMatrix();
      rocks.setMatrixAt(n, dummy.matrix);
      rocks.setColorAt(n, col.setHex(greys[Math.floor(rng() * greys.length)]));
      n++;
    }
    rocks.count = n;
    rocks.instanceMatrix.needsUpdate = true;
    if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
    this.scene.add(rocks);
  }

  // --------------------------------------------------- outpost camp & banner
  _makeFire(x, z, scale = 1, color = 0xff8a2a) {
    const y = terrainHeightAt(x, z);
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x7c7870, roughness: 1, flatShading: true });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22 * scale, 0), stoneMat);
      s.position.set(Math.cos(a) * 0.62 * scale, 0.1 * scale, Math.sin(a) * 0.62 * scale);
      s.rotation.set(i, i * 2, 0);
      s.scale.y = 0.7;
      g.add(s);
    }
    const logMat = new THREE.MeshStandardMaterial({ color: 0x3d2a1a, roughness: 1 });
    for (let i = 0; i < 3; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * scale, 0.11 * scale, 1.15 * scale, 5), logMat);
      log.rotation.z = Math.PI / 2 - 0.15;
      log.rotation.y = (i / 3) * Math.PI;
      log.position.y = 0.2 * scale;
      g.add(log);
    }
    const flames = new THREE.Group();
    const f1Mat = new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.92, fog: false });
    const f2Mat = new THREE.MeshBasicMaterial({ color: 0xffd35a, transparent: true, opacity: 0.95, fog: false });
    const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.42 * scale, 1.25 * scale, 6), f1Mat);
    f1.position.y = 0.85 * scale; flames.add(f1);
    const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.25 * scale, 0.86 * scale, 5), f2Mat);
    f2.position.set(0.08 * scale, 0.72 * scale, 0.05 * scale); flames.add(f2);
    const f3 = new THREE.Mesh(new THREE.ConeGeometry(0.2 * scale, 0.7 * scale, 5), f1Mat);
    f3.position.set(-0.16 * scale, 0.66 * scale, -0.08 * scale); flames.add(f3);
    g.add(flames);
    this.scene.add(g);
    this.fires.push({ group: g, flames, x, y, z, scale, phase: rng0(x * 13.7 + z), color });
    return g;
  }

  _buildCampDecor() {
    // Ruined waystone and a Blackfang campfire at the valley outpost
    const ox = 2.35, oz = 3.75;
    this.campfire = this._makeFire(ox, oz, 1.0);
    // Banner pole
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x4a3624, roughness: 1 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 4.6, 6), poleMat);
    const py = terrainHeightAt(-0.3, 3.5);
    pole.position.set(-0.3, py + 2.3, 3.5);
    pole.castShadow = true;
    this.scene.add(pole);
    const bannerTex = makeBannerTexture('horde');
    const bMat = new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.9, side: THREE.DoubleSide });
    const banner = new THREE.Mesh(makeClothGeometry(1.15, 2.4), bMat);
    banner.position.set(-0.24, py + 3.3, 3.5);
    banner.rotation.y = -0.5;
    banner.userData.phase = 1.3;
    banner.castShadow = true;
    this.scene.add(banner);
    this.flags.push(banner);

    // Broken waystone pillar (landmark)
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8d8a80, roughness: 1, flatShading: true });
    const stoneMat2 = new THREE.MeshStandardMaterial({ color: 0x74736d, roughness: 1, flatShading: true });
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.85, 3.4, 6), stoneMat);
    const py2 = terrainHeightAt(-2.7, 4.0);
    pillar.position.set(-2.7, py2 + 1.55, 4.0);
    pillar.rotation.z = 0.09;
    pillar.castShadow = true; pillar.receiveShadow = true;
    this.scene.add(pillar);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.32, 1.65), stoneMat2);
    cap.position.set(-2.7, py2 + 3.3, 4.0); cap.rotation.y = 0.4; cap.rotation.z = 0.09; cap.castShadow = true;
    this.scene.add(cap);
    // Supply crates near the camp
    const crateMat = new THREE.MeshStandardMaterial({ color: 0x7a5a35, roughness: 1 });
    for (const [cx, cz, s, r] of [[1.0, 4.2, 0.75, 0.3], [1.75, 4.55, 0.55, 0.9], [-1.4, 2.9, 0.6, 0.5]]) {
      const crate = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), crateMat);
      crate.position.set(cx, terrainHeightAt(cx, cz) + s * 0.5, cz);
      crate.rotation.y = r; crate.castShadow = true; crate.receiveShadow = true;
      this.scene.add(crate);
    }
  }

  // --------------------------------------------------------------- clouds
  _buildClouds() {
    const rng = this.rng;
    const mat = new THREE.MeshBasicMaterial({ color: 0xfff4e2, transparent: true, opacity: 0.82, fog: false, depthWrite: false });
    const mat2 = new THREE.MeshBasicMaterial({ color: 0xd9e6f6, transparent: true, opacity: 0.65, fog: false, depthWrite: false });
    const geo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < 11; i++) {
      const g = new THREE.Group();
      const parts = 3 + Math.floor(rng() * 3);
      for (let p = 0; p < parts; p++) {
        const m = new THREE.Mesh(geo, p % 2 ? mat : mat2);
        const s = 0.9 + rng() * 0.9;
        m.scale.set(s * (1.5 + rng() * 0.8), s * (0.45 + rng() * 0.25), s * 0.85);
        m.position.set((p - parts / 2) * 2.6 + rng() * 1.5, rng() * 0.5, (rng() - 0.5) * 2.4);
        g.add(m);
      }
      const a = (i / 11) * Math.PI * 2 + rng() * 0.4;
      const r = 68 + rng() * 46;
      g.position.set(Math.cos(a) * r, 30 + rng() * 22, Math.sin(a) * r);
      g.scale.setScalar(1.5 + rng() * 1.7);
      g.renderOrder = -5;
      g.userData.speed = 0.25 + rng() * 0.35;
      this.scene.add(g);
      this.clouds.push(g);
    }
  }

  // ---------------------------------------------------------------- update
  update(dt, time, camera, target) {
    this.time = time;
    if (camera) this.sky.position.copy(camera.position);
    for (const f of this.flags) animateCloth(f, time, 0.2, 3.6);
    for (const fire of this.fires) {
      const k = 0.86 + Math.sin(time * 9 + fire.phase) * 0.1 + Math.sin(time * 15.3 + fire.phase * 2) * 0.06;
      fire.flames.scale.set(1 + Math.sin(time * 7 + fire.phase) * 0.08, k, 1 + Math.cos(time * 8 + fire.phase) * 0.08);
      fire.flames.rotation.y = time * 0.8;
    }
    for (const c of this.clouds) {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 135) c.position.x = -135;
    }
    if (target) {
      this.sunTarget.position.set(target.x, 0, target.z);
      this.sunTarget.updateMatrixWorld();
      this.sun.position.copy(this.sunTarget.position).add(this.sunOffset);
      this.fill.position.set(target.x + 32, 22, target.z - 26);
      this.fill.target.position.set(target.x, 0, target.z);
      this.fill.target.updateMatrixWorld();
    }
  }
}

// deterministic pseudo random from a seed number
function rng0(seed) {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// ---------------------------------------------------------------------------
// Canvas-drawn heraldry (used for banners & flags)
// ---------------------------------------------------------------------------
let _allianceTex = null, _hordeTex = null;
export function makeBannerTexture(faction) {
  if (faction === 'alliance' && _allianceTex) return _allianceTex;
  if (faction === 'horde' && _hordeTex) return _hordeTex;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 192;
  const g = c.getContext('2d');
  const alliance = faction === 'alliance';
  const grad = g.createLinearGradient(0, 0, 0, 192);
  if (alliance) { grad.addColorStop(0, '#2d6fb8'); grad.addColorStop(0.55, '#1f4f8f'); grad.addColorStop(1, '#173a6e'); }
  else { grad.addColorStop(0, '#9c2420'); grad.addColorStop(0.6, '#741714'); grad.addColorStop(1, '#4a0e0d'); }
  g.fillStyle = grad; g.fillRect(0, 0, 128, 192);
  // cloth shading stripes
  g.globalAlpha = 0.12;
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? '#000' : '#fff';
    g.fillRect(0, i * 24, 128, 10);
  }
  g.globalAlpha = 1;
  // borders
  g.strokeStyle = alliance ? '#f0c35a' : '#c9b28a';
  g.lineWidth = 7; g.strokeRect(7, 7, 114, 178);
  g.strokeStyle = alliance ? '#8a6425' : '#4a2a18';
  g.lineWidth = 2; g.strokeRect(14, 14, 100, 164);
  g.fillStyle = alliance ? '#f0c35a' : '#c9b28a';
  // swallow-tail bottom notch
  g.beginPath(); g.moveTo(0, 192); g.lineTo(64, 158); g.lineTo(128, 192); g.closePath(); g.fill();
  if (alliance) {
    // Crown & sunburst crest
    g.save(); g.translate(64, 86);
    g.strokeStyle = '#f6d47a'; g.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      g.save(); g.rotate((i / 12) * Math.PI * 2);
      g.beginPath(); g.moveTo(0, -34); g.lineTo(0, -48); g.stroke(); g.restore();
    }
    g.fillStyle = '#f4cd66'; g.strokeStyle = '#7a5418'; g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-30, 6); g.lineTo(-38, -22); g.lineTo(-17, -8); g.lineTo(0, -32);
    g.lineTo(17, -8); g.lineTo(38, -22); g.lineTo(30, 6); g.closePath();
    g.fill(); g.stroke();
    g.fillStyle = '#f9e08f'; g.fillRect(-31, 6, 62, 10); g.strokeRect(-31, 6, 62, 10);
    // shield
    g.fillStyle = '#e9eef5'; g.strokeStyle = '#7a5418'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(-22, 18); g.lineTo(22, 18); g.lineTo(22, 34); g.quadraticCurveTo(20, 54, 0, 64); g.quadraticCurveTo(-20, 54, -22, 34); g.closePath();
    g.fill(); g.stroke();
    g.fillStyle = '#1f4f8f'; g.beginPath(); g.moveTo(0, 22); g.lineTo(16, 30); g.lineTo(14, 44); g.quadraticCurveTo(10, 53, 0, 58); g.quadraticCurveTo(-10, 53, -14, 44); g.lineTo(-16, 30); g.closePath(); g.fill();
    g.fillStyle = '#f6d47a'; g.beginPath(); g.moveTo(0, 28); g.lineTo(5, 38); g.lineTo(0, 50); g.lineTo(-5, 38); g.closePath(); g.fill();
    g.restore();
  } else {
    // Horned skull of the Blackfang clan
    g.save(); g.translate(64, 92);
    g.fillStyle = '#2a1d15';
    g.beginPath(); g.moveTo(-36, -16); g.quadraticCurveTo(-66, -26, -58, -58); g.quadraticCurveTo(-46, -36, -26, -34); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(36, -16); g.quadraticCurveTo(66, -26, 58, -58); g.quadraticCurveTo(46, -36, 26, -34); g.closePath(); g.fill();
    g.fillStyle = '#e8dcc3'; g.strokeStyle = '#3a2a1c'; g.lineWidth = 3;
    g.beginPath(); g.ellipse(0, -8, 32, 30, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-22, 12); g.lineTo(22, 12); g.lineTo(16, 40); g.lineTo(-16, 40); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#7a1613';
    g.beginPath(); g.ellipse(-13, -9, 8, 9, 0.3, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(13, -9, 8, 9, -0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffb347';
    g.beginPath(); g.ellipse(-13, -8, 2.6, 2.6, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(13, -8, 2.6, 2.6, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2a1d15';
    g.beginPath(); g.moveTo(0, 0); g.lineTo(-5, 10); g.lineTo(5, 10); g.closePath(); g.fill();
    g.fillRect(-12, 24, 4, 14); g.fillRect(-2, 24, 4, 14); g.fillRect(8, 24, 4, 14);
    g.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (alliance) _allianceTex = tex; else _hordeTex = tex;
  return tex;
}
