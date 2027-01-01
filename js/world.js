// Terrain, navigation grid (A*), environmental set dressing and visual effects.
import * as THREE from './vendor/three.module.min.js';
import { MAP, terrainHeight, MINERAL_FIELDS, GEYSERS, COLORS, smoothstep } from './config.js';

// ------------------------------------------------------------------ deterministic RNG
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ------------------------------------------------------------------ navigation grid
const SQRT2 = Math.SQRT2;
export class Grid {
  constructor() {
    this.n = MAP.gridN;
    this.cell = MAP.cell;
    this.half = MAP.half;
    this.blocked = new Uint8Array(this.n * this.n);
    this.dynamic = new Uint8Array(this.n * this.n);
    this._initBoundary();
    this._g = new Float32Array(this.n * this.n);
    this._f = new Float32Array(this.n * this.n);
    this._came = new Int32Array(this.n * this.n);
    this._state = new Uint8Array(this.n * this.n);
    this._heap = new Int32Array(this.n * this.n * 2);
  }

  _initBoundary() {
    const lim = MAP.playable;
    for (let iz = 0; iz < this.n; iz++) {
      for (let ix = 0; ix < this.n; ix++) {
        const x = -this.half + (ix + 0.5) * this.cell;
        const z = -this.half + (iz + 0.5) * this.cell;
        if (Math.abs(x) > lim || Math.abs(z) > lim) this.blocked[iz * this.n + ix] = 1;
      }
    }
  }

  ix(x) { return Math.floor((x + this.half) / this.cell); }
  iz(z) { return Math.floor((z + this.half) / this.cell); }
  inBounds(i, j) { return i >= 0 && j >= 0 && i < this.n && j < this.n; }
  centerX(i) { return -this.half + (i + 0.5) * this.cell; }
  centerZ(j) { return -this.half + (j + 0.5) * this.cell; }

  isBlockedCell(i, j) {
    if (!this.inBounds(i, j)) return true;
    const k = j * this.n + i;
    return !!(this.blocked[k] || this.dynamic[k]);
  }
  isBlockedAt(x, z) {
    return this.isBlockedCell(this.ix(x), this.iz(z));
  }
  isStaticAt(x, z) {
    const i = this.ix(x), j = this.iz(z);
    return !this.inBounds(i, j) || !!this.blocked[j * this.n + i];
  }

  blockCircle(x, z, r) {
    const c0 = Math.max(0, this.ix(x - r - 0.2)), c1 = Math.min(this.n - 1, this.ix(x + r + 0.2));
    const r0 = Math.max(0, this.iz(z - r - 0.2)), r1 = Math.min(this.n - 1, this.iz(z + r + 0.2));
    for (let j = r0; j <= r1; j++) {
      for (let i = c0; i <= c1; i++) {
        const dx = this.centerX(i) - x, dz = this.centerZ(j) - z;
        if (dx * dx + dz * dz <= (r + 0.28) ** 2) this.blocked[j * this.n + i] = 1;
      }
    }
  }

  unblockCircle(x, z, r) {
    const lim = MAP.playable;
    const c0 = Math.max(0, this.ix(x - r - 0.2)), c1 = Math.min(this.n - 1, this.ix(x + r + 0.2));
    const r0 = Math.max(0, this.iz(z - r - 0.2)), r1 = Math.min(this.n - 1, this.iz(z + r + 0.2));
    for (let j = r0; j <= r1; j++) {
      for (let i = c0; i <= c1; i++) {
        const dx = this.centerX(i) - x, dz = this.centerZ(j) - z;
        if (dx * dx + dz * dz > (r + 0.28) ** 2) continue;
        const px = this.centerX(i), pz = this.centerZ(j);
        this.blocked[j * this.n + i] = (Math.abs(px) > lim || Math.abs(pz) > lim) ? 1 : 0;
      }
    }
  }

  blockRectStatic(cx, cz, w, d) { this._rect(cx, cz, w, d, (i, j) => { this.blocked[j * this.n + i] = 1; }); }
  setDynamicRect(cx, cz, w, d, on) { this._rect(cx, cz, w, d, (i, j) => { this.dynamic[j * this.n + i] = on ? 1 : 0; }); }
  _rect(cx, cz, w, d, cb) {
    const hw = w / 2 + 0.22, hd = d / 2 + 0.22;
    const c0 = Math.max(0, this.ix(cx - hw)), c1 = Math.min(this.n - 1, this.ix(cx + hw));
    const r0 = Math.max(0, this.iz(cz - hd)), r1 = Math.min(this.n - 1, this.iz(cz + hd));
    for (let j = r0; j <= r1; j++) {
      const z = this.centerZ(j);
      if (Math.abs(z - cz) > hd) continue;
      for (let i = c0; i <= c1; i++) {
        const x = this.centerX(i);
        if (Math.abs(x - cx) > hw) continue;
        cb(i, j);
      }
    }
  }

  rectFree(cx, cz, w, d) {
    const hw = w / 2 + 0.22, hd = d / 2 + 0.22;
    const c0 = this.ix(cx - hw), c1 = this.ix(cx + hw), r0 = this.iz(cz - hd), r1 = this.iz(cz + hd);
    for (let j = r0; j <= r1; j++) {
      for (let i = c0; i <= c1; i++) {
        if (this.isBlockedCell(i, j)) return false;
      }
    }
    return true;
  }

  // nearest unblocked cell center, searching outward by rings
  nearestOpen(x, z, maxR = 12) {
    let ci = Math.max(0, Math.min(this.n - 1, this.ix(x)));
    let cj = Math.max(0, Math.min(this.n - 1, this.iz(z)));
    if (!this.isBlockedCell(ci, cj)) return { i: ci, j: cj, x: this.centerX(ci), z: this.centerZ(cj) };
    let best = null, bestD = Infinity;
    for (let r = 1; r <= maxR; r++) {
      for (let dj = -r; dj <= r; dj++) {
        for (let di = -r; di <= r; di++) {
          if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
          const i = ci + di, j = cj + dj;
          if (this.isBlockedCell(i, j)) continue;
          const px = this.centerX(i), pz = this.centerZ(j);
          const dd = (px - x) ** 2 + (pz - z) ** 2;
          if (dd < bestD) { bestD = dd; best = { i, j, x: px, z: pz }; }
        }
      }
      if (best) return best;
    }
    return null;
  }

  lineClear(x1, z1, x2, z2, margin = 0.32) {
    const dx = x2 - x1, dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) return !this.isBlockedAt(x1, z1);
    const nx = -dz / len * margin, nz = dx / len * margin;
    const steps = Math.ceil(len / 0.45);
    for (let s = 1; s <= steps; s++) {
      const t = s / steps, x = x1 + dx * t, z = z1 + dz * t;
      if (this.isBlockedAt(x, z) || (margin > 0 && (this.isBlockedAt(x + nx, z + nz) || this.isBlockedAt(x - nx, z - nz)))) return false;
    }
    return true;
  }

  findPath(sx, sz, gx, gz, smooth = true) {
    const start = this.nearestOpen(sx, sz, 8);
    const goal = this.nearestOpen(gx, gz, 14);
    if (!start || !goal) return [];
    const N = this.n;
    const sIdx = start.j * N + start.i, gIdx = goal.j * N + goal.i;
    if (sIdx === gIdx) return [{ x: goal.x, z: goal.z }];
    const g = this._g, f = this._f, came = this._came, state = this._state, heap = this._heap;
    g.fill(Infinity); f.fill(Infinity); came.fill(-1); state.fill(0);
    let heapSize = 0;
    const push = (idx) => {
      let k = heapSize++;
      heap[k] = idx;
      while (k > 0) {
        const p = (k - 1) >> 1;
        if (f[heap[p]] <= f[heap[k]]) break;
        const t = heap[p]; heap[p] = heap[k]; heap[k] = t; k = p;
      }
    };
    const pop = () => {
      const top = heap[0];
      heap[0] = heap[--heapSize];
      let k = 0;
      for (;;) {
        const l = k * 2 + 1, r = l + 1;
        let m = k;
        if (l < heapSize && f[heap[l]] < f[heap[m]]) m = l;
        if (r < heapSize && f[heap[r]] < f[heap[m]]) m = r;
        if (m === k) break;
        const t = heap[m]; heap[m] = heap[k]; heap[k] = t; k = m;
      }
      return top;
    };
    const h = (i, j) => {
      const dx = Math.abs(i - goal.i), dz = Math.abs(j - goal.j);
      return (dx + dz) + (SQRT2 - 2) * Math.min(dx, dz);
    };
    g[sIdx] = 0; f[sIdx] = h(start.i, start.j); push(sIdx);
    const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, SQRT2], [1, -1, SQRT2], [-1, 1, SQRT2], [-1, -1, SQRT2]];
    let found = false, iter = 0;
    while (heapSize > 0 && iter++ < 12000) {
      const cur = pop();
      if (state[cur] === 2) continue;
      state[cur] = 2;
      if (cur === gIdx) { found = true; break; }
      const ci = cur % N, cj = (cur / N) | 0;
      for (const [di, dj, cost] of dirs) {
        const ni = ci + di, nj = cj + dj;
        if (this.isBlockedCell(ni, nj)) continue;
        if (di && dj && (this.isBlockedCell(ci + di, cj) || this.isBlockedCell(ci, cj + dj))) continue;
        const nIdx = nj * N + ni;
        if (state[nIdx] === 2) continue;
        const ng = g[cur] + cost;
        if (ng < g[nIdx]) {
          g[nIdx] = ng; f[nIdx] = ng + h(ni, nj) * 1.001; came[nIdx] = cur;
          push(nIdx);
        }
      }
    }
    if (!found) return [];
    const cells = [];
    for (let c = gIdx; c !== -1; c = came[c]) { cells.push(c); if (c === sIdx) break; }
    cells.reverse();
    let pts = cells.map((c) => ({ x: this.centerX(c % N), z: this.centerZ((c / N) | 0) }));
    if (smooth) {
      const out = [];
      let anchorX = sx, anchorZ = sz, idx = 0;
      while (idx < pts.length) {
        let far = idx;
        for (let j = pts.length - 1; j > idx; j--) {
          if (this.lineClear(anchorX, anchorZ, pts[j].x, pts[j].z, 0.3)) { far = j; break; }
        }
        out.push(pts[far]);
        anchorX = pts[far].x; anchorZ = pts[far].z;
        idx = far + 1;
      }
      pts = out;
    }
    // drop the first node if it is the cell we already stand in
    if (pts.length && Math.hypot(pts[0].x - sx, pts[0].z - sz) < 1.15) pts.shift();
    return pts;
  }
}

// ------------------------------------------------------------------ terrain color & texture
function terrainColor(x, z, h, out) {
  // base alien steppe
  const n1 = Math.sin(x * 0.17 + 1.3) * Math.cos(z * 0.13 - 0.7);
  const n2 = Math.sin(x * 0.43 + z * 0.31) * 0.5 + 0.5;
  const n3 = Math.sin((x - z) * 0.71 + 0.4) * Math.cos((x + z) * 0.57);
  const low = [0.20, 0.305, 0.295], mid = [0.335, 0.385, 0.30], sand = [0.49, 0.415, 0.295], rock = [0.37, 0.345, 0.39], high = [0.47, 0.465, 0.52];
  let r = low[0] + (mid[0] - low[0]) * n2, g = low[1] + (mid[1] - low[1]) * n2, b = low[2] + (mid[2] - low[2]) * n2;
  const sandy = smoothstep(0.25, 0.75, n1 * 0.5 + 0.5 + n3 * 0.12) * (1 - smoothstep(1.2, 4.5, h));
  r += (sand[0] - r) * sandy * 0.55; g += (sand[1] - g) * sandy * 0.55; b += (sand[2] - b) * sandy * 0.55;
  // high ground turns to volcanic stone
  const rocky = smoothstep(1.3, 6.8, h);
  r += (rock[0] - r) * rocky; g += (rock[1] - g) * rocky; b += (rock[2] - b) * rocky;
  const peak = smoothstep(6.5, 11.5, h);
  r += (high[0] - r) * peak; g += (high[1] - g) * peak; b += (high[2] - b) * peak;
  // subtle warm mineral staining near bases
  const pbase = 1 - smoothstep(14, 26, Math.hypot(x + 38, z - 36));
  const ebase = 1 - smoothstep(16, 30, Math.hypot(x - 38, z + 34));
  r += pbase * 0.01; g += pbase * 0.025; b += pbase * 0.05;
  r += ebase * 0.08; g -= ebase * 0.025; b += ebase * 0.02;
  const shade = 0.9 + n3 * 0.09 + (n2 - 0.5) * 0.1;
  out[0] = Math.max(0, Math.min(1, r * shade));
  out[1] = Math.max(0, Math.min(1, g * shade));
  out[2] = Math.max(0, Math.min(1, b * shade));
}

function makeGroundDetailTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d8d8d8';
  ctx.fillRect(0, 0, 256, 256);
  const rnd = mulberry32(9917);
  const img = ctx.getImageData(0, 0, 256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = 200 + Math.floor(rnd() * 55);
    img.data[i] = n; img.data[i + 1] = n; img.data[i + 2] = n;
  }
  ctx.putImageData(img, 0, 0);
  // speckles and hairline cracks
  for (let i = 0; i < 260; i++) {
    const x = rnd() * 256, y = rnd() * 256, r = rnd() * 2.2 + 0.3;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.12)' : 'rgba(40,40,40,.12)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(30,30,30,.16)'; ctx.lineWidth = 1;
  for (let i = 0; i < 26; i++) {
    let x = rnd() * 256, y = rnd() * 256;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let s = 0; s < 4; s++) { x += (rnd() - 0.5) * 34; y += (rnd() - 0.5) * 34; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeCreepTexture(seed, size = 512) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  ctx.clearRect(0, 0, size, size);
  const cx = size / 2, cy = size / 2;
  // organic blob built from overlapping soft circles
  for (let i = 0; i < 90; i++) {
    const a = rnd() * Math.PI * 2, rr = Math.pow(rnd(), 0.7) * size * 0.33;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    const rad = size * (0.07 + rnd() * 0.11);
    const hue = 270 + rnd() * 32, lig = 14 + rnd() * 13;
    const grad = ctx.createRadialGradient(x, y, rad * 0.15, x, y, rad);
    grad.addColorStop(0, `hsla(${hue},42%,${lig + 5}%,0.55)`);
    grad.addColorStop(1, `hsla(${hue},42%,${lig}%,0)`);
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
  }
  // dark veins
  ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    let a = rnd() * Math.PI * 2, r = size * 0.04;
    let x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    ctx.strokeStyle = `rgba(${40 + rnd() * 30},${10 + rnd() * 15},${50 + rnd() * 30},${0.35 + rnd() * 0.25})`;
    ctx.lineWidth = 1 + rnd() * 3.5;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let s = 0; s < 7; s++) {
      a += (rnd() - 0.5) * 1.1; r += size * 0.035;
      x = cx + Math.cos(a) * r; y = cy + Math.sin(a) * r;
      if (x < 8 || y < 8 || x > size - 8 || y > size - 8) break;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // glowing pustules
  for (let i = 0; i < 22; i++) {
    const a = rnd() * Math.PI * 2, rr = Math.pow(rnd(), 0.8) * size * 0.3;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    const rad = 2 + rnd() * 5;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad * 2.6);
    g.addColorStop(0, 'rgba(255,125,55,.75)'); g.addColorStop(0.4, 'rgba(170,60,110,.3)'); g.addColorStop(1, 'rgba(120,40,90,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad * 2.6, 0, Math.PI * 2); ctx.fill();
  }
  // ensure edges fade out
  const fade = ctx.createRadialGradient(cx, cy, size * 0.35, cx, cy, size * 0.5);
  fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(1, 'rgba(0,0,0,0.85)');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = fade; ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePadTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  const cx = 256, cy = 256;
  ctx.clearRect(0, 0, 512, 512);
  const rnd = mulberry32(4421);
  // dark worn plating disc
  const g = ctx.createRadialGradient(cx, cy, 60, cx, cy, 250);
  g.addColorStop(0, 'rgba(45,60,74,.95)');
  g.addColorStop(0.72, 'rgba(35,48,62,.95)');
  g.addColorStop(0.9, 'rgba(28,38,50,.75)');
  g.addColorStop(1, 'rgba(24,33,44,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, 250, 0, Math.PI * 2); ctx.fill();
  // panel seams
  ctx.strokeStyle = 'rgba(8,14,22,.55)'; ctx.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 80, cy + Math.sin(a) * 80); ctx.lineTo(cx + Math.cos(a) * 238, cy + Math.sin(a) * 238); ctx.stroke();
  }
  for (let rr = 100; rr < 240; rr += 46) {
    ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
  }
  // hazard dashes ring
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    ctx.strokeStyle = i % 2 ? 'rgba(255,178,62,.55)' : 'rgba(90,200,255,.32)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx, cy, 224, a, a + 0.075); ctx.stroke();
  }
  // scuffs
  for (let i = 0; i < 500; i++) {
    const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * 230;
    ctx.fillStyle = `rgba(${rnd() > 0.5 ? '120,150,170' : '10,16,24'},${0.03 + rnd() * 0.05})`;
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 1 + rnd() * 3, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ------------------------------------------------------------------ lighting
export function setupLighting(scene) {
  const hemi = new THREE.HemisphereLight(0xb9d4ff, 0x3a2e26, 1.25);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe2c0, 2.7);
  sun.position.set(-46, 62, 34);
  sun.target.position.set(0, 0, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -72; sun.shadow.camera.right = 72;
  sun.shadow.camera.top = 72; sun.shadow.camera.bottom = -72;
  sun.shadow.camera.near = 5; sun.shadow.camera.far = 190;
  sun.shadow.bias = -0.0007;
  sun.shadow.normalBias = 0.055;
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0x6fa8ff, 0.55);
  fill.position.set(40, 28, -42);
  scene.add(fill);
  const amb = new THREE.AmbientLight(0x3d5578, 0.45);
  scene.add(amb);
  return { hemi, sun, fill, amb };
}

// ------------------------------------------------------------------ environment builder
export function buildEnvironment(scene) {
  const group = new THREE.Group();
  group.name = 'environment';
  scene.add(group);

  // --- terrain mesh
  const segs = 132;
  const geo = new THREE.PlaneGeometry(MAP.size, MAP.size, segs, segs);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const col = [0, 0, 0];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const h = terrainHeight(x, z);
    pos.setY(i, h);
    terrainColor(x, z, h, col);
    colors[i * 3] = col[0]; colors[i * 3 + 1] = col[1]; colors[i * 3 + 2] = col[2];
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true, map: makeGroundDetailTexture(), roughness: 0.97, metalness: 0.02,
  });
  const terrain = new THREE.Mesh(geo, terrainMat);
  terrain.receiveShadow = true;
  terrain.name = 'terrain';
  group.add(terrain);

  // deep underlay so the horizon never shows gaps
  const under = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), new THREE.MeshBasicMaterial({ color: 0x070d15 }));
  under.rotation.x = -Math.PI / 2; under.position.y = -3.5;
  group.add(under);

  // --- base pads & creep
  const padTex = makePadTexture();
  const pad = new THREE.Mesh(
    new THREE.CircleGeometry(16.5, 64),
    new THREE.MeshStandardMaterial({ map: padTex, transparent: true, roughness: 0.85, metalness: 0.25, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(MAP.playerBase.x, MAP.playerBase.y + 0.035, MAP.playerBase.z);
  pad.receiveShadow = true;
  group.add(pad);

  const creepMain = new THREE.Mesh(
    new THREE.PlaneGeometry(52, 52),
    new THREE.MeshStandardMaterial({ map: makeCreepTexture(1337), transparent: true, roughness: 0.82, metalness: 0.05, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  creepMain.rotation.x = -Math.PI / 2;
  creepMain.position.set(MAP.enemyBase.x, MAP.enemyBase.y + 0.035, MAP.enemyBase.z);
  creepMain.receiveShadow = true;
  group.add(creepMain);

  const creepLobe = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 24),
    new THREE.MeshStandardMaterial({ map: makeCreepTexture(881, 256), transparent: true, opacity: 0.85, roughness: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  creepLobe.rotation.x = -Math.PI / 2;
  creepLobe.rotation.z = 0.6;
  creepLobe.position.set(MAP.enemyBase.x - 13, MAP.enemyBase.y + 0.04, MAP.enemyBase.z + 9);
  group.add(creepLobe);
  // a small feral creep patch in the middle valley for atmosphere
  const creepMid = new THREE.Mesh(
    new THREE.PlaneGeometry(15, 15),
    new THREE.MeshStandardMaterial({ map: makeCreepTexture(778, 256), transparent: true, opacity: 0.45, roughness: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  creepMid.rotation.x = -Math.PI / 2;
  creepMid.position.set(16, terrainHeight(16, 3) + 0.05, 3);
  group.add(creepMid);

  // --- environmental instanced dressing
  const rnd = mulberry32(20260101);
  const blockedList = [];
  const resourcePts = [...MINERAL_FIELDS.map((m) => m.pos), ...GEYSERS.map((g) => g.pos)];
  const forbidden = (x, z, pad = 0) => {
    if (Math.hypot(x - MAP.playerBase.x, z - MAP.playerBase.z) < 21 + pad) return true;
    if (Math.hypot(x - MAP.enemyBase.x, z - MAP.enemyBase.z) < 23 + pad) return true;
    if (Math.hypot(x - (-5), z - 5) < 17 + pad) return true;
    for (const [rx, rz] of resourcePts) if (Math.hypot(x - rx, z - rz) < 3.6 + pad) return true;
    // keep the main diagonal corridor mostly clear
    const dx = 38 - (-38), dz = -34 - 36;
    const t = Math.max(0, Math.min(1, ((x + 38) * dx + (z - 36) * dz) / (dx * dx + dz * dz)));
    const px = -38 + dx * t, pz = 36 + dz * t;
    if (Math.hypot(x - px, z - pz) < 4.6 + pad) return true;
    return false;
  };

  // rocks (instanced) — some inside the valley are solid obstacles
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0.08, flatShading: true });
  const rockSpecs = [];
  const addRockCluster = (x, z, radius, count, solid) => {
    if (solid) blockedList.push({ x, z, r: radius });
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * radius * 0.55;
      const px = x + Math.cos(a) * rr, pz = z + Math.sin(a) * rr;
      const s = radius * (0.45 + rnd() * 0.5);
      rockSpecs.push({ x: px, z: pz, s, ry: rnd() * 6.28, rx: (rnd() - 0.5) * 0.7, rz: (rnd() - 0.5) * 0.7, sy: 0.75 + rnd() * 0.6 });
    }
  };
  let tries = 0, clusters = 0;
  while (clusters < 24 && tries++ < 800) {
    const x = (rnd() * 2 - 1) * 52, z = (rnd() * 2 - 1) * 52;
    if (forbidden(x, z, 1.5)) continue;
    const radius = 0.9 + rnd() * 0.9;
    addRockCluster(x, z, radius, 2 + Math.floor(rnd() * 3), true);
    clusters++;
  }
  // mountain rim boulders (non blocking, boundary cells already block)
  for (let i = 0; i < 70; i++) {
    const side = Math.floor(rnd() * 4), t = rnd() * 124 - 62, off = (rnd() > 0.5 ? 1 : -1) * (49 + rnd() * 9);
    const x = side < 2 ? t : off, z = side < 2 ? off : t;
    const s = 1.1 + rnd() * 2.1;
    rockSpecs.push({ x, z, s, ry: rnd() * 6.28, rx: rnd() * 0.5, rz: rnd() * 0.5, sy: 0.8 + rnd() * 0.7 });
  }
  const rockMesh = new THREE.InstancedMesh(rockGeo, rockMat, rockSpecs.length);
  const dummy = new THREE.Object3D();
  const cTmp = new THREE.Color();
  rockSpecs.forEach((r, i) => {
    dummy.position.set(r.x, terrainHeight(r.x, r.z) + r.s * 0.28 * r.sy, r.z);
    dummy.rotation.set(r.rx, r.ry, r.rz);
    dummy.scale.set(r.s, r.s * r.sy, r.s * (0.8 + (i % 5) * 0.07));
    dummy.updateMatrix();
    rockMesh.setMatrixAt(i, dummy.matrix);
    const shade = 0.34 + rnd() * 0.16;
    cTmp.setHSL(0.62 + rnd() * 0.08, 0.1 + rnd() * 0.08, 0.3 + (shade - 0.34));
    rockMesh.setColorAt(i, cTmp);
  });
  rockMesh.castShadow = true; rockMesh.receiveShadow = true;
  rockMesh.instanceMatrix.needsUpdate = true;
  group.add(rockMesh);

  // flora: alien spore trees & glow bulbs (instanced)
  const treePos = [];
  for (let i = 0; i < 150; i++) {
    const x = (rnd() * 2 - 1) * 57, z = (rnd() * 2 - 1) * 57;
    if (Math.abs(x) < 50 && Math.abs(z) < 50 && forbidden(x, z, 0.5)) continue;
    if (forbidden(x, z, -1.5) && (Math.abs(x) < 50 && Math.abs(z) < 50)) continue;
    // trees cluster near edges and beyond the main bases
    if (Math.abs(x) < 44 && Math.abs(z) < 44 && rnd() > 0.28) continue;
    treePos.push({ x, z, s: 0.75 + rnd() * 0.9, hue: rnd(), type: rnd() > 0.5 ? 0 : 1, rot: rnd() * 6.28 });
  }
  const treesA = treePos.filter((t) => t.type === 0), treesB = treePos.filter((t) => t.type === 1);
  // type 0: tall spore tree (trunk, cone cap, glow orb)
  const trunkGeo = new THREE.CylinderGeometry(0.14, 0.3, 2.2, 5);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3d3b3f, roughness: 0.9, flatShading: true });
  const capGeo = new THREE.ConeGeometry(0.95, 1.7, 6);
  const capMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, flatShading: true });
  const orbGeo = new THREE.IcosahedronGeometry(0.27, 0);
  const orbMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const buildTreeInstances = (list, kind) => {
    if (!list.length) return;
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, list.length);
    const caps = new THREE.InstancedMesh(capGeo, capMat, list.length);
    const orbs = new THREE.InstancedMesh(orbGeo, orbMat, list.length);
    list.forEach((t, i) => {
      const y = terrainHeight(t.x, t.z);
      const h = kind === 0 ? 2.05 * t.s : 1.15 * t.s;
      dummy.position.set(t.x, y + h * 0.5, t.z); dummy.rotation.set(kind === 0 ? 0.04 : 0.1, t.rot, 0.06); dummy.scale.set(t.s, kind === 0 ? t.s : t.s * 0.7, t.s); dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);
      if (kind === 0) {
        dummy.position.set(t.x, y + 2.55 * t.s, t.z); dummy.rotation.set(0.05, t.rot, 0.1); dummy.scale.set(t.s * (0.8 + t.hue * 0.5), t.s, t.s * (0.8 + t.hue * 0.5)); dummy.updateMatrix();
        caps.setMatrixAt(i, dummy.matrix);
        cTmp.setHSL(0.48 + t.hue * 0.1, 0.35, 0.25 + t.hue * 0.1); caps.setColorAt(i, cTmp);
        dummy.position.set(t.x, y + 3.45 * t.s, t.z); dummy.scale.setScalar(t.s * 1.05); dummy.updateMatrix();
        orbs.setMatrixAt(i, dummy.matrix);
        cTmp.setHSL(0.52 + t.hue * 0.24, 0.9, 0.62); orbs.setColorAt(i, cTmp);
      } else {
        // glowing puffball mushroom
        dummy.position.set(t.x, y + 1.2 * t.s, t.z); dummy.rotation.set(0, t.rot, 0); dummy.scale.set(t.s * 1.15, t.s * 0.55, t.s * 1.15); dummy.updateMatrix();
        caps.setMatrixAt(i, dummy.matrix);
        cTmp.setHSL(0.76 + t.hue * 0.12, 0.4, 0.32 + t.hue * 0.12); caps.setColorAt(i, cTmp);
        dummy.position.set(t.x, y + 1.5 * t.s, t.z); dummy.scale.setScalar(t.s * 0.7); dummy.updateMatrix();
        orbs.setMatrixAt(i, dummy.matrix);
        cTmp.setHSL(0.8 + t.hue * 0.12, 0.85, 0.6); orbs.setColorAt(i, cTmp);
      }
    });
    for (const m of [trunks, caps, orbs]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; group.add(m); }
    trunks.castShadow = true; caps.castShadow = true;
  };
  buildTreeInstances(treesA, 0);
  buildTreeInstances(treesB, 1);

  // small crystal shards sprinkled near mineral fields
  const shardGeo = new THREE.OctahedronGeometry(0.32, 0);
  const shards = [];
  for (const m of MINERAL_FIELDS) {
    for (let k = 0; k < 4; k++) {
      const a = rnd() * 6.28, r = 2.2 + rnd() * 2.2;
      const x = m.pos[0] + Math.cos(a) * r, z = m.pos[1] + Math.sin(a) * r;
      if (Math.hypot(x - MAP.playerBase.x, z - MAP.playerBase.z) < 9.5) continue;
      if (Math.hypot(x - MAP.enemyBase.x, z - MAP.enemyBase.z) < 9.5) continue;
      if (Math.abs(x) > MAP.playable || Math.abs(z) > MAP.playable) continue;
      shards.push({ x, z, s: 0.5 + rnd() * 0.9, ry: rnd() * 6.28 });
    }
  }
  const shardMesh = new THREE.InstancedMesh(shardGeo, new THREE.MeshStandardMaterial({ color: 0x4fd6ff, emissive: 0x1f9fe0, emissiveIntensity: 1.1, roughness: 0.25, metalness: 0.2, flatShading: true }), shards.length);
  shards.forEach((s, i) => {
    dummy.position.set(s.x, terrainHeight(s.x, s.z) + 0.12 * s.s, s.z); dummy.rotation.set(0.2, s.ry, 0.15); dummy.scale.set(s.s, s.s * 1.6, s.s); dummy.updateMatrix();
    shardMesh.setMatrixAt(i, dummy.matrix);
  });
  group.add(shardMesh);

  // floating ambient motes
  const moteCount = 140;
  const motePos = new Float32Array(moteCount * 3);
  const moteSeed = [];
  for (let i = 0; i < moteCount; i++) {
    const x = (rnd() * 2 - 1) * 54, z = (rnd() * 2 - 1) * 54;
    motePos[i * 3] = x; motePos[i * 3 + 1] = terrainHeight(x, z) + 1 + rnd() * 6; motePos[i * 3 + 2] = z;
    moteSeed.push({ y: motePos[i * 3 + 1], sp: 0.2 + rnd() * 0.5, ph: rnd() * 6.28 });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({ color: 0x8fe6ff, size: 0.16, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
  group.add(motes);

  return {
    group, terrain, blockedList, pad, creepMain,
    update(dt, time) {
      const arr = moteGeo.attributes.position.array;
      for (let i = 0; i < moteCount; i++) {
        const s = moteSeed[i];
        arr[i * 3 + 1] = s.y + Math.sin(time * s.sp + s.ph) * 0.7;
        arr[i * 3] += Math.sin(time * 0.11 + s.ph) * dt * 0.25;
      }
      moteGeo.attributes.position.needsUpdate = true;
    },
  };
}

// ------------------------------------------------------------------ visual effects
const MAX_PARTICLES = 900;
export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'fx';
    scene.add(this.group);

    // particles (single Points draw call, custom shader)
    this.pPos = new Float32Array(MAX_PARTICLES * 3);
    this.pCol = new Float32Array(MAX_PARTICLES * 4);
    this.pSize = new Float32Array(MAX_PARTICLES);
    this.pVel = new Float32Array(MAX_PARTICLES * 3);
    this.pLife = new Float32Array(MAX_PARTICLES);
    this.pMax = new Float32Array(MAX_PARTICLES);
    this.pGrav = new Float32Array(MAX_PARTICLES);
    this.pDrag = new Float32Array(MAX_PARTICLES);
    this.pBaseCol = new Float32Array(MAX_PARTICLES * 4);
    this.pBaseSize = new Float32Array(MAX_PARTICLES);
    this.pCursor = 0;
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3));
    pg.setAttribute('aColor', new THREE.BufferAttribute(this.pCol, 4));
    pg.setAttribute('aSize', new THREE.BufferAttribute(this.pSize, 1));
    const pm = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uScale: { value: 600 } },
      vertexShader: `
        attribute vec4 aColor; attribute float aSize; varying vec4 vColor; uniform float uScale;
        void main(){ vColor = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `
        varying vec4 vColor;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard; float a = smoothstep(0.5, 0.08, d); gl_FragColor = vec4(vColor.rgb, vColor.a * a); }`,
    });
    this.points = new THREE.Points(pg, pm);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this.group.add(this.points);

    // line tracers
    this.MAX_LINES = 160;
    this.lPos = new Float32Array(this.MAX_LINES * 6);
    this.lCol = new Float32Array(this.MAX_LINES * 6);
    this.lines = [];
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.BufferAttribute(this.lPos, 3));
    lg.setAttribute('color', new THREE.BufferAttribute(this.lCol, 3));
    const lm = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    this.lineSegs = new THREE.LineSegments(lg, lm);
    this.lineSegs.frustumCulled = false;
    this.lineSegs.renderOrder = 4;
    this.group.add(this.lineSegs);

    // shockwave rings
    this.rings = [];
    const ringGeo = new THREE.RingGeometry(0.82, 1, 40);
    ringGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
      m.visible = false; m.renderOrder = 3;
      this.group.add(m);
      this.rings.push({ mesh: m, life: 0, max: 1, r0: 1, r1: 2, active: false });
    }
    this.ringCursor = 0;

    // ambient explosion light pool (no shadows, cheap)
    this.flashLights = [];
    for (let i = 0; i < 3; i++) {
      const l = new THREE.PointLight(0xff8a3a, 0, 16, 2);
      l.position.set(0, -50, 0);
      this.group.add(l);
      this.flashLights.push({ light: l, life: 0, max: 0.3, maxIntensity: 20 });
    }

    // lingering smoke puffs as sprites (cheap, optional)
    this.smokes = [];
    const smokeCanvas = document.createElement('canvas'); smokeCanvas.width = smokeCanvas.height = 64;
    const sctx = smokeCanvas.getContext('2d');
    const sg = sctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    sg.addColorStop(0, 'rgba(70,62,64,.55)'); sg.addColorStop(1, 'rgba(50,45,50,0)');
    sctx.fillStyle = sg; sctx.fillRect(0, 0, 64, 64);
    this.smokeTex = new THREE.CanvasTexture(smokeCanvas);
    this.smokeMat = new THREE.SpriteMaterial({ map: this.smokeTex, transparent: true, opacity: 0.55, depthWrite: false, color: 0x9a8b84 });
    for (let i = 0; i < 28; i++) {
      const s = new THREE.Sprite(this.smokeMat.clone());
      s.visible = false;
      this.group.add(s);
      this.smokes.push({ sprite: s, life: 0, max: 0, active: false, vx: 0, vz: 0, vy: 0 });
    }
    this.smokeCursor = 0;
  }

  setViewport(heightPx, pixelRatio) {
    this.points.material.uniforms.uScale.value = heightPx * pixelRatio * 0.72;
  }

  spawnParticle(x, y, z, vx, vy, vz, life, size, color, gravity = -6, drag = 0.98, alpha = 1) {
    const i = this.pCursor;
    this.pCursor = (this.pCursor + 1) % MAX_PARTICLES;
    this.pPos[i * 3] = x; this.pPos[i * 3 + 1] = y; this.pPos[i * 3 + 2] = z;
    this.pVel[i * 3] = vx; this.pVel[i * 3 + 1] = vy; this.pVel[i * 3 + 2] = vz;
    this.pLife[i] = this.pMax[i] = life;
    this.pGrav[i] = gravity; this.pDrag[i] = drag;
    this.pBaseSize[i] = size;
    const c = color instanceof THREE.Color ? color : new THREE.Color(color);
    this.pBaseCol[i * 4] = c.r; this.pBaseCol[i * 4 + 1] = c.g; this.pBaseCol[i * 4 + 2] = c.b; this.pBaseCol[i * 4 + 3] = alpha;
  }

  burst(x, y, z, { count = 10, speed = 6, life = 0.6, size = 0.9, colors = [0xffb347, 0xff6a2a, 0xffe08a], gravity = -7, up = 2.5, spread = 1, alpha = 1 } = {}) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = speed * (0.3 + Math.random() * 0.8);
      const vx = Math.cos(a) * sp * spread, vz = Math.sin(a) * sp * spread;
      const vy = up * (0.3 + Math.random()) + Math.random() * speed * 0.35;
      const col = colors[Math.floor(Math.random() * colors.length)];
      this.spawnParticle(x + (Math.random() - 0.5) * 0.5, y + Math.random() * 0.4, z + (Math.random() - 0.5) * 0.5, vx, vy, vz, life * (0.55 + Math.random() * 0.6), size * (0.5 + Math.random() * 0.85), col, gravity, 0.97, alpha);
    }
  }

  explosion(x, y, z, scale = 1, palette = 'fire') {
    const colors = palette === 'swarm' ? [0xff7b2a, 0xff4a2a, 0xd6ff6a, 0xb04aff] : palette === 'blue' ? [0x73d8ff, 0x3d8dff, 0xffffff, 0xffc14d] : [0xffc24a, 0xff7b2a, 0xff4b2a, 0xffe7a8];
    this.burst(x, y, z, { count: Math.round(11 * scale), speed: 5.5 * Math.sqrt(scale), life: 0.6, size: 1.3 * scale, colors, gravity: -8, up: 2.2 });
    this.burst(x, y, z, { count: Math.round(5 * scale), speed: 2.5, life: 0.35, size: 2.2 * scale, colors: [0xfff2c4, 0xffb347], gravity: -1, up: 1.2 });
    this.shockwave(x, y + 0.15, z, 0xffb066, 1.3 * scale, 2.8 * scale, 0.42);
    this.flash(x, y + 1.5, z, 0xff8a4a, 14 * scale, 0.3);
    if (scale >= 1.1) {
      for (let i = 0; i < Math.min(3, Math.round(scale)); i++) this.smoke(x + (Math.random() - 0.5) * scale, y + 1, z + (Math.random() - 0.5) * scale, 1.6 + scale * 0.6, 1.6, 0.9 + Math.random() * 0.6);
    }
  }

  smoke(x, y, z, size = 1.6, life = 1.4, opacity = 0.55) {
    const s = this.smokes[this.smokeCursor];
    this.smokeCursor = (this.smokeCursor + 1) % this.smokes.length;
    s.active = true; s.life = s.max = life;
    s.vx = (Math.random() - 0.5) * 0.8; s.vz = (Math.random() - 0.5) * 0.8; s.vy = 0.9 + Math.random() * 0.7;
    s.sprite.position.set(x, y, z);
    s.sprite.scale.setScalar(size);
    s.sprite.material.opacity = opacity;
    s.sprite.visible = true;
  }

  flash(x, y, z, color, intensity, life = 0.25) {
    let best = this.flashLights[0];
    for (const f of this.flashLights) if (f.life < best.life) best = f;
    best.light.position.set(x, y, z);
    best.light.color.set(color);
    best.maxIntensity = intensity; best.life = best.max = life;
  }

  shockwave(x, y, z, color, r0, r1, life = 0.45) {
    const r = this.rings[this.ringCursor];
    this.ringCursor = (this.ringCursor + 1) % this.rings.length;
    r.active = true; r.life = r.max = life; r.r0 = r0; r.r1 = r1;
    r.mesh.position.set(x, y, z);
    r.mesh.material.color.set(color);
    r.mesh.material.opacity = 0.9;
    r.mesh.scale.setScalar(r0);
    r.mesh.visible = true;
  }

  tracer(x1, y1, z1, x2, y2, z2, color = 0xaef4ff, life = 0.07, width = 1) {
    if (this.lines.length >= this.MAX_LINES) this.lines.shift();
    const c = color instanceof THREE.Color ? color : new THREE.Color(color);
    this.lines.push({ x1, y1, z1, x2, y2, z2, r: c.r, g: c.g, b: c.b, life, max: life, width });
  }

  update(dt) {
    // particles
    const pos = this.pPos, col = this.pCol, size = this.pSize;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      if (this.pLife[i] <= 0) { size[i] = 0; col[i * 4 + 3] = 0; continue; }
      this.pLife[i] -= dt;
      const t = Math.max(0, this.pLife[i] / this.pMax[i]);
      this.pVel[i * 3 + 1] += this.pGrav[i] * dt;
      const drag = Math.pow(this.pDrag[i], dt * 60);
      this.pVel[i * 3] *= drag; this.pVel[i * 3 + 1] *= drag; this.pVel[i * 3 + 2] *= drag;
      pos[i * 3] += this.pVel[i * 3] * dt; pos[i * 3 + 1] += this.pVel[i * 3 + 1] * dt; pos[i * 3 + 2] += this.pVel[i * 3 + 2] * dt;
      if (pos[i * 3 + 1] < 0.15) { pos[i * 3 + 1] = 0.15; this.pVel[i * 3 + 1] *= -0.3; }
      col[i * 4] = this.pBaseCol[i * 4]; col[i * 4 + 1] = this.pBaseCol[i * 4 + 1]; col[i * 4 + 2] = this.pBaseCol[i * 4 + 2];
      col[i * 4 + 3] = this.pBaseCol[i * 4 + 3] * Math.min(1, t * 2.2);
      size[i] = this.pBaseSize[i] * (0.45 + 0.55 * t);
    }
    const pg = this.points.geometry;
    pg.attributes.position.needsUpdate = true; pg.attributes.aColor.needsUpdate = true; pg.attributes.aSize.needsUpdate = true;

    // tracers
    let n = 0;
    for (let i = this.lines.length - 1; i >= 0; i--) {
      const l = this.lines[i];
      l.life -= dt;
      if (l.life <= 0) { this.lines.splice(i, 1); continue; }
    }
    for (const l of this.lines) {
      const a = Math.min(1, l.life / l.max);
      this.lPos[n * 6] = l.x1; this.lPos[n * 6 + 1] = l.y1; this.lPos[n * 6 + 2] = l.z1;
      this.lPos[n * 6 + 3] = l.x2; this.lPos[n * 6 + 4] = l.y2; this.lPos[n * 6 + 5] = l.z2;
      this.lCol[n * 6] = l.r * a; this.lCol[n * 6 + 1] = l.g * a; this.lCol[n * 6 + 2] = l.b * a;
      this.lCol[n * 6 + 3] = l.r * a; this.lCol[n * 6 + 4] = l.g * a; this.lCol[n * 6 + 5] = l.b * a;
      n++;
    }
    this.lineSegs.geometry.setDrawRange(0, n * 2);
    this.lineSegs.geometry.attributes.position.needsUpdate = true;
    this.lineSegs.geometry.attributes.color.needsUpdate = true;

    // rings
    for (const r of this.rings) {
      if (!r.active) continue;
      r.life -= dt;
      if (r.life <= 0) { r.active = false; r.mesh.visible = false; continue; }
      const t = 1 - r.life / r.max;
      const e = 1 - (1 - t) * (1 - t);
      r.mesh.scale.setScalar(r.r0 + (r.r1 - r.r0) * e);
      r.mesh.material.opacity = 0.85 * (1 - t) * (1 - t * 0.3);
    }

    // flash lights
    for (const f of this.flashLights) {
      if (f.life > 0) {
        f.life -= dt;
        f.light.intensity = Math.max(0, f.life / f.max) ** 2 * f.maxIntensity;
      } else f.light.intensity = 0;
    }

    // smoke
    for (const s of this.smokes) {
      if (!s.active) continue;
      s.life -= dt;
      if (s.life <= 0) { s.active = false; s.sprite.visible = false; continue; }
      const t = 1 - s.life / s.max;
      s.sprite.position.x += s.vx * dt; s.sprite.position.y += s.vy * dt; s.sprite.position.z += s.vz * dt;
      s.sprite.scale.setScalar(1.2 + t * 2.4);
      s.sprite.material.opacity = 0.5 * (1 - t) * (1 - t);
    }
  }

  clear() {
    this.lines.length = 0;
    for (let i = 0; i < MAX_PARTICLES; i++) { this.pLife[i] = 0; this.pSize[i] = 0; this.pCol[i * 4 + 3] = 0; }
    for (const r of this.rings) { r.active = false; r.mesh.visible = false; }
    for (const s of this.smokes) { s.active = false; s.sprite.visible = false; }
    for (const f of this.flashLights) { f.life = 0; f.light.intensity = 0; }
  }
}
