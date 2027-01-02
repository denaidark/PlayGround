import * as THREE from 'three'

/* Lightweight additive point-sprite particle pool (sparks, gore, embers, smoke).
   Every particle is a single gl.POINT, so thousands are essentially free. */
export class Particles {
  constructor (max = 1100) {
    this.max = max
    this.pos = new Float32Array(max * 3)
    this.col = new Float32Array(max * 3)
    this.size = new Float32Array(max)
    this.alpha = new Float32Array(max)
    this.p = new Array(max)
    for (let i = 0; i < max; i++) this.p[i] = null
    this.cursor = 0
    this.activeCount = 0

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3))
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3))
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1))
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1))
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 500)

    this.material = new THREE.ShaderMaterial({
      uniforms: { uProj: { value: 420 } },
      vertexShader: /* glsl */`
        attribute float aSize;
        attribute vec3 aColor;
        attribute float aAlpha;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uProj;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * uProj / max(0.3, -mv.z), 1.0, 190.0);
          gl_Position = projectionMatrix * mv;
          vColor = aColor;
          vAlpha = aAlpha;
        }`,
      fragmentShader: /* glsl */`
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = smoothstep(0.5, 0.0, d);
          a *= a;
          gl_FragColor = vec4(vColor * vAlpha * a * 1.9, 1.0);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })

    this.points = new THREE.Points(geo, this.material)
    this.points.frustumCulled = false
    this.points.renderOrder = 5
    this.geo = geo
  }

  setProjection (p) {
    this.material.uniforms.uProj.value = p
  }

  spawn (opts) {
    const i = this.cursor
    this.cursor = (this.cursor + 1) % this.max
    const life = opts.life ?? 0.8
    const c = opts.color || [1, 0.5, 0.2]
    this.p[i] = {
      x: opts.x, y: opts.y, z: opts.z,
      vx: opts.vx ?? 0, vy: opts.vy ?? 0, vz: opts.vz ?? 0,
      life, maxLife: life,
      size: opts.size ?? 0.2, endSize: opts.endSize ?? 0,
      r: c[0], g: c[1], b: c[2],
      alpha: opts.alpha ?? 1,
      gravity: opts.gravity ?? 0,
      drag: opts.drag ?? 0.6,
      floor: opts.floor ?? -999
    }
  }

  burst (x, y, z, count, opts = {}) {
    const sp = opts.speed ?? 5
    const up = opts.up ?? 0
    const col = opts.color || [1, 0.5, 0.15]
    const cols = opts.colors
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const e = (Math.random() - 0.25) * Math.PI
      const s = sp * (0.25 + Math.random() * 0.95)
      const c = cols ? cols[Math.floor(Math.random() * cols.length)] : col
      const j = opts.spread ?? 0
      this.spawn({
        x: x + (Math.random() - 0.5) * j,
        y: y + (Math.random() - 0.5) * j,
        z: z + (Math.random() - 0.5) * j,
        vx: Math.cos(a) * Math.cos(e) * s + (opts.vx ?? 0),
        vy: Math.sin(e) * s + up + (opts.vy ?? 0),
        vz: Math.sin(a) * Math.cos(e) * s + (opts.vz ?? 0),
        life: (opts.life ?? 0.7) * (0.55 + Math.random() * 0.8),
        size: (opts.size ?? 0.2) * (0.6 + Math.random() * 0.8),
        endSize: opts.endSize ?? 0,
        color: c,
        alpha: opts.alpha ?? 1,
        gravity: opts.gravity ?? -8,
        drag: opts.drag ?? 0.8,
        floor: opts.floor ?? 0.03
      })
    }
  }

  update (dt) {
    let active = 0
    for (let i = 0; i < this.max; i++) {
      const p = this.p[i]
      if (!p) { this.alpha[i] = 0; this.size[i] = 0; continue }
      p.life -= dt
      if (p.life <= 0) { this.p[i] = null; this.alpha[i] = 0; this.size[i] = 0; continue }
      active++
      const drag = Math.exp(-p.drag * dt)
      p.vx *= drag; p.vz *= drag
      p.vy = p.vy * Math.exp(-p.drag * 0.55 * dt) + p.gravity * dt
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt
      if (p.y < p.floor) { p.y = p.floor; p.vy = -p.vy * 0.28; p.vx *= 0.6; p.vz *= 0.6 }
      const t = p.life / p.maxLife
      const ii = i * 3
      this.pos[ii] = p.x; this.pos[ii + 1] = p.y; this.pos[ii + 2] = p.z
      this.col[ii] = p.r; this.col[ii + 1] = p.g; this.col[ii + 2] = p.b
      this.size[i] = (p.endSize ?? 0) + (p.size - (p.endSize ?? 0)) * t
      this.alpha[i] = p.alpha * Math.min(1, t * 2.4)
    }
    this.activeCount = active
    this.geo.attributes.position.needsUpdate = true
    this.geo.attributes.aColor.needsUpdate = true
    this.geo.attributes.aSize.needsUpdate = true
    this.geo.attributes.aAlpha.needsUpdate = true
  }
}

export const FIRE_COLORS = [[1, 0.82, 0.3], [1, 0.48, 0.12], [1, 0.24, 0.05], [0.95, 0.12, 0.03]]
export const BLOOD_COLORS = [[1, 0.16, 0.08], [0.72, 0.05, 0.04], [1, 0.38, 0.14], [0.5, 0.02, 0.02]]
export const PLASMA_COLORS = [[0.25, 0.85, 1], [0.55, 0.95, 1], [0.15, 0.45, 1], [0.85, 1, 1]]
export const GREEN_COLORS = [[0.45, 1, 0.35], [0.2, 0.9, 0.4], [0.85, 1, 0.6]]
