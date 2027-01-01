import * as THREE from '../vendor/three.module.min.js'
import {
  makeGlowTexture,
  makeRadiatorTexture,
  makeSolarPanelTexture,
} from './utils.js'

const PI = Math.PI

function shaded(material, geometry) {
  const mesh = new THREE.Mesh(geometry, material)
  return mesh
}

/**
 * Builds a stylised International Space Station from primitives.
 * Layout: long truss along X at y=+0.35, pressurised modules along Z at y=-0.32,
 * eight photovoltaic wings on four masts, and two pairs of white radiators.
 */
export function buildISS() {
  const rig = new THREE.Group()
  rig.name = 'iss-rig'
  const model = new THREE.Group()
  model.name = 'iss-model'
  rig.add(model)

  const glowTexture = makeGlowTexture(128, [
    [0, 'rgba(255,255,255,1)'],
    [0.22, 'rgba(255,255,255,0.85)'],
    [0.5, 'rgba(255,255,255,0.32)'],
    [1, 'rgba(255,255,255,0)'],
  ])

  const materials = {
    hull: new THREE.MeshStandardMaterial({ color: 0xe9e4d8, roughness: 0.6, metalness: 0.16 }),
    hullShade: new THREE.MeshStandardMaterial({ color: 0xb8bcc2, roughness: 0.58, metalness: 0.22 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x8c95a3, roughness: 0.36, metalness: 0.45 }),
    truss: new THREE.MeshStandardMaterial({ color: 0x7b8594, roughness: 0.42, metalness: 0.42 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x343b46, roughness: 0.5, metalness: 0.4 }),
    gold: new THREE.MeshStandardMaterial({
      color: 0xd79a32,
      roughness: 0.38,
      metalness: 0.5,
      emissive: 0x2c1600,
      emissiveIntensity: 0.35,
    }),
    solar: new THREE.MeshStandardMaterial({
      map: makeSolarPanelTexture(false),
      color: 0xffffff,
      roughness: 0.36,
      metalness: 0.32,
      side: THREE.DoubleSide,
      emissive: 0x0a1c46,
      emissiveIntensity: 0.5,
    }),
    radiator: new THREE.MeshStandardMaterial({
      map: makeRadiatorTexture(),
      color: 0xffffff,
      roughness: 0.66,
      metalness: 0.12,
      side: THREE.DoubleSide,
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x0a1a31,
      roughness: 0.16,
      metalness: 0.55,
      emissive: 0x0c2548,
      emissiveIntensity: 0.65,
    }),
  }

  // ---------------------------------------------------------------- truss
  const truss = new THREE.Group()
  truss.name = 'truss'
  truss.position.set(0, 0.36, -0.04)
  model.add(truss)

  const beam = shaded(materials.truss, new THREE.BoxGeometry(6.6, 0.15, 0.17))
  truss.add(beam)
  const railGeo = new THREE.BoxGeometry(6.62, 0.038, 0.038)
  for (const y of [-0.13, 0.13]) {
    for (const z of [-0.085, 0.085]) {
      const rail = shaded(materials.truss, railGeo)
      rail.position.set(0, y, z)
      truss.add(rail)
    }
  }
  const strutGeo = new THREE.BoxGeometry(0.034, 0.27, 0.034)
  const diagGeo = new THREE.BoxGeometry(0.42, 0.026, 0.026)
  let index = 0
  for (let x = -3.14; x <= 3.141; x += 0.393) {
    const strut = shaded(materials.steel, strutGeo)
    strut.position.set(x, 0, 0.075)
    truss.add(strut)
    if (Math.abs(x) < 3.15) {
      const diag = shaded(materials.steel, diagGeo)
      diag.position.set(x + 0.196, 0, 0.079)
      diag.rotation.z = index % 2 === 0 ? 0.58 : -0.58
      truss.add(diag)
    }
    index++
  }
  // little equipment boxes riding the truss
  for (const [x, w] of [[-0.95, 0.42], [-0.36, 0.3], [0.42, 0.46], [1.0, 0.34], [1.62, 0.26]]) {
    const box = shaded(x % 0.2 > 0.1 ? materials.hullShade : materials.hull, new THREE.BoxGeometry(w, 0.26, 0.3))
    box.position.set(x, 0.02, 0.02)
    truss.add(box)
  }

  // ---------------------------------------------------------------- modules
  const modules = new THREE.Group()
  modules.name = 'modules'
  modules.position.set(0, -0.3, 0)
  model.add(modules)

  const addModule = (radius, length, z, material, { segments = 18, rings = true } = {}) => {
    const cylinder = shaded(material, new THREE.CylinderGeometry(radius, radius, length, segments, 1, false))
    cylinder.rotation.x = PI / 2
    cylinder.position.set(0, 0, z)
    modules.add(cylinder)
    if (rings) {
      for (const offset of [-length * 0.42, 0, length * 0.42]) {
        const ring = shaded(materials.steel, new THREE.TorusGeometry(radius + 0.012, 0.022, 6, 22))
        ring.position.set(0, 0, z + offset)
        modules.add(ring)
      }
    }
    return cylinder
  }

  // aft docking node nearest the camera
  addModule(0.37, 0.58, 0.72, materials.hull)
  const dockingCone = shaded(materials.hullShade, new THREE.CylinderGeometry(0.18, 0.26, 0.24, 14))
  dockingCone.rotation.x = PI / 2
  dockingCone.position.set(0, 0, 1.13)
  modules.add(dockingCone)
  const dockRing = shaded(materials.steel, new THREE.TorusGeometry(0.19, 0.035, 7, 18))
  dockRing.position.set(0, 0, 1.255)
  modules.add(dockRing)

  // main laboratory
  addModule(0.34, 1.12, 0.04, materials.hull, { segments: 20 })
  // gold-foil joint collars
  for (const z of [-0.46, 0.46]) {
    const collar = shaded(materials.gold, new THREE.CylinderGeometry(0.355, 0.355, 0.14, 20))
    collar.rotation.x = PI / 2
    collar.position.set(0, 0, z)
    modules.add(collar)
  }
  // second node and forward laboratory
  addModule(0.365, 0.48, -0.72, materials.hullShade)
  addModule(0.3, 0.72, -1.26, materials.hull)
  const fwdCap = shaded(materials.gold, new THREE.CylinderGeometry(0.27, 0.3, 0.16, 16))
  fwdCap.rotation.x = PI / 2
  fwdCap.position.set(0, 0, -1.66)
  modules.add(fwdCap)

  // lateral labs along X
  for (const side of [-1, 1]) {
    const lateral = shaded(side < 0 ? materials.hullShade : materials.hull, new THREE.CylinderGeometry(0.27, 0.27, 1.04, 16))
    lateral.rotation.z = PI / 2
    lateral.position.set(side * 0.95, -0.04, -0.24)
    modules.add(lateral)
    const cap = shaded(materials.gold, new THREE.CylinderGeometry(0.24, 0.27, 0.16, 16))
    cap.rotation.z = PI / 2
    cap.position.set(side * 1.52, -0.04, -0.24)
    modules.add(cap)
    for (const ringX of [0.58, 0.95, 1.32]) {
      const ring = shaded(materials.steel, new THREE.TorusGeometry(0.283, 0.02, 6, 20))
      ring.rotation.y = PI / 2
      ring.position.set(side * ringX, -0.04, -0.24)
      modules.add(ring)
    }
  }

  // structural post joining the module stack to the truss
  const post = shaded(materials.dark, new THREE.CylinderGeometry(0.15, 0.18, 0.36, 12))
  post.position.set(0, 0.25, -0.48)
  modules.add(post)

  // cupola looking down at Earth
  const cupolaBase = shaded(materials.hullShade, new THREE.CylinderGeometry(0.24, 0.27, 0.18, 14))
  cupolaBase.position.set(0.06, -0.39, 0.36)
  modules.add(cupolaBase)
  const cupolaDome = shaded(materials.glass, new THREE.SphereGeometry(0.235, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2))
  cupolaDome.position.set(0.06, -0.48, 0.36)
  modules.add(cupolaDome)
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2
    const pane = shaded(materials.glass, new THREE.BoxGeometry(0.15, 0.15, 0.02))
    pane.position.set(0.06 + Math.cos(angle) * 0.215, -0.55, 0.36 + Math.sin(angle) * 0.215)
    pane.rotation.y = -angle + PI / 2
    pane.lookAt(pane.position.x + Math.cos(angle), pane.position.y, pane.position.z + Math.sin(angle))
    pane.rotateX(Math.PI / 2.4)
    modules.add(pane)
  }

  // antenna mast and dish on top of the forward node
  const mast = shaded(materials.steel, new THREE.CylinderGeometry(0.025, 0.035, 0.68, 8))
  mast.position.set(0.42, 0.5, -0.84)
  mast.rotation.z = -0.16
  modules.add(mast)
  const dish = shaded(materials.hull, new THREE.SphereGeometry(0.26, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.6))
  dish.position.set(0.48, 0.84, -0.84)
  dish.rotation.set(-0.8, 0, -0.3)
  dish.material = materials.hull
  modules.add(dish)
  const dishRim = shaded(materials.dark, new THREE.TorusGeometry(0.25, 0.018, 6, 24))
  dishRim.position.copy(dish.position)
  dishRim.rotation.copy(dish.rotation)
  modules.add(dishRim)

  // ---------------------------------------------------------------- solar wings
  const wings = new THREE.Group()
  wings.name = 'solar-wings'
  model.add(wings)

  const panelWidth = 0.385
  const panelHeight = 1.68
  const panelGeo = new THREE.BoxGeometry(panelWidth, panelHeight, 0.034)
  const frameGeo = new THREE.BoxGeometry(panelWidth + 0.03, 0.045, 0.045)
  const mastGeo = new THREE.BoxGeometry(0.045, 3.92, 0.045)
  const mastNodes = []

  const wingConfigs = [
    { x: -2.94, tilt: 0.38 },
    { x: -2.08, tilt: -0.3 },
    { x: 2.08, tilt: 0.3 },
    { x: 2.94, tilt: -0.38 },
  ]

  for (const cfg of wingConfigs) {
    // continuous central mast through both blankets
    const mast = shaded(materials.truss, mastGeo)
    mast.position.set(cfg.x, 0.34, -0.02)
    wings.add(mast)
    const hub = shaded(materials.dark, new THREE.BoxGeometry(0.16, 0.2, 0.22))
    hub.position.set(cfg.x, 0.36, 0.0)
    wings.add(hub)
    mastNodes.push(hub)
    for (const dir of [-1, 1]) {
      const wing = new THREE.Group()
      wing.position.set(cfg.x, 0.36, 0.0)
      wing.rotation.y = cfg.tilt
      wing.rotation.z = dir * 0.012
      wings.add(wing)

      // rotor box at mast root
      const rotor = shaded(materials.steel, new THREE.BoxGeometry(0.2, 0.14, 0.14))
      wing.add(rotor)

      const panelCenter = dir * (0.12 + panelHeight / 2)
      for (const side of [-1, 1]) {
        const panel = shaded(materials.solar, panelGeo)
        panel.position.set(side * 0.214, panelCenter, 0.012)
        panel.castShadow = false
        wing.add(panel)
        for (const edge of [-1, 1]) {
          const tip = shaded(materials.steel, frameGeo)
          tip.position.set(side * 0.214, panelCenter + edge * (panelHeight / 2 + 0.012), 0.012)
          wing.add(tip)
        }
      }
      // central boom spine between the two blankets
      const spine = shaded(materials.steel, new THREE.BoxGeometry(0.045, panelHeight + 0.08, 0.06))
      spine.position.set(0, panelCenter, 0.01)
      wing.add(spine)
      // cross ties
      for (const t of [0.25, 0.5, 0.75]) {
        const tie = shaded(materials.steel, new THREE.BoxGeometry(0.82, 0.026, 0.04))
        tie.position.set(0, 0.36 + dir * (0.12 + panelHeight * t), 0.02)
        // ties sit in model-space through the wing rotation, so add them to wing with local y
        tie.position.y = dir * (0.12 + panelHeight * t)
        wing.add(tie)
      }
    }
  }

  // ---------------------------------------------------------------- radiators
  const radiators = new THREE.Group()
  radiators.name = 'radiators'
  model.add(radiators)
  const radiatorGeo = new THREE.BoxGeometry(0.38, 1.16, 0.028)
  const radiatorFrameGeo = new THREE.BoxGeometry(0.42, 0.045, 0.045)
  for (const x of [-1.32, 1.32]) {
    for (const dir of [-1, 1]) {
      const radiator = new THREE.Group()
      radiator.position.set(x, 0.36 + dir * 0.5, 0.13)
      radiator.rotation.y = x < 0 ? 0.28 : -0.28
      radiators.add(radiator)
      const panel = shaded(materials.radiator, radiatorGeo)
      panel.position.y = dir * 0.56
      radiator.add(panel)
      for (const edge of [-1, 1]) {
        const frame = shaded(materials.steel, radiatorFrameGeo)
        frame.position.y = dir * (0.56 + edge * 0.59)
        radiator.add(frame)
      }
      const link = shaded(materials.truss, new THREE.BoxGeometry(0.07, 0.26, 0.07))
      link.position.y = -dir * 0.08
      radiator.add(link)
    }
  }

  // small gold radiator/truss accents near the centre to catch warm light
  for (const side of [-1, 1]) {
    const box = shaded(materials.gold, new THREE.BoxGeometry(0.32, 0.2, 0.26))
    box.position.set(side * 1.68, 0.36, 0.02)
    model.add(box)
    const box2 = shaded(materials.hullShade, new THREE.BoxGeometry(0.26, 0.28, 0.34))
    box2.position.set(side * 0.7, 0.4, -0.16)
    model.add(box2)
  }

  // ---------------------------------------------------------------- nav lights
  const navLights = []
  const addNavLight = (x, color, scale, phase) => {
    const material = new THREE.SpriteMaterial({
      map: glowTexture,
      color,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.9,
    })
    const sprite = new THREE.Sprite(material)
    sprite.position.set(x, 0.36, 0.14)
    sprite.scale.setScalar(scale)
    model.add(sprite)
    navLights.push({ sprite, material, phase })
  }
  addNavLight(3.36, 0xff3a3a, 0.55, 0)
  addNavLight(-3.36, 0x52ff8a, 0.55, 1.7)
  addNavLight(0.0, 0xffffff, 0.45, 0.8)

  // ---------------------------------------------------------------- reentry effects
  const plasmaGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xff5a1f,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
    }),
  )
  plasmaGlow.position.set(0, -0.2, -1.25)
  plasmaGlow.scale.setScalar(6.6)
  plasmaGlow.renderOrder = 2
  model.add(plasmaGlow)

  const plasmaCore = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffe6bd,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    }),
  )
  plasmaCore.position.set(0, -0.35, -0.7)
  plasmaCore.scale.setScalar(2.3)
  plasmaCore.renderOrder = 3
  model.add(plasmaCore)

  const shockMaterial = new THREE.MeshBasicMaterial({
    color: 0xff7a2e,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
    depthTest: true,
  })
  const shockRing = new THREE.Mesh(new THREE.RingGeometry(1.95, 2.12, 72, 1, 0, Math.PI * 2), shockMaterial)
  shockRing.position.set(0, -0.25, -1.05)
  shockRing.renderOrder = 1
  model.add(shockRing)

  const shockRingOuter = new THREE.Mesh(
    new THREE.RingGeometry(2.46, 2.52, 72, 1, 0, Math.PI * 2),
    shockMaterial.clone(),
  )
  shockRingOuter.position.set(0, -0.25, -1.06)
  shockRingOuter.renderOrder = 1
  model.add(shockRingOuter)

  return {
    rig,
    model,
    materials,
    navLights,
    plasmaGlow,
    plasmaCore,
    shockRing,
    shockRingOuter,
    glowTexture,
  }
}
