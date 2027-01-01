import * as THREE from '../vendor/three.module.min.js'
import {
  TAU,
  clamp,
  easeOutCubic,
  easeOutQuint,
  makeFireTexture,
  makeGateFaceTexture,
  makeGlowTexture,
  makeLabelTexture,
  makeSmokeTexture,
  makeSolarPanelTexture,
} from './utils.js'

const GATE_RADIUS = 2.07
const GATE_COLOR = 0x72e7ff
const TARGET_COLOR = 0xff9345

export function createObjectFactory(renderer) {
  const glowTexture = makeGlowTexture(128)
  const fireTextures = [1, 2, 3, 4].map(seed => makeFireTexture(seed))
  const smokeTexture = makeSmokeTexture(3)
  const gateFace = makeGateFaceTexture({ target: false })
  const targetFace = makeGateFaceTexture({ target: true })
  const targetLabel = makeLabelTexture('IMPACT POINT', {
    color: '#ffb25e',
    font: '700 88px Rajdhani, sans-serif',
    letterSpacing: '14px',
  })
  const solarDamaged = makeSolarPanelTexture(true)

  const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 1)
  for (const texture of [gateFace, targetFace, targetLabel, solarDamaged, ...fireTextures, smokeTexture]) {
    texture.anisotropy = maxAnisotropy
  }

  const shared = {
    ringGeo: new THREE.TorusGeometry(GATE_RADIUS, 0.044, 8, 88),
    glowRingGeo: new THREE.TorusGeometry(GATE_RADIUS, 0.15, 6, 88),
    arcGeo: new THREE.TorusGeometry(2.35, 0.018, 6, 30, 1.12),
    faceGeo: new THREE.PlaneGeometry(5.2, 5.2),
    coolantGeo: new THREE.OctahedronGeometry(0.3, 0),
    coolantRingGeo: new THREE.TorusGeometry(0.5, 0.022, 6, 36),
    debrisSolarMat: new THREE.MeshStandardMaterial({
      map: solarDamaged,
      color: 0xffffff,
      roughness: 0.4,
      metalness: 0.35,
      emissive: 0x09204a,
      emissiveIntensity: 0.6,
      side: THREE.DoubleSide,
    }),
    debrisRockMat: new THREE.MeshStandardMaterial({
      color: 0x4c3d35,
      roughness: 0.92,
      metalness: 0.06,
      emissive: 0x6b1e00,
      emissiveIntensity: 0.42,
    }),
    debrisLavaMat: new THREE.MeshBasicMaterial({
      color: 0xff6a24,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    debrisSteelMat: new THREE.MeshStandardMaterial({ color: 0x9aa3b2, roughness: 0.42, metalness: 0.42 }),
    debrisDarkMat: new THREE.MeshStandardMaterial({
      color: 0x383f4b,
      roughness: 0.5,
      metalness: 0.35,
      emissive: 0x521800,
      emissiveIntensity: 0.4,
    }),
    coolantMat: new THREE.MeshStandardMaterial({
      color: 0x60fff0,
      roughness: 0.22,
      metalness: 0.2,
      emissive: 0x1cd8c8,
      emissiveIntensity: 1.5,
    }),
    debrisRockGeo: new THREE.IcosahedronGeometry(0.56, 1),
  }

  function makeGate({ target = false } = {}) {
    const color = target ? TARGET_COLOR : GATE_COLOR
    const group = new THREE.Group()
    group.name = target ? 'impact-gate' : 'gate'

    const ring = new THREE.Mesh(shared.ringGeo, new THREE.MeshBasicMaterial({ color, toneMapped: false }))
    ring.renderOrder = 1
    group.add(ring)

    const glowMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const glowRing = new THREE.Mesh(shared.glowRingGeo, glowMat)
    glowRing.renderOrder = 1
    group.add(glowRing)

    const faceMat = new THREE.MeshBasicMaterial({
      map: target ? targetFace : gateFace,
      color: target ? 0xffd9a8 : 0xb8f3ff,
      transparent: true,
      opacity: 0.86,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    })
    const face = new THREE.Mesh(shared.faceGeo, faceMat)
    face.position.z = 0.015
    face.renderOrder = 1
    group.add(face)

    const spinner = new THREE.Group()
    const arcMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    for (let i = 0; i < 3; i++) {
      const arc = new THREE.Mesh(shared.arcGeo, arcMat)
      arc.rotation.z = (i / 3) * TAU
      arc.position.z = 0.03
      spinner.add(arc)
    }
    group.add(spinner)

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )
    halo.scale.setScalar(5.6)
    halo.position.z = -0.05
    group.add(halo)

    let label = null
    if (target) {
      label = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: targetLabel,
          color: 0xffffff,
          transparent: true,
          depthWrite: false,
          depthTest: true,
        }),
      )
      label.scale.set(4.8, 1.2, 1)
      label.position.set(0, GATE_RADIUS + 0.82, 0.05)
      group.add(label)
    }

    group.userData = {
      kind: 'gate',
      target,
      color,
      spinner,
      faceMat,
      glowMat,
      arcMat,
      halo,
      label,
      phase: Math.random() * TAU,
    }
    return group
  }

  function addDebrisGlow(group, color = 0xff6a24, scale = 2.3) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )
    glow.scale.setScalar(scale)
    glow.position.z = -0.15
    group.add(glow)
    return glow
  }

  function makeDebris(type, rng) {
    const group = new THREE.Group()
    group.name = 'debris-' + type
    let radius = 0.86

    if (type === 'shard') {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.07, 0.64), shared.debrisSolarMat)
      panel.rotation.z = 0.2
      group.add(panel)
      for (const side of [-1, 1]) {
        const edge = new THREE.Mesh(
          new THREE.BoxGeometry(0.09, 0.1, 0.66),
          new THREE.MeshBasicMaterial({ color: 0xff7b2f, toneMapped: false }),
        )
        edge.position.set(side * 0.53, 0.02, 0)
        edge.rotation.z = 0.2
        group.add(edge)
      }
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.15), shared.debrisSteelMat)
      strut.rotation.set(0.3, 0.4, 0.2)
      group.add(strut)
      addDebrisGlow(group, 0xff6424, 2.5)
      radius = 0.86
    } else if (type === 'sat') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.46, 0.5), shared.debrisSteelMat)
      group.add(body)
      const nose = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.22, 8), shared.debrisDarkMat)
      nose.rotation.x = Math.PI / 2
      nose.position.z = 0.34
      group.add(nose)
      for (const side of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.46), shared.debrisSolarMat)
        wing.position.set(side * 0.62, 0, 0)
        wing.rotation.z = side * 0.08
        group.add(wing)
      }
      const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.55, 6), shared.debrisSteelMat)
      antenna.position.set(0.12, 0.44, 0)
      antenna.rotation.z = -0.3
      group.add(antenna)
      addDebrisGlow(group, 0xff6a26, 2.6)
      radius = 0.95
    } else if (type === 'bolt') {
      for (let i = 0; i < 4; i++) {
        const piece = new THREE.Mesh(
          i % 2 === 0 ? new THREE.DodecahedronGeometry(0.19, 0) : new THREE.BoxGeometry(0.36, 0.14, 0.16),
          shared.debrisDarkMat,
        )
        piece.position.set((rng() - 0.5) * 0.6, (rng() - 0.5) * 0.6, (rng() - 0.5) * 0.4)
        piece.rotation.set(rng() * 3, rng() * 3, rng() * 3)
        group.add(piece)
      }
      addDebrisGlow(group, 0xff7f30, 2.1)
      radius = 0.82
    } else {
      const rock = new THREE.Mesh(shared.debrisRockGeo, shared.debrisRockMat)
      rock.scale.setScalar(0.9 + rng() * 0.25)
      group.add(rock)
      const cracks = new THREE.Mesh(shared.debrisRockGeo, shared.debrisLavaMat)
      cracks.scale.setScalar(1.015)
      group.add(cracks)
      addDebrisGlow(group, 0xff5a1f, 2.4)
      radius = 0.92
    }

    const s = 0.9 + rng() * 0.25
    group.scale.setScalar(s)
    group.userData = {
      kind: 'debris',
      debrisType: type,
      radius: radius * s,
      glow: group.children.find(child => child.isSprite),
      spin: new THREE.Vector3((rng() - 0.5) * 2.4, (rng() - 0.5) * 2.6, (rng() - 0.5) * 2.2),
      phase: rng() * TAU,
    }
    return group
  }

  function makeCoolant() {
    const group = new THREE.Group()
    group.name = 'coolant'
    const core = new THREE.Mesh(shared.coolantGeo, shared.coolantMat)
    group.add(core)
    const cage = new THREE.Group()
    for (const rotation of [[1.1, 0.2, 0], [-0.9, 0.8, 0.3], [0.2, 1.2, 1.0]]) {
      const ring = new THREE.Mesh(
        shared.coolantRingGeo,
        new THREE.MeshBasicMaterial({
          color: 0x62fff0,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
        }),
      )
      ring.rotation.set(rotation[0], rotation[1], rotation[2])
      cage.add(ring)
    }
    group.add(cage)
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0x43f2e2,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )
    halo.scale.setScalar(2.35)
    halo.position.z = -0.1
    group.add(halo)
    group.userData = { kind: 'coolant', cage, core, halo, phase: Math.random() * TAU }
    return group
  }

  return {
    glowTexture,
    fireTextures,
    smokeTexture,
    makeGate,
    makeDebris,
    makeCoolant,
    GATE_RADIUS,
    TARGET_COLOR,
    GATE_COLOR,
  }
}

/** World-space additive particle pool used for plasma embers, sparks and explosion debris. */
export class ParticlePool {
  constructor(scene, texture, max = 480) {
    this.max = max
    this.cursor = 0
    this.activeCount = 0
    this.positions = new Float32Array(max * 3)
    this.colors = new Float32Array(max * 3)
    this.sizes = new Float32Array(max)
    this.velocities = new Float32Array(max * 3)
    this.baseColors = new Float32Array(max * 3)
    this.life = new Float32Array(max)
    this.maxLife = new Float32Array(max)
    this.baseSize = new Float32Array(max)
    this.gravity = new Float32Array(max)
    this.drag = new Float32Array(max)
    this.fadePower = new Float32Array(max)
    for (let i = 0; i < max; i++) {
      this.positions[i * 3 + 1] = -999
      this.positions[i * 3 + 2] = -999
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3))
    geometry.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1))
    this.geometry = geometry
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: texture },
        uScale: { value: 800 },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute vec3 color;
        uniform float uScale;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uScale / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        varying vec3 vColor;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float alpha = tex.a;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(vColor * tex.rgb * alpha, alpha);
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    this.points = new THREE.Points(geometry, this.material)
    this.points.frustumCulled = false
    this.points.renderOrder = 5
    scene.add(this.points)
  }

  setViewportScale(scale) {
    this.material.uniforms.uScale.value = scale
  }

  clear() {
    for (let i = 0; i < this.max; i++) this.life[i] = 0
    this.positions.fill(-999)
    this.colors.fill(0)
    this.geometry.attributes.position.needsUpdate = true
    this.geometry.attributes.color.needsUpdate = true
    this.geometry.attributes.aSize.needsUpdate = true
  }

  emit(x, y, z, vx, vy, vz, life, size, r, g, b, { gravity = 0, drag = 0.985, fadePower = 0.8 } = {}) {
    const i = this.cursor
    this.cursor = (this.cursor + 1) % this.max
    this.positions[i * 3] = x
    this.positions[i * 3 + 1] = y
    this.positions[i * 3 + 2] = z
    this.velocities[i * 3] = vx
    this.velocities[i * 3 + 1] = vy
    this.velocities[i * 3 + 2] = vz
    this.baseColors[i * 3] = r
    this.baseColors[i * 3 + 1] = g
    this.baseColors[i * 3 + 2] = b
    this.colors[i * 3] = r
    this.colors[i * 3 + 1] = g
    this.colors[i * 3 + 2] = b
    this.sizes[i] = size
    this.life[i] = life
    this.maxLife[i] = life
    this.baseSize[i] = size
    this.gravity[i] = gravity
    this.drag[i] = drag
    this.fadePower[i] = fadePower
    this.activeCount++
  }

  update(dt) {
    let active = 0
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue
      active++
      this.life[i] -= dt
      if (this.life[i] <= 0) {
        this.colors[i * 3] = 0
        this.colors[i * 3 + 1] = 0
        this.colors[i * 3 + 2] = 0
        this.sizes[i] = 0
        this.positions[i * 3 + 1] = -999
        this.positions[i * 3 + 2] = -999
        continue
      }
      const drag = Math.pow(this.drag[i], dt * 60)
      this.velocities[i * 3] *= drag
      this.velocities[i * 3 + 1] = this.velocities[i * 3 + 1] * drag - this.gravity[i] * dt
      this.velocities[i * 3 + 2] *= drag
      this.positions[i * 3] += this.velocities[i * 3] * dt
      this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt
      this.positions[i * 3 + 2] += this.velocities[i * 3 + 2] * dt
      const fade = Math.pow(this.life[i] / this.maxLife[i], this.fadePower[i])
      this.colors[i * 3] = this.baseColors[i * 3] * fade
      this.colors[i * 3 + 1] = this.baseColors[i * 3 + 1] * fade
      this.colors[i * 3 + 2] = this.baseColors[i * 3 + 2] * fade
      this.sizes[i] = this.baseSize[i] * (0.35 + 0.65 * fade)
    }
    this.activeCount = active
    this.geometry.attributes.position.needsUpdate = true
    this.geometry.attributes.color.needsUpdate = true
    this.geometry.attributes.aSize.needsUpdate = true
  }
}

/** Layered cinematic explosion: flash, shockwaves, fireballs, smoke, debris chunks and embers. */
export class ExplosionSystem {
  constructor(scene, factory, particles) {
    this.scene = scene
    this.factory = factory
    this.particles = particles
    this.group = new THREE.Group()
    this.group.name = 'explosion-system'
    this.group.visible = false
    this.scene.add(this.group)
    this.items = []
    this.rings = []
    this.chunks = []
    this.active = false
    this.age = 0
    this.scale = 1
    this.rng = Math.random
    this.chunkGeos = [
      new THREE.TetrahedronGeometry(0.32, 0),
      new THREE.OctahedronGeometry(0.27, 0),
      new THREE.BoxGeometry(0.52, 0.12, 0.34),
      new THREE.BoxGeometry(0.34, 0.34, 0.06),
    ]
    this.chunkMats = [
      factory.makeDebrisChunkMaterial?.('rock') || new THREE.MeshStandardMaterial({ color: 0x4a3c35, roughness: 0.9, emissive: 0x8a2a00, emissiveIntensity: 0.8 }),
      new THREE.MeshStandardMaterial({ color: 0x9aa1ac, roughness: 0.5, metalness: 0.4, emissive: 0x5b1d00, emissiveIntensity: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0x0d2a5e, roughness: 0.4, metalness: 0.4, emissive: 0x7a2600, emissiveIntensity: 0.55 }),
    ]
  }

  clear() {
    this.group.visible = false
    this.active = false
    for (const item of this.items) {
      if (item.sprite) {
        item.sprite.material.dispose?.()
      }
    }
    for (const ring of this.rings) {
      ring.mesh?.material?.dispose?.()
      if (ring.mesh) this.group.remove(ring.mesh)
    }
    for (const chunk of this.chunks) this.group.remove(chunk.mesh)
    this.items = []
    this.rings = []
    this.chunks = []
    while (this.group.children.length) this.group.remove(this.group.children[0])
  }

  addSpriteItem(config) {
    const sprite = new THREE.Sprite(config.material)
    sprite.position.copy(config.p0)
    sprite.scale.setScalar(config.s0)
    sprite.renderOrder = config.renderOrder ?? 6
    this.group.add(sprite)
    this.items.push({ ...config, sprite })
    return sprite
  }

  spawn(position, { scale = 1, kind = 'earth', rng = Math.random } = {}) {
    this.clear()
    this.active = true
    this.age = 0
    this.scale = scale
    this.kind = kind
    this.rng = rng
    this.group.position.copy(position)
    this.group.visible = true

    const fireTextures = this.factory.fireTextures
    const smokeTexture = this.factory.smokeTexture
    const glowTexture = this.factory.glowTexture
    const warm = kind === 'earth'

    // white-hot flash
    const flashMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: warm ? 0xfff4d8 : 0xffd2a0,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    })
    this.addSpriteItem({
      material: flashMat,
      p0: new THREE.Vector3(0, 0, 1.2),
      p1: new THREE.Vector3(0, 0, 1.2),
      s0: 5 * scale,
      s1: 34 * scale,
      o0: 1,
      o1: 0,
      delay: 0,
      life: 0.42,
      ease: easeOutQuint,
      renderOrder: 12,
      fade: 'out',
    })

    // expanding shockwaves
    const ringSpecs = [
      { color: 0xffd9a0, delay: 0.03, life: 0.78, end: 17 * scale, thickness: 0.6, opacity: 0.95 },
      { color: 0xff7a30, delay: 0.14, life: 0.66, end: 11.5 * scale, thickness: 1.2, opacity: 0.7 },
    ]
    for (const spec of ringSpecs) {
      const material = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      })
      const ring = new THREE.Mesh(new THREE.RingGeometry(1 - 0.045 * spec.thickness, 1, 96), material)
      ring.renderOrder = 4
      ring.visible = false
      this.group.add(ring)
      this.rings.push({ mesh: ring, ...spec, age: 0 })
    }

    // fireballs flung out from the core
    const fireCount = warm ? 15 : 8
    for (let i = 0; i < fireCount; i++) {
      const angle = rng() * TAU
      const elev = (rng() - 0.35) * 1.1
      const speed = (2.2 + rng() * 7.5) * scale
      const dist = 1.6 + rng() * 4.4
      const p0 = new THREE.Vector3((rng() - 0.5) * 1.8 * scale, (rng() - 0.5) * 1.3 * scale, (rng() - 0.5) * 1.2)
      const p1 = new THREE.Vector3(
        Math.cos(angle) * speed * dist * 0.55,
        Math.sin(angle) * speed * dist * 0.45 + 1.3 * scale + elev,
        (rng() - 0.5) * 3.2,
      )
      const additive = i % 3 !== 0
      const fireMat = new THREE.SpriteMaterial({
        map: fireTextures[Math.floor(rng() * fireTextures.length)],
        color: additive ? 0xffffff : 0xffd7b0,
        transparent: true,
        opacity: 0,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        depthWrite: false,
        depthTest: true,
      })
      const s0 = (1.6 + rng() * 2.4) * scale
      this.addSpriteItem({
        material: fireMat,
        p0,
        p1,
        s0,
        s1: s0 * (2.1 + rng() * 1.8),
        o0: 0.95,
        o1: 0,
        delay: 0.02 + rng() * 0.16,
        life: 0.95 + rng() * 1.35,
        ease: easeOutCubic,
        fade: 'out',
        renderOrder: additive ? 8 : 7,
      })
    }

    // dark smoke plumes
    const smokeCount = warm ? 13 : 8
    for (let i = 0; i < smokeCount; i++) {
      const angle = rng() * TAU
      const radius = (0.6 + rng() * 2.6) * scale
      const p0 = new THREE.Vector3(Math.cos(angle) * radius * 0.35, Math.sin(angle) * radius * 0.3, -0.3 - rng() * 0.8)
      const p1 = new THREE.Vector3(Math.cos(angle) * radius * 1.8, Math.abs(Math.sin(angle)) * radius + (3.5 + rng() * 4.8) * scale, -1.4 - rng() * 2)
      const smokeMat = new THREE.SpriteMaterial({
        map: smokeTexture,
        color: new THREE.Color().setHSL(0.06, 0.13, 0.12 + rng() * 0.12),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: true,
      })
      const s0 = (2.2 + rng() * 1.8) * scale
      this.addSpriteItem({
        material: smokeMat,
        p0,
        p1,
        s0,
        s1: s0 * (2.4 + rng() * 1.4),
        o0: 0.6,
        o1: 0,
        delay: 0.16 + rng() * 0.4,
        life: 2.6 + rng() * 2.2,
        ease: easeOutCubic,
        fade: 'inout',
        renderOrder: 5,
      })
    }

    // persistent glowing crater core + lazy smoke columns (only for Earth impacts)
    if (warm) {
      for (const [dx, scaleBase, color, phase] of [
        [0, 8.5, 0xff6b24, 0],
        [-2.2, 5.2, 0xffa24a, 1.7],
        [2.6, 4.4, 0xff4e1a, 3.1],
      ]) {
        const mat = new THREE.SpriteMaterial({
          map: glowTexture,
          color,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          depthTest: true,
        })
        this.addSpriteItem({
          material: mat,
          p0: new THREE.Vector3(dx * scale, -1.05 * scale, 1.0),
          p1: new THREE.Vector3(dx * scale, -1.05 * scale, 1.0),
          s0: scaleBase * scale,
          s1: scaleBase * scale,
          o0: 0.72,
          o1: 0.72,
          delay: 0.35,
          life: 1e9,
          ease: easeOutCubic,
          fade: 'loop',
          loopBase: 0.36,
          loopPhase: phase,
          renderOrder: 6,
        })
      }
      for (const [dx, size, delay, phase, period] of [
        [-3.6, 8.5, 0.9, 0.2, 6.4],
        [1.6, 10, 1.2, 0.42, 7.8],
        [4.6, 7.2, 1.3, 0.68, 5.6],
      ]) {
        const mat = new THREE.SpriteMaterial({
          map: smokeTexture,
          color: 0x241f1d,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          depthTest: true,
        })
        this.addSpriteItem({
          material: mat,
          p0: new THREE.Vector3(dx * scale * 0.55, 0.4 * scale, 0.3),
          p1: new THREE.Vector3(dx * scale, (7.2 + rng() * 2) * scale, 0.9),
          s0: size * scale * 0.55,
          s1: size * scale * 1.35,
          o0: 0.46,
          o1: 0.46,
          delay,
          life: 1e9,
          ease: easeOutCubic,
          fade: 'loop',
          loopPeriod: period,
          loopPhase: phase,
          renderOrder: 5,
        })
      }
    }

    // physical-ish debris chunks
    const chunkCount = warm ? 14 : 7
    for (let i = 0; i < chunkCount; i++) {
      const mesh = new THREE.Mesh(
        this.chunkGeos[Math.floor(rng() * this.chunkGeos.length)],
        this.chunkMats[Math.floor(rng() * this.chunkMats.length)],
      )
      const angle = rng() * TAU
      const speed = (2.8 + rng() * 9) * scale
      const z = (rng() - 0.5) * 2
      mesh.position.set((rng() - 0.5) * scale, (rng() - 0.5) * scale, z)
      mesh.scale.setScalar((0.65 + rng() * 0.9) * scale)
      mesh.rotation.set(rng() * 6, rng() * 6, rng() * 6)
      this.group.add(mesh)
      this.chunks.push({
        mesh,
        vel: new THREE.Vector3(Math.cos(angle) * speed, Math.sin(angle) * speed + 2.5 * scale, (rng() - 0.5) * 2),
        rot: new THREE.Vector3((rng() - 0.5) * 7, (rng() - 0.5) * 7, (rng() - 0.5) * 7),
        life: 1.8 + rng() * 1.6,
        maxLife: 3.4,
      })
    }

    // ember burst through the shared world-space pool
    const worldPos = this.group.position
    const emberCount = warm ? 150 : 70
    for (let i = 0; i < emberCount; i++) {
      const theta = rng() * TAU
      const u = rng() * 2 - 1
      const s = Math.sqrt(1 - u * u)
      const speed = (3.5 + Math.pow(rng(), 0.6) * 19) * scale
      const dirX = Math.cos(theta) * s
      const dirY = Math.abs(u) * 0.8 + 0.12
      const dirZ = Math.sin(theta) * s * 0.45
      const heat = rng()
      const r = 1.0
      const g = 0.42 + heat * 0.45
      const b = 0.08 + heat * heat * 0.42
      this.particles.emit(
        worldPos.x + dirX * 0.6 * scale,
        worldPos.y + dirY * 0.6 * scale,
        worldPos.z + 0.5 + dirZ * 0.6,
        dirX * speed,
        dirY * speed + 1.8,
        dirZ * speed + 1.5,
        0.75 + rng() * 1.7,
        (0.16 + rng() * 0.32) * scale,
        r,
        g,
        b,
        { gravity: 4.2, drag: 0.982, fadePower: 0.9 },
      )
    }
  }

  update(dt) {
    if (!this.active) return
    this.age += dt
    const rng = this.rng

    // sprites
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i]
      const sprite = item.sprite
      if (!sprite) continue
      const age = this.age - item.delay
      if (age < 0) {
        sprite.visible = false
        continue
      }
      sprite.visible = true
      if (item.fade === 'loop') {
        const tIn = clamp(age / 0.9, 0, 1)
        if (item.loopPeriod) {
          const cycle = ((age / item.loopPeriod + (item.loopPhase || 0)) % 1 + 1) % 1
          const e = easeOutCubic(cycle)
          sprite.position.lerpVectors(item.p0, item.p1, e)
          sprite.scale.setScalar(item.s0 + (item.s1 - item.s0) * e)
          sprite.material.opacity = item.o0 * tIn * Math.pow(Math.sin(cycle * Math.PI), 0.85)
        } else {
          const pulse = 0.72 + 0.28 * Math.sin(age * 0.9 + (item.loopPhase || 0))
          sprite.material.opacity = item.o0 * tIn * pulse
          sprite.position.copy(item.p0)
          sprite.scale.setScalar(item.s0)
        }
        continue
      }
      const t = age / item.life
      if (t >= 1) {
        this.group.remove(sprite)
        sprite.material.dispose?.()
        this.items.splice(i, 1)
        continue
      }
      const e = (item.ease || easeOutCubic)(t)
      sprite.position.lerpVectors(item.p0, item.p1, e)
      sprite.scale.setScalar(item.s0 + (item.s1 - item.s0) * e)
      if (item.fade === 'inout') {
        const fadeIn = clamp(t / 0.12, 0, 1)
        sprite.material.opacity = item.o0 * fadeIn * Math.pow(1 - t, 1.25)
      } else {
        sprite.material.opacity = item.o0 + (item.o1 - item.o0) * Math.pow(t, 0.72)
      }
    }

    // shockwave rings
    for (const ring of this.rings) {
      const age = this.age - ring.delay
      if (age < 0) continue
      const t = age / ring.life
      if (t >= 1) {
        ring.mesh.visible = false
        continue
      }
      ring.mesh.visible = true
      const e = easeOutQuint(t)
      ring.mesh.scale.setScalar(0.5 + (ring.end - 0.5) * e)
      ring.mesh.position.set(0, 0, 0.4)
      ring.mesh.material.opacity = ring.opacity * Math.pow(1 - t, 1.6)
    }

    if (!this.materialCleared && this.age > 3.2) {
      this.materialCleared = true
    }

    // debris chunks
    for (let i = this.chunks.length - 1; i >= 0; i--) {
      const chunk = this.chunks[i]
      chunk.life -= dt
      if (chunk.life <= 0) {
        this.group.remove(chunk.mesh)
        this.chunks.splice(i, 1)
        continue
      }
      chunk.vel.y -= 8.5 * this.scale * dt
      chunk.mesh.position.addScaledVector(chunk.vel, dt)
      chunk.mesh.rotation.x += chunk.rot.x * dt
      chunk.mesh.rotation.y += chunk.rot.y * dt
      chunk.mesh.rotation.z += chunk.rot.z * dt
      const fade = clamp(chunk.life / 0.6, 0, 1)
      chunk.mesh.scale.multiplyScalar(1)
      chunk.mesh.visible = fade > 0.02
      if (chunk.life < 0.6) chunk.mesh.scale.setScalar(Math.max(0.01, chunk.mesh.scale.x * (0.985 + rng() * 0.005)))
    }
  }
}
