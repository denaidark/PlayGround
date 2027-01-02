import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const N = 27
export const CELL = 4
export const HALF = (N * CELL) / 2 // 54
export const WALL_H = 7.2
export const PILLAR_H = 8.0
export const CRATE_H = 2.6
export const EYE = 1.68
export const SOLID = new Set(['#', 'I', 'C', 'L'])
export const HEIGHTS = { '#': WALL_H, I: PILLAR_H, C: CRATE_H, L: 0 }

export const PORTALS = [
  { id: 'north', x: 0, z: -45.86, ry: 0, spawn: { x: 0, z: -39.6 } },
  { id: 'east', x: 45.86, z: 0, ry: -Math.PI / 2, spawn: { x: 39.6, z: 0 } },
  { id: 'west', x: -45.86, z: 0, ry: Math.PI / 2, spawn: { x: -39.6, z: 0 } },
  { id: 'south', x: 0, z: 45.86, ry: Math.PI, spawn: { x: 0, z: 39.6 } }
]

function buildGrid () {
  const g = Array.from({ length: N }, () => Array(N).fill('#'))
  for (let r = 2; r <= 24; r++) for (let c = 2; c <= 24; c++) g[r][c] = '.'
  const put = (c, r, ch) => { g[r][c] = ch }
  // four great pillars
  for (const [c, r] of [[7, 7], [18, 7], [7, 18], [18, 18]]) {
    put(c, r, 'I'); put(c + 1, r, 'I'); put(c, r + 1, 'I'); put(c + 1, r + 1, 'I')
  }
  // four inner pillars framing the ritual circle
  for (const [c, r] of [[10, 10], [16, 10], [10, 16], [16, 16]]) put(c, r, 'I')
  // waist-high metal barricades
  const crates = [
    [4, 11], [5, 11], [4, 15], [5, 15],
    [21, 11], [22, 11], [21, 15], [22, 15],
    [10, 5], [11, 5], [15, 5], [16, 5],
    [10, 21], [11, 21], [15, 21], [16, 21]
  ]
  for (const [c, r] of crates) put(c, r, 'C')
  // four corner lava pits
  const lava = [
    [4, 4], [5, 4], [4, 5], [5, 5],
    [21, 4], [22, 4], [21, 5], [22, 5],
    [4, 21], [5, 21], [4, 22], [5, 22],
    [21, 21], [22, 21], [21, 22], [22, 22]
  ]
  for (const [c, r] of lava) put(c, r, 'L')
  return g
}

export function cellW (c) { return (c - (N - 1) / 2) * CELL }
export function cellR (r) { return (r - (N - 1) / 2) * CELL }

/* -------------------------- shaders ------------------------------- */
const LAVA_VERT = /* glsl */`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`
const LAVA_FRAG = /* glsl */`
  uniform float uTime;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
    return v;
  }
  void main() {
    vec2 uv = vUv * 3.2 + vec2(uTime * 0.035, uTime * 0.055);
    float warp = fbm(uv * 1.35 - uTime * 0.045);
    float n = fbm(uv + warp * 1.25);
    float cracks = smoothstep(0.44, 0.63, n);
    float hot = smoothstep(0.62, 0.82, n);
    vec3 col = mix(vec3(0.035, 0.012, 0.01), vec3(0.86, 0.14, 0.015), cracks);
    col = mix(col, vec3(1.0, 0.72, 0.2), hot);
    vec2 d = abs(vUv - 0.5) * 2.0;
    float edge = 1.0 - max(d.x, d.y);
    col *= smoothstep(0.0, 0.16, edge);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`
const PORTAL_FRAG = /* glsl */`
  uniform float uTime;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.07 + vec2(11.3, 7.9); a *= 0.5; }
    return v;
  }
  void main() {
    vec2 p = vUv - 0.5;
    p.x *= 0.78;
    float r = length(p) * 2.15;
    float a = atan(p.y, p.x);
    float spin = a / 6.28318 + (1.0 - r) * 1.7 - uTime * 0.38;
    float s = fbm(vec2(spin * 5.0 + floor(uTime * 0.0), r * 4.5 - uTime * 0.55));
    float s2 = fbm(vec2(spin * 11.0 + 4.0, r * 8.0 - uTime * 0.9));
    float fire = smoothstep(0.34, 0.7, s * 0.65 + s2 * 0.45);
    vec3 col = mix(vec3(0.05, 0.008, 0.012), vec3(0.95, 0.22, 0.03), fire);
    col = mix(col, vec3(1.0, 0.82, 0.46), smoothstep(0.72, 0.94, s2) * 0.7);
    float rim = smoothstep(0.78, 1.0, r);
    float inner = smoothstep(1.12, 0.9, r);
    col *= inner;
    col = mix(col, vec3(1.0, 0.46, 0.12) * 1.5, rim * 0.85);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

function prepGeo (geo, uRep = 1, vRep = 1) {
  const uv = geo.attributes.uv
  if (uv) for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * uRep, uv.getY(i) * vRep)
  return geo
}

function faceGeometry (w, h, uRep, vRep, x, y, z, ry) {
  const g = prepGeo(new THREE.PlaneGeometry(w, h), uRep, vRep)
  const m = new THREE.Matrix4().makeRotationY(ry)
  m.setPosition(x, y, z)
  g.applyMatrix4(m)
  return g
}

export class World {
  constructor (scene, tex, particles) {
    this.scene = scene
    this.tex = tex
    this.particles = particles
    this.grid = buildGrid()
    this.time = 0
    this.lavaMats = []
    this.portalMats = []
    this.torches = []
    this.fx = []
    this.flow = new Int16Array(N * N).fill(-1)
    this.flowCell = -1
    this._q = new Int16Array(N * N)

    scene.fog = new THREE.FogExp2(0x1c0709, 0.0082)
    this.buildLights()
    this.buildSky()
    this.buildFloor()
    this.buildWalls()
    this.buildLava()
    this.buildPortals()
    this.buildTorches()
    this.buildOuterRuins()
    this.buildRitual()
  }

  /* --------------------------- lighting -------------------------- */
  buildLights () {
    const s = this.scene
    s.add(new THREE.HemisphereLight(0x9a4a66, 0x1c0c12, 1.15))
    const sun = new THREE.DirectionalLight(0xff7a4a, 1.35)
    sun.position.set(-40, 60, -30)
    s.add(sun)
    const fill = new THREE.DirectionalLight(0x4b5a9a, 0.55)
    fill.position.set(35, 25, 45)
    s.add(fill)
    this.centerLight = new THREE.PointLight(0xff4a1c, 130, 42, 2)
    this.centerLight.position.set(0, 4.2, 0)
    s.add(this.centerLight)
  }

  /* ----------------------------- sky ----------------------------- */
  buildSky () {
    const geo = new THREE.SphereGeometry(320, 40, 24)
    const mat = new THREE.MeshBasicMaterial({ map: this.tex.sky, side: THREE.BackSide, fog: false, depthWrite: false })
    this.sky = new THREE.Mesh(geo, mat)
    this.sky.rotation.y = 0.6
    this.sky.renderOrder = -10
    this.scene.add(this.sky)
  }

  /* ---------------------------- floor ---------------------------- */
  buildFloor () {
    const g = prepGeo(new THREE.PlaneGeometry(HALF * 2, HALF * 2), 6.75, 6.75)
    g.rotateX(-Math.PI / 2)
    const mat = new THREE.MeshLambertMaterial({ map: this.tex.floor, color: 0xd8c6d0 })
    this.floor = new THREE.Mesh(g, mat)
    this.floor.position.y = 0
    this.scene.add(this.floor)
  }

  /* --------------------------- walls ----------------------------- */
  buildWalls () {
    const buckets = {
      lower: [], stone: [], pillar: [], crate: [], topStone: [], topCrate: []
    }
    const dirs = [
      [1, 0, Math.PI / 2],
      [-1, 0, -Math.PI / 2],
      [0, 1, 0],
      [0, -1, Math.PI]
    ]
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const ch = this.grid[r][c]
        if (!(ch === '#' || ch === 'I' || ch === 'C')) continue
        const cx = cellW(c)
        const cz = cellR(r)
        const H = HEIGHTS[ch]
        for (const [dx, dz, ry] of dirs) {
          const nc = c + dx
          const nr = r + dz
          const nch = (nc >= 0 && nc < N && nr >= 0 && nr < N) ? this.grid[nr][nc] : '#'
          const nH = HEIGHTS[nch] ?? WALL_H
          const nSolid = nch === '#' || nch === 'I' || nch === 'C'
          if (nSolid && nH >= H - 0.01) continue
          const px = cx + dx * (CELL / 2)
          const pz = cz + dz * (CELL / 2)
          if (ch === 'C') {
            buckets.crate.push(faceGeometry(CELL, H, 1, 1, px, H / 2, pz, ry))
          } else if (ch === 'I') {
            buckets.pillar.push(faceGeometry(CELL, H, 1, H / 4, px, H / 2, pz, ry))
          } else {
            buckets.lower.push(faceGeometry(CELL, 2.0, 1, 0.5, px, 1.0, pz, ry))
            const upperH = H - 2.0
            buckets.stone.push(faceGeometry(CELL, upperH, 1, upperH / 4, px, 2.0 + upperH / 2, pz, ry))
          }
        }
        // top cap
        const top = prepGeo(new THREE.PlaneGeometry(CELL, CELL), 1, 1)
        top.rotateX(-Math.PI / 2)
        top.translate(cx, H, cz)
        if (ch === 'C') buckets.topCrate.push(top)
        else buckets.topStone.push(top)
      }
    }
    const mats = {
      lower: new THREE.MeshLambertMaterial({ map: this.tex.metal, color: 0xc9c4d6 }),
      stone: new THREE.MeshLambertMaterial({ map: this.tex.stone, color: 0xe0cdd0 }),
      pillar: new THREE.MeshLambertMaterial({ map: this.tex.pillar, color: 0xf0d6d2 }),
      crate: new THREE.MeshLambertMaterial({ map: this.tex.crate, color: 0xe6dde0 }),
      topStone: new THREE.MeshLambertMaterial({ map: this.tex.stone, color: 0x5a4a55 }),
      topCrate: new THREE.MeshLambertMaterial({ map: this.tex.crate, color: 0x9a929c })
    }
    for (const key of Object.keys(buckets)) {
      if (!buckets[key].length) continue
      const merged = buckets[key].length === 1 ? buckets[key][0] : mergeGeometries(buckets[key], false)
      const mesh = new THREE.Mesh(merged, mats[key])
      this.scene.add(mesh)
      if (key === 'topStone' || key === 'topCrate') mesh.position.y = 0.002
    }
  }

  /* ---------------------------- lava ----------------------------- */
  buildLava () {
    const groups = [
      { c0: 4, r0: 4, cols: 2, rows: 2 },
      { c0: 21, r0: 4, cols: 2, rows: 2 },
      { c0: 4, r0: 21, cols: 2, rows: 2 },
      { c0: 21, r0: 21, cols: 2, rows: 2 }
    ]
    const rimMat = new THREE.MeshLambertMaterial({ map: this.tex.metal, color: 0x7d7888 })
    this.pools = []
    for (const p of groups) {
      const w = p.cols * CELL
      const d = p.rows * CELL
      const cx = (cellW(p.c0) + cellW(p.c0 + p.cols - 1)) / 2
      const cz = (cellR(p.r0) + cellR(p.r0 + p.rows - 1)) / 2
      const mat = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: LAVA_VERT,
        fragmentShader: LAVA_FRAG
      })
      this.lavaMats.push(mat)
      const geo = new THREE.PlaneGeometry(w, d, 1, 1)
      geo.rotateX(-Math.PI / 2)
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(cx, 0.065, cz)
      this.scene.add(mesh)
      // rim
      const rimH = 0.32
      const rimW = 0.42
      const rimGeo = new THREE.BoxGeometry(1, 1, 1)
      const addRim = (x, z, sx, sz) => {
        const m = new THREE.Mesh(rimGeo, rimMat)
        m.scale.set(sx, rimH, sz)
        m.position.set(x, rimH / 2, z)
        this.scene.add(m)
      }
      addRim(cx, cz - d / 2 - rimW / 2, w + rimW * 2, rimW)
      addRim(cx, cz + d / 2 + rimW / 2, w + rimW * 2, rimW)
      addRim(cx - w / 2 - rimW / 2, cz, rimW, d)
      addRim(cx + w / 2 + rimW / 2, cz, rimW, d)
      // inner glowing lip
      const lipMat = new THREE.MeshBasicMaterial({ color: 0xff5a18, toneMapped: true })
      for (const [lx, lz, sx, sz] of [[cx, cz - d / 2 + 0.03, w, 0.06], [cx, cz + d / 2 - 0.03, w, 0.06], [cx - w / 2 + 0.03, cz, 0.06, d], [cx + w / 2 - 0.03, cz, 0.06, d]]) {
        const m = new THREE.Mesh(rimGeo, lipMat)
        m.scale.set(sx, 0.07, sz)
        m.position.set(lx, 0.1, lz)
        this.scene.add(m)
      }
      // heat glow sprites
      for (let i = 0; i < 3; i++) {
        const sm = new THREE.SpriteMaterial({ map: this.tex.glow, color: i === 0 ? 0xff4a12 : 0xff8a30, transparent: true, opacity: i === 0 ? 0.28 : 0.2, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
        const sp = new THREE.Sprite(sm)
        sp.position.set(cx + (i - 1) * 2.1, 0.9 + i * 0.3, cz + (i % 2 ? 1.3 : -1.1))
        sp.scale.setScalar(7 + i * 1.5)
        this.scene.add(sp)
        this.pools.push({ sp, base: sp.scale.x })
      }
      this.pools[this.pools.length - 1].center = [cx, cz]
    }
  }

  /* --------------------------- portals --------------------------- */
  buildPortals () {
    const pillarMat = new THREE.MeshLambertMaterial({ map: this.tex.pillar, color: 0xd8c2c8 })
    const darkMat = new THREE.MeshLambertMaterial({ color: 0x15101a })
    const runeMat = new THREE.MeshBasicMaterial({ color: 0xff7426 })
    const boneMat = new THREE.MeshLambertMaterial({ color: 0xc8ad8a })
    const box = new THREE.BoxGeometry(1, 1, 1)
    const cone = new THREE.ConeGeometry(1, 1, 6)
    for (const p of PORTALS) {
      const g = new THREE.Group()
      g.position.set(p.x, 0, p.z)
      g.rotation.y = p.ry
      // vortex
      const mat = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: LAVA_VERT,
        fragmentShader: PORTAL_FRAG
      })
      this.portalMats.push(mat)
      const vortex = new THREE.Mesh(new THREE.PlaneGeometry(4.15, 5.35), mat)
      vortex.position.set(0, 2.95, 0.12)
      g.add(vortex)
      // frame
      for (const sx of [-1, 1]) {
        const side = new THREE.Mesh(box, pillarMat)
        side.scale.set(1.15, 6.15, 1.1)
        side.position.set(sx * 2.62, 3.075, 0.35)
        g.add(side)
        // obsidian base
        const base = new THREE.Mesh(box, darkMat)
        base.scale.set(1.55, 0.7, 1.45)
        base.position.set(sx * 2.62, 0.35, 0.42)
        g.add(base)
        // glowing runes on the jambs
        for (let k = 0; k < 4; k++) {
          const r = new THREE.Mesh(box, runeMat)
          r.scale.set(0.24, 0.075, 0.05)
          r.position.set(sx * 2.62, 1.55 + k * 1.1, 0.91)
          r.rotation.z = k % 2 ? 0.6 : -0.6
          g.add(r)
          const r2 = new THREE.Mesh(box, runeMat)
          r2.scale.set(0.075, 0.24, 0.05)
          r2.position.set(sx * 2.62 + 0.18, 1.55 + k * 1.1, 0.91)
          g.add(r2)
        }
        // horns crowning the arch
        for (let k = 0; k < 2; k++) {
          const horn = new THREE.Mesh(cone, boneMat)
          horn.scale.set(0.24, 1.25 - k * 0.3, 0.24)
          horn.position.set(sx * (2.35 + k * 0.55), 6.65, 0.45)
          horn.rotation.z = -sx * (0.15 + k * 0.28)
          g.add(horn)
        }
      }
      const lintel = new THREE.Mesh(box, pillarMat)
      lintel.scale.set(6.4, 0.95, 1.35)
      lintel.position.set(0, 6.15, 0.38)
      g.add(lintel)
      const key = new THREE.Mesh(box, darkMat)
      key.scale.set(0.72, 1.25, 1.52)
      key.position.set(0, 6.3, 0.42)
      g.add(key)
      // glowing keystone eye
      const eye = new THREE.Mesh(cone, runeMat)
      eye.scale.set(0.26, 0.55, 0.12)
      eye.rotation.z = Math.PI
      eye.position.set(0, 6.3, 1.22)
      g.add(eye)
      const eye2 = new THREE.Mesh(cone, runeMat)
      eye2.scale.set(0.26, 0.55, 0.12)
      eye2.position.set(0, 6.3, 1.22)
      g.add(eye2)
      // glow
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.glow, color: 0xff5a1c, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }))
      glow.position.set(0, 2.95, 0.9)
      glow.scale.set(10, 9, 1)
      g.add(glow)
      this.scene.add(g)
    }
  }

  /* --------------------------- torches --------------------------- */
  addSconce (x, y, z, ry, { light = false, scale = 1 } = {}) {
    const g = new THREE.Group()
    g.position.set(x, y, z)
    g.rotation.y = ry
    const metal = new THREE.MeshLambertMaterial({ color: 0x2a2530 })
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.58 * scale, 0.72 * scale, 0.16 * scale), metal)
    plate.position.set(0, 0, 0.08)
    g.add(plate)
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16 * scale, 0.16 * scale, 0.72 * scale), metal)
    arm.position.set(0, -0.22 * scale, 0.42 * scale)
    g.add(arm)
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.36 * scale, 0.14 * scale, 0.26 * scale, 8), metal)
    bowl.position.set(0, -0.05 * scale, 0.82 * scale)
    g.add(bowl)
    const emit = new THREE.Mesh(new THREE.CylinderGeometry(0.27 * scale, 0.12 * scale, 0.06 * scale, 8), new THREE.MeshBasicMaterial({ color: 0xff7a24 }))
    emit.position.set(0, 0.06 * scale, 0.82 * scale)
    g.add(emit)
    const sprites = []
    const specs = [
      { c: 0xff3a0a, s: 1.5, y: 0.38, o: 0.55, p: 0 },
      { c: 0xff7a22, s: 1.15, y: 0.48, o: 0.8, p: 1.7 },
      { c: 0xffd27a, s: 0.72, y: 0.56, o: 0.95, p: 3.1 }
    ]
    for (const sp of specs) {
      const m = new THREE.SpriteMaterial({ map: this.tex.glow, color: sp.c, transparent: true, opacity: sp.o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
      const s = new THREE.Sprite(m)
      s.position.set(0, sp.y * scale, 0.82 * scale)
      s.scale.setScalar(sp.s * scale)
      g.add(s)
      sprites.push({ sprite: s, base: sp.s * scale, phase: sp.p, opacity: sp.o })
    }
    let l = null
    if (light) {
      l = new THREE.PointLight(0xff7a36, 210, 44, 2)
      l.position.set(0, 0.9, 1.35)
      g.add(l)
    }
    this.scene.add(g)
    this.torches.push({ group: g, sprites, light: l, baseIntensity: 210, phase: Math.random() * 10 })
  }

  buildTorches () {
    // four great pillar sconces (carry the real light)
    this.addSconce(-17.84, 4.1, -22, Math.PI / 2, { light: true, scale: 1.25 })
    this.addSconce(22, 4.1, -17.84, Math.PI, { light: true, scale: 1.25 })
    this.addSconce(-22, 4.1, 17.84, 0, { light: true, scale: 1.25 })
    this.addSconce(17.84, 4.1, 22, -Math.PI / 2, { light: true, scale: 1.25 })
    // inner pillars: smaller decorative flames
    this.addSconce(-10, 3.6, -10, Math.PI / 2, { scale: 0.8 })
    this.addSconce(10, 3.6, -10, Math.PI, { scale: 0.8 })
    this.addSconce(-10, 3.6, 10, 0, { scale: 0.8 })
    this.addSconce(10, 3.6, 10, -Math.PI / 2, { scale: 0.8 })
    // wall sconces flanking the gates
    this.addSconce(-7.5, 4.2, -45.72, 0, { scale: 0.95 })
    this.addSconce(7.5, 4.2, -45.72, 0, { scale: 0.95 })
    this.addSconce(-7.5, 4.2, 45.72, Math.PI, { scale: 0.95 })
    this.addSconce(7.5, 4.2, 45.72, Math.PI, { scale: 0.95 })
    this.addSconce(-45.72, 4.2, -7.5, Math.PI / 2, { scale: 0.95 })
    this.addSconce(-45.72, 4.2, 7.5, Math.PI / 2, { scale: 0.95 })
    this.addSconce(45.72, 4.2, -7.5, -Math.PI / 2, { scale: 0.95 })
    this.addSconce(45.72, 4.2, 7.5, -Math.PI / 2, { scale: 0.95 })
  }

  /* --------------------- silhouette skyline ---------------------- */
  buildOuterRuins () {
    const mat = new THREE.MeshLambertMaterial({ color: 0x150a10 })
    const geo = new THREE.ConeGeometry(1, 1, 5)
    const spots = [
      [-62, -48, 7, 26], [-70, -24, 9, 34], [-64, 10, 6, 22], [-74, 40, 10, 30],
      [64, -46, 8, 28], [72, -16, 7, 24], [66, 18, 9, 34], [76, 46, 8, 26],
      [-34, -66, 8, 30], [8, -72, 7, 24], [38, -68, 10, 36],
      [-36, 68, 9, 32], [12, 74, 8, 26], [42, 70, 7, 28],
      [-84, -54, 11, 42], [86, -60, 12, 44], [82, 68, 11, 40], [-88, 64, 12, 46]
    ]
    this.outerRocks = []
    for (let i = 0; i < spots.length; i++) {
      const [x, z, r, h] = spots[i]
      const m = new THREE.Mesh(geo, mat)
      m.position.set(x, h / 2 - 1, z)
      m.scale.set(r, h, r * 0.85)
      m.rotation.y = i * 1.31
      m.rotation.z = (i % 3 - 1) * 0.05
      this.scene.add(m)
      this.outerRocks.push(m)
    }
    // a few floating rocks above the arena rim
    const rockGeo = new THREE.DodecahedronGeometry(1, 0)
    const rockMat = new THREE.MeshLambertMaterial({ color: 0x1e1118 })
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.3
      const rad = 52 + (i % 3) * 9
      const m = new THREE.Mesh(rockGeo, rockMat)
      m.position.set(Math.cos(a) * rad, 24 + (i % 4) * 4.5, Math.sin(a) * rad)
      m.scale.set(2 + (i % 3) * 1.2, 1.6 + (i % 2) * 1.5, 2.4 + (i % 4) * 0.7)
      m.rotation.set(i * 0.7, i * 1.3, i * 0.4)
      this.scene.add(m)
      this.outerRocks.push(m)
    }
  }

  buildRitual () {
    const g = new THREE.PlaneGeometry(20, 20)
    g.rotateX(-Math.PI / 2)
    this.sigilMat = new THREE.MeshBasicMaterial({
      map: this.tex.sigil,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xffb080,
      fog: true
    })
    this.sigil = new THREE.Mesh(g, this.sigilMat)
    this.sigil.position.y = 0.035
    this.sigil.renderOrder = 2
    this.scene.add(this.sigil)
    // low brazier ring around the seal
    const stone = new THREE.MeshLambertMaterial({ color: 0x231921 })
    const ember = new THREE.MeshBasicMaterial({ color: 0xff5a1c })
    this.sealBraziers = []
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8
      const x = Math.cos(a) * 8.6
      const z = Math.sin(a) * 8.6
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 0.95, 6), stone)
      post.position.set(x, 0.475, z)
      this.scene.add(post)
      const coal = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.18, 0.12, 6), ember)
      coal.position.set(x, 1.0, z)
      this.scene.add(coal)
      const sm = new THREE.SpriteMaterial({ map: this.tex.glow, color: 0xff6a22, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
      const sp = new THREE.Sprite(sm)
      sp.position.set(x, 1.42, z)
      sp.scale.setScalar(1.15)
      this.scene.add(sp)
      this.sealBraziers.push({ sp, phase: i * 1.3 })
    }
  }

  /* --------------------------- queries --------------------------- */
  cellAt (c, r) {
    if (c < 0 || r < 0 || c >= N || r >= N) return '#'
    return this.grid[r][c]
  }

  cellOf (x, z) {
    const c = Math.max(0, Math.min(N - 1, Math.floor((x + HALF) / CELL)))
    const r = Math.max(0, Math.min(N - 1, Math.floor((z + HALF) / CELL)))
    return { c, r, i: r * N + c, x: cellW(c), z: cellR(r) }
  }

  isBlockedCell (c, r) {
    return SOLID.has(this.cellAt(c, r))
  }

  isBlocked (x, z, r = 0.45) {
    const c0 = Math.floor((x - r + HALF) / CELL)
    const c1 = Math.floor((x + r + HALF) / CELL)
    const r0 = Math.floor((z - r + HALF) / CELL)
    const r1 = Math.floor((z + r + HALF) / CELL)
    for (let rr = r0; rr <= r1; rr++) {
      for (let cc = c0; cc <= c1; cc++) {
        if (!this.isBlockedCell(cc, rr)) continue
        const bx = cellW(cc)
        const bz = cellR(rr)
        const nx = Math.max(bx - CELL / 2, Math.min(x, bx + CELL / 2))
        const nz = Math.max(bz - CELL / 2, Math.min(z, bz + CELL / 2))
        const dx = x - nx
        const dz = z - nz
        if (dx * dx + dz * dz < r * r) return true
      }
    }
    return false
  }

  resolveMove (pos, dx, dz, radius = 0.45) {
    const dist = Math.max(Math.abs(dx), Math.abs(dz))
    const steps = Math.max(1, Math.ceil(dist / (radius * 0.55)))
    const sx = dx / steps
    const sz = dz / steps
    let hitX = false
    let hitZ = false
    for (let i = 0; i < steps; i++) {
      if (!hitX) {
        if (!this.isBlocked(pos.x + sx, pos.z, radius)) pos.x += sx
        else hitX = true
      }
      if (!hitZ) {
        if (!this.isBlocked(pos.x, pos.z + sz, radius)) pos.z += sz
        else hitZ = true
      }
    }
    return { hitX, hitZ }
  }

  /* 2.5D DDA ray cast. Respects wall & crate heights. */
  castRay (ox, oy, oz, dx, dy, dz, maxDist = 90) {
    let c = Math.floor((ox + HALF) / CELL)
    let r = Math.floor((oz + HALF) / CELL)
    const stepC = dx > 0 ? 1 : -1
    const stepR = dz > 0 ? 1 : -1
    const tDeltaX = dx !== 0 ? Math.abs(CELL / dx) : 1e30
    const tDeltaZ = dz !== 0 ? Math.abs(CELL / dz) : 1e30
    const bx = cellW(c) + stepC * (CELL / 2)
    const bz = cellR(r) + stepR * (CELL / 2)
    let tMaxX = dx !== 0 ? (bx - ox) / dx : 1e30
    let tMaxZ = dz !== 0 ? (bz - oz) / dz : 1e30
    let dist = 0
    let side = 0
    for (let i = 0; i < 96; i++) {
      if (tMaxX < tMaxZ) {
        dist = tMaxX
        tMaxX += tDeltaX
        c += stepC
        side = 0
      } else {
        dist = tMaxZ
        tMaxZ += tDeltaZ
        r += stepR
        side = 1
      }
      if (dist > maxDist) break
      const ch = this.cellAt(c, r)
      const h = HEIGHTS[ch] ?? 0
      if (h > 0) {
        const y = oy + dy * dist
        if (y >= -0.05 && y <= h) {
          return {
            hit: true, dist, char: ch,
            x: ox + dx * dist, y, z: oz + dz * dist,
            nx: side === 0 ? -stepC : 0,
            ny: 0,
            nz: side === 1 ? -stepR : 0
          }
        }
      }
      if (c < -1 || c > N || r < -1 || r > N) break
    }
    return { hit: false, dist: maxDist }
  }

  losClear (ax, ay, az, bx, by, bz) {
    const dx = bx - ax
    const dy = by - ay
    const dz = bz - az
    const len = Math.hypot(dx, dy, dz)
    if (len < 0.001) return true
    const hit = this.castRay(ax, ay, az, dx / len, dy / len, dz / len, len)
    return !hit.hit || hit.dist >= len - 0.25
  }

  /* ------------------------- flow field -------------------------- */
  updateFlow (px, pz) {
    const cell = this.cellOf(px, pz)
    if (cell.i === this.flowCell) return
    this.flowCell = cell.i
    const dist = this.flow
    dist.fill(-1)
    const q = this._q
    let head = 0
    let tail = 0
    if (this.isBlockedCell(cell.c, cell.r)) return
    dist[cell.i] = 0
    q[tail++] = cell.i
    while (head < tail) {
      const cur = q[head++]
      const c = cur % N
      const r = (cur / N) | 0
      const d = dist[cur] + 1
      if (c > 0) { const ni = cur - 1; if (dist[ni] < 0 && !this.isBlockedCell(c - 1, r)) { dist[ni] = d; q[tail++] = ni } }
      if (c < N - 1) { const ni = cur + 1; if (dist[ni] < 0 && !this.isBlockedCell(c + 1, r)) { dist[ni] = d; q[tail++] = ni } }
      if (r > 0) { const ni = cur - N; if (dist[ni] < 0 && !this.isBlockedCell(c, r - 1)) { dist[ni] = d; q[tail++] = ni } }
      if (r < N - 1) { const ni = cur + N; if (dist[ni] < 0 && !this.isBlockedCell(c, r + 1)) { dist[ni] = d; q[tail++] = ni } }
    }
  }

  flowDir (px, pz, tx, tz) {
    const cell = this.cellOf(px, pz)
    const cur = this.flow[cell.i]
    const dxT = tx - px
    const dzT = tz - pz
    const dT = Math.hypot(dxT, dzT) || 1
    if (cur <= 1) return { x: dxT / dT, z: dzT / dT }
    let best = null
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
    for (const [dc, dr] of dirs) {
      const c = cell.c + dc
      const r = cell.r + dr
      if (c < 0 || r < 0 || c >= N || r >= N) continue
      const d = this.flow[r * N + c]
      if (d >= 0 && (!best || d < best.d)) best = { d, x: cellW(c) - px, z: cellR(r) - pz }
    }
    if (!best) return { x: dxT / dT, z: dzT / dT }
    const l = Math.hypot(best.x, best.z) || 1
    return { x: best.x / l, z: best.z / l }
  }

  /* --------------------------- effects --------------------------- */
  spawnRing (x, z, { scale = 2.4, life = 0.75, color = 0xff7a2e, y = 0.09 } = {}) {
    const mat = new THREE.MeshBasicMaterial({
      map: this.tex.spawnRing, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false, color, side: THREE.DoubleSide
    })
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)
    m.rotation.x = -Math.PI / 2
    m.position.set(x, y, z)
    m.renderOrder = 3
    this.scene.add(m)
    this.fx.push({ mesh: m, t: 0, life, scale, kind: 'ring' })
  }

  /* ---------------------------- update --------------------------- */
  update (dt, camera, playerPos) {
    this.time += dt
    const t = this.time
    for (const m of this.lavaMats) m.uniforms.uTime.value = t
    for (const m of this.portalMats) m.uniforms.uTime.value = t
    this.sigil.rotation.y = t * 0.035
    const pulse = 0.76 + 0.14 * Math.sin(t * 1.7) + 0.05 * Math.sin(t * 5.3)
    this.sigilMat.opacity = pulse
    if (this.centerLight) this.centerLight.intensity = 105 + Math.sin(t * 2.3) * 25 + Math.sin(t * 7.1) * 10

    this.sky.rotation.y = 0.6 + t * 0.0035

    for (const tc of this.torches) {
      const f = 0.82 + 0.13 * Math.sin(t * 9.3 + tc.phase) + 0.08 * Math.sin(t * 21.7 + tc.phase * 2.1) + 0.04 * Math.sin(t * 37 + tc.phase)
      for (const s of tc.sprites) {
        const k = 0.86 + 0.2 * Math.sin(t * 12.5 + s.phase + tc.phase)
        s.sprite.scale.set(s.base * k * (0.92 + 0.12 * Math.sin(t * 17 + s.phase)), s.base * (1.05 + 0.28 * Math.sin(t * 14.3 + s.phase * 1.7 + tc.phase)), 1)
        s.sprite.material.opacity = s.opacity * (0.82 + 0.18 * Math.sin(t * 18 + s.phase))
      }
      if (tc.light) tc.light.intensity = tc.baseIntensity * f
    }
    for (const b of this.sealBraziers) {
      const k = 0.85 + 0.2 * Math.sin(t * 11 + b.phase)
      b.sp.scale.setScalar(1.15 * k)
    }
    for (const p of this.pools) {
      if (!p.base) continue
      const k = 0.92 + 0.08 * Math.sin(t * 1.3 + (p.center ? p.center[0] : 0))
      p.sp.scale.set(p.base * k, p.base * k * 0.8, 1)
    }
    // destroy/respawn rings
    for (let i = this.fx.length - 1; i >= 0; i--) {
      const f = this.fx[i]
      f.t += dt
      const k = f.t / f.life
      if (k >= 1) { this.scene.remove(f.mesh); f.mesh.material.dispose(); f.mesh.geometry.dispose(); this.fx.splice(i, 1); continue }
      const e = 1 - Math.pow(1 - k, 3)
      const s = 0.35 + e * f.scale
      f.mesh.scale.set(s, s, s)
      f.mesh.material.opacity = (1 - k) * (1 - k) * 0.95
    }
  }
}
