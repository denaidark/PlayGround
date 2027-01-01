import * as THREE from '../vendor/three.module.min.js'
import { GameAudio } from './audio.js'
import { EARTH_RADIUS, createEarth, createStarfield, createSun } from './earth.js'
import { buildISS } from './station.js'
import { ExplosionSystem, ParticlePool, createObjectFactory } from './objects.js'
import {
  TAU,
  clamp,
  damp,
  easeInCubic,
  easeOutCubic,
  easeOutQuint,
  formatNumber,
  lerp,
  makeStarTexture,
  mulberry32,
  randInt,
  randRange,
  smoothstep,
} from './utils.js'

// ─────────────────────────────────────────────────────────────────────────────
//  Mission constants
// ─────────────────────────────────────────────────────────────────────────────
const TOTAL_DISTANCE = 2850
const FINAL_TARGET_S = 2680
const CRASH_S = 2762
const SPAWN_HORIZON = 165
const SPEED_BASE = 36
const SPEED_GAIN = 32
const START_HEAT = 3
const START_VENTS = 2
const MAX_VENTS = 3
const PERFECT_DIST = 0.58
const GOOD_DIST = 1.28
const EDGE_DIST = 2.05
const GATE_BASE = { perfect: 300, good: 150, edge: 60, miss: 0 }
const TARGET_BASE = { perfect: 1500, good: 700, edge: 250, miss: 0 }
const RANKS = [
  ['S', 26000],
  ['A', 16000],
  ['B', 8500],
  ['C', 3500],
]
const STORAGE_KEY = 'issdown-best'

const PLAY_X = 4.25
const PLAY_Y_MIN = -2.35
const PLAY_Y_MAX = 2.75
const MAX_SPEED = 5.4
const VENT_HEAT = 45
const VENT_SHIELD = 1.6
const DEBRIS_DAMAGE = 20
const COOLANT_HEAL = 15
const COOLANT_SCORE = 150
const HIT_RADIUS = 0.46

const EARTH_START = new THREE.Vector3(1.65, -34.5, -52)
const EARTH_END = new THREE.Vector3(0.45, -26.0, -34)
const END_CAM_POS = new THREE.Vector3(-1.2, 3.4, 8.3)
const END_CAM_LOOK = new THREE.Vector3(-3.6, -0.5, -12)

/** Where the cinematic ending camera should see the fireball strike the Earth. */
function computeImpactPoint(fovDeg = 54, aspect = 1.6) {
  const forward = END_CAM_LOOK.clone().sub(END_CAM_POS).normalize()
  const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize()
  const up = new THREE.Vector3().crossVectors(right, forward).normalize()
  const tanV = Math.tan((fovDeg * Math.PI) / 360)
  const tanH = tanV * aspect
  // aim slightly right of centre and just above the horizon line so the
  // result panel on the left never covers the blast
  const dir = forward
    .clone()
    .addScaledVector(right, tanH * 0.32)
    .addScaledVector(up, -tanV * 0.04)
    .normalize()
  const oc = END_CAM_POS.clone().sub(EARTH_END)
  const b = oc.dot(dir)
  const c = oc.lengthSq() - 32.05 * 32.05
  const disc = b * b - c
  const t = disc > 0 ? -b - Math.sqrt(disc) : 22
  // float the blast slightly off the surface so its particles clear the globe
  return END_CAM_POS.clone().addScaledVector(dir, Math.max(8, t - 2.6))
}

const QUALITY_LABEL = { perfect: 'PERFECT', good: 'CLEAN', edge: 'GRAZE', miss: 'MISSED GATE' }
const GATE_FIRST_S = 255
const GATE_STEP = 152
const GATE_COUNT = 15

// ─────────────────────────────────────────────────────────────────────────────
//  DOM helpers
// ─────────────────────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id)
const dom = {
  app: $('app'),
  canvas: $('scene'),
  loading: $('loading'),
  loadingFill: $('loading-fill'),
  loadingSub: $('loading-sub'),
  menu: $('menu'),
  hud: $('hud'),
  result: $('result'),
  startBtn: $('start-btn'),
  retryBtn: $('retry-btn'),
  menuBtn: $('menu-btn'),
  muteBtn: $('mute-btn'),
  muteLabel: $('mute-label'),
  menuBestScore: $('menu-best-score'),
  menuBestRank: $('menu-best-rank'),
  menuHigh: $('menu-high'),
  menuRank: $('menu-rank'),
  timeLeft: $('time-left'),
  progressFill: $('progress-fill'),
  progressMarker: $('progress-marker'),
  score: $('score'),
  combo: $('combo'),
  comboX: $('combo-x'),
  comboLabel: $('combo-label'),
  altVal: $('alt-val'),
  velVal: $('vel-val'),
  heatBlock: $('heat-block'),
  heatVal: $('heat-val'),
  heatFill: $('heat-fill'),
  heatStatus: $('heat-status'),
  hullBlock: $('hull-block'),
  hullVal: $('hull-val'),
  hullFill: $('hull-fill'),
  hullStatus: $('hull-status'),
  ventCount: $('vent-count'),
  ventPips: $('vent-pips'),
  ventBtn: $('vent-btn'),
  ventMobile: $('vent-mobile'),
  ventMobileCount: $('vent-mobile-count'),
  callout: $('callout'),
  banner: $('banner'),
  flash: $('flash'),
  damage: $('damage-fx'),
  reentry: $('reentry-fx'),
  resultEyebrow: $('result-eyebrow'),
  resultTitle: $('result-title'),
  resultSub: $('result-sub'),
  rankBadge: $('rank-badge'),
  rankLetter: $('rank-letter'),
  resultScore: $('result-score'),
  newRecord: $('new-record'),
  statGates: $('stat-gates'),
  statCombo: $('stat-combo'),
  statImpact: $('stat-impact'),
  statHull: $('stat-hull'),
  statCoolant: $('stat-coolant'),
  statTime: $('stat-time'),
  resultFoot: $('result-foot'),
  toast: $('toast'),
}

const setText = (el, value) => {
  if (el && el.textContent !== value) el.textContent = value
}

function showElement(el, visible) {
  if (!el) return
  el.classList.toggle('is-hidden', !visible)
  if (el.hasAttribute('aria-hidden') || !visible) el.setAttribute('aria-hidden', visible ? 'false' : 'true')
}

function setBar(el, value) {
  if (el) el.style.width = `${clamp(value, 0, 100).toFixed(1)}%`
}

// ─────────────────────────────────────────────────────────────────────────────
//  Boot
// ─────────────────────────────────────────────────────────────────────────────
function showFatal(message) {
  dom.loading.classList.remove('is-done')
  setText(dom.loadingSub, message)
  const title = dom.loading.querySelector('.loading-title')
  if (title) title.textContent = 'SIGNAL LOST'
}

function boot() {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: dom.canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
  } catch (error) {
    console.error('[iss-down] WebGL init failed', error)
    showFatal('WEBGL UNAVAILABLE — ENABLE HARDWARE ACCELERATION AND RELOAD')
    return
  }
  renderer.setClearColor(0x02040b, 1)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const audio = new GameAudio()
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ── best-run record ────────────────────────────────────────────────────────
  let best = { score: 0, rank: '—' }
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (stored && Number.isFinite(stored.score) && stored.score > 0) {
      best = { score: Math.round(stored.score), rank: stored.rank || 'C' }
    }
  } catch {}
  const saveBest = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(best))
    } catch {}
  }
  function refreshBestUI() {
    setText(dom.menuBestScore, formatNumber(best.score))
    setText(dom.menuBestRank, best.score > 0 ? `BEST RANK ${best.rank}` : 'NO RUNS LOGGED')
    setText(dom.menuHigh, formatNumber(best.score))
    setText(dom.menuRank, best.score > 0 ? `RANK ${best.rank}` : 'UNRANKED')
  }
  refreshBestUI()

  // ── scene ──────────────────────────────────────────────────────────────────
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x02040b)
  const camera = new THREE.PerspectiveCamera(54, 1, 0.1, 420)
  camera.position.set(0.2, 0.8, 11.8)

  const loader = new THREE.TextureLoader()
  const earth = createEarth(loader)
  earth.group.position.copy(EARTH_START)
  earth.group.rotation.y = -1.15
  scene.add(earth.group)

  const stars = createStarfield(scene, makeStarTexture())
  const sun = createSun(scene)

  const sunLight = new THREE.DirectionalLight(0xfff0d8, 3.4)
  sunLight.position.set(26, 15, 13)
  scene.add(sunLight)
  const bounceLight = new THREE.DirectionalLight(0x4f8bff, 1.9)
  bounceLight.position.set(-7, -18, -6)
  scene.add(bounceLight)
  const rimLight = new THREE.DirectionalLight(0xff9a5e, 1.15)
  rimLight.position.set(-12, 5, 16)
  scene.add(rimLight)
  const ambientLight = new THREE.AmbientLight(0x62789c, 0.75)
  scene.add(ambientLight)

  const station = buildISS()
  station.rig.scale.setScalar(0.58)
  scene.add(station.rig)

  const factory = createObjectFactory(renderer)
  const particles = new ParticlePool(scene, factory.glowTexture, 560)
  const explosions = new ExplosionSystem(scene, factory, particles)

  // ── view / camera framing ──────────────────────────────────────────────────
  const view = { w: 1, h: 1, aspect: 1, fov: 54, camZ: 10.6, portrait: 1 }
  function updateView() {
    const w = Math.max(1, window.innerWidth)
    const h = Math.max(1, window.innerHeight)
    const aspect = w / h
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(w, h, false)
    const tanHalfH = Math.tan((54 * Math.PI) / 360) * 1.6
    const fov = clamp((2 * Math.atan(tanHalfH / aspect) * 180) / Math.PI, 50, 86)
    const portrait = aspect < 0.92 ? Math.min(1.5, 0.92 / aspect) : 1
    view.w = w
    view.h = h
    view.aspect = aspect
    view.fov = fov
    view.portrait = portrait
    view.camZ = 10.6 * portrait
    camera.aspect = aspect
    camera.fov = fov
    camera.updateProjectionMatrix()
    const scale = renderer.domElement.height / (2 * Math.tan((fov * Math.PI) / 360))
    particles.setViewportScale(scale)
  }
  updateView()
  window.addEventListener('resize', updateView)

  // ── game state ─────────────────────────────────────────────────────────────
  const state = {
    phase: 'boot',
    clock: 0,
    menuT: 0,
    progress: 0,
    entities: [],
    gatesTotal: 0,
    run: null,
    ending: null,
    flash: 0,
    damageFlash: 0,
    shake: 0,
    bannerTimer: 0,
    calloutTimer: 0,
    toastTimer: 0,
  }

  const player = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    prevX: 0,
    prevY: 0,
    roll: 0,
    pitch: 0,
    yaw: 0,
    shield: 0,
  }

  const cam = {
    pos: new THREE.Vector3(0.2, 0.8, 11.8),
    look: new THREE.Vector3(1.0, -0.4, -8),
    desiredPos: new THREE.Vector3(),
    desiredLook: new THREE.Vector3(),
  }

  const keys = new Set()
  let drag = null

  // initial placement so the very first frame is already composed
  placeStationMenu(0)

  // exported after functions are hoisted below
  window.__issDown = {
    get phase() {
      return state.phase
    },
    start: () => startRun(),
    menu: () => goToMenu(),
    debug: {
      run: () => state.run,
      state,
      player,
      get level() {
        return state.level
      },
      earth,
      jump(s) {
        if (state.phase === 'playing' && state.run) state.run.s = clamp(s, 0, CRASH_S - 1)
      },
      setHeat(v) {
        if (state.run) state.run.heat = clamp(v, 0, 100)
      },
      damage(n) {
        if (state.phase === 'playing') applyDamage(n, true)
      },
    },
  }

  // ── level generation ───────────────────────────────────────────────────────
  function buildLevel(seed) {
    const rng = mulberry32(seed)
    const gates = []
    let gx = randRange(rng, -0.8, 0.8)
    let gy = randRange(rng, -0.4, 0.5)
    for (let i = 0; i < GATE_COUNT; i++) {
      const t = i / (GATE_COUNT - 1)
      if (i > 0) {
        const xRange = lerp(1.9, 3.05, t)
        const yRange = lerp(0.9, 1.12, t)
        gx = clamp(gx + randRange(rng, -xRange, xRange), -3.25, 3.25)
        gy = clamp(gy + randRange(rng, -yRange, yRange), -1.55, 2.05)
      }
      const s = GATE_FIRST_S + i * GATE_STEP + (i > 0 ? randRange(rng, -16, 16) : 0)
      gates.push({ s, x: +gx.toFixed(3), y: +gy.toFixed(3), kind: 'gate', target: false })
    }

    const target = {
      s: FINAL_TARGET_S,
      x: +randRange(rng, -0.45, 0.45).toFixed(3),
      y: +randRange(rng, -0.25, 0.35).toFixed(3),
      kind: 'gate',
      target: true,
    }

    // Coolant canisters ride the racing line between gates so a tidy pilot can grab them
    const coolants = []
    for (const idx of [2, 5, 8, 11]) {
      const a = gates[idx]
      const b = gates[idx + 1]
      const mid = lerp(0.45, 0.6, rng())
      coolants.push({
        s: lerp(a.s, b.s, mid),
        x: clamp(lerp(a.x, b.x, mid) + randRange(rng, -1.25, 1.25), -3.4, 3.4),
        y: clamp(lerp(a.y, b.y, mid) + randRange(rng, -0.85, 0.85), -1.7, 2.2),
        kind: 'coolant',
      })
    }

    const reserved = gates.map(g => g.s).concat(target.s, coolants.map(c => c.s))
    const nearReserved = (s, pad) => reserved.some(rs => Math.abs(rs - s) < pad)
    const debrisTypes = ['shard', 'sat', 'rock', 'bolt']
    const debris = []
    let s = 372
    let guard = 0
    while (s < 2556 && guard < 90) {
      guard++
      if (!nearReserved(s, 34)) {
        debris.push({
          s,
          x: randRange(rng, -3.55, 3.55),
          y: randRange(rng, -1.7, 2.25),
          kind: 'debris',
          type: debrisTypes[randInt(rng, 0, debrisTypes.length - 1)],
        })
        if (rng() < 0.4) {
          const s2 = s + randRange(rng, 14, 22)
          if (s2 < 2550 && !nearReserved(s2, 24)) {
            debris.push({
              s: s2,
              x: randRange(rng, -3.5, 3.5),
              y: randRange(rng, -1.6, 2.2),
              kind: 'debris',
              type: debrisTypes[randInt(rng, 0, debrisTypes.length - 1)],
            })
          }
        }
      }
      s += randRange(rng, 74, 100)
    }
    debris.sort((a, b) => a.s - b.s)
    return { gates, target, debris, coolants }
  }

  // ── run objects (gates, target, debris, coolant) ───────────────────────────
  function clearEntities() {
    for (const e of state.entities) {
      if (e.mesh) {
        scene.remove(e.mesh)
        e.mesh.visible = false
      }
    }
    state.entities = []
  }

  function spawnEntities(level) {
    clearEntities()
    const add = (data, mesh, radius = 0) => {
      const entity = {
        ...data,
        mesh,
        radius,
        state: 'pending',
        evaluated: false,
        fade: 0,
        fadeMats: null,
        bob: Math.random() * TAU,
      }
      if (mesh) mesh.visible = false
      state.entities.push(entity)
    }
    for (const gate of level.gates) add(gate, factory.makeGate({ target: false }))
    add(level.target, factory.makeGate({ target: true }))
    for (const coolant of level.coolants) add(coolant, factory.makeCoolant(), 0.62)
    for (const d of level.debris) {
      const mesh = factory.makeDebris(d.type, Math.random)
      add({ ...d, radius: mesh.userData.radius }, mesh, mesh.userData.radius)
    }
    state.entities.sort((a, b) => a.s - b.s)
  }

  function activateEntity(e) {
    e.state = 'active'
    if (!e.mesh) return
    scene.add(e.mesh)
    e.mesh.visible = true
    e.mesh.scale.setScalar(1)
    e.mesh.position.set(e.x, e.y, -(e.s - (state.run ? state.run.s : 0)))
    if (e.kind === 'gate') {
      const ud = e.mesh.userData
      e.fadeMats = [
        { material: e.mesh.children[0].material, base: 1 },
        { material: ud.glowMat, base: ud.glowMat.opacity },
        { material: ud.faceMat, base: ud.faceMat.opacity },
        { material: ud.arcMat, base: ud.arcMat.opacity },
        { material: ud.halo.material, base: ud.halo.material.opacity },
      ]
      if (ud.label) e.fadeMats.push({ material: ud.label.material, base: ud.label.material.opacity })
      for (const entry of e.fadeMats) entry.material.transparent = true
    }
  }

  function retireEntity(e) {
    e.state = 'done'
    if (e.mesh) {
      scene.remove(e.mesh)
      e.mesh.visible = false
    }
  }

  function updateEntities(dt, prevS, s) {
    const t = state.clock
    const span = Math.max(1e-4, s - prevS)
    for (let i = state.entities.length - 1; i >= 0; i--) {
      const e = state.entities[i]
      if (e.state === 'done') {
        state.entities.splice(i, 1)
        continue
      }
      if (e.state === 'pending') {
        if (e.s - s > SPAWN_HORIZON) continue
        activateEntity(e)
      }
      const dz = -(e.s - s)
      const mesh = e.mesh
      if (!mesh) continue

      if (e.kind === 'gate') {
        const ud = mesh.userData
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.6 + ud.phase)
        ud.spinner.rotation.z += dt * (e.target ? 0.95 : 0.55)
        ud.faceMat.opacity = 0.72 + 0.16 * pulse
        ud.halo.material.opacity = 0.13 + 0.07 * pulse
        ud.label && (ud.label.position.y = 2.07 + 0.82 + Math.sin(t * 1.8 + ud.phase) * 0.06)
        mesh.position.set(e.x, e.y, dz)
        if (e.state === 'fading') {
          e.fade = Math.min(1, e.fade + dt / 0.36)
          const k = 1 - e.fade
          const eased = easeOutCubic(e.fade)
          mesh.scale.setScalar(1 + 0.3 * eased)
          for (const entry of e.fadeMats) entry.material.opacity = entry.base * k
          if (e.fade >= 1) retireEntity(e)
        }
      } else if (e.kind === 'debris') {
        const ud = mesh.userData
        mesh.rotation.x += ud.spin.x * dt
        mesh.rotation.y += ud.spin.y * dt
        mesh.rotation.z += ud.spin.z * dt
        if (ud.glow) ud.glow.material.opacity = 0.42 + 0.16 * Math.sin(t * 4.2 + ud.phase)
        mesh.position.set(e.x + Math.sin(t * 0.9 + e.bob) * 0.12, e.y + Math.cos(t * 1.1 + e.bob) * 0.1, dz)
        if (dz > 3.6) retireEntity(e)
      } else if (e.kind === 'coolant') {
        const ud = mesh.userData
        ud.cage.rotation.x += dt * 1.5
        ud.cage.rotation.y -= dt * 1.15
        ud.core.rotation.y += dt * 2.3
        ud.halo.material.opacity = 0.42 + 0.2 * Math.sin(t * 5 + ud.phase)
        mesh.position.set(e.x, e.y + Math.sin(t * 2 + e.bob) * 0.1, dz)
        if (dz > 3.6) retireEntity(e)
      }

      if (!e.evaluated && s >= e.s) {
        e.evaluated = true
        const f = clamp((e.s - prevS) / span, 0, 1)
        const ex = lerp(player.prevX, player.x, f)
        const ey = lerp(player.prevY, player.y, f)
        evaluateEntity(e, ex, ey, t)
      }
    }
  }

  // ── station visuals ────────────────────────────────────────────────────────
  const WARM_GLOW = new THREE.Color(0xff5a1f)
  const WARM_CORE = new THREE.Color(0xffe6bd)
  const COOL_GLOW = new THREE.Color(0x45e8ff)
  const COOL_CORE = new THREE.Color(0xd6fbff)

  function placeStationMenu(t) {
    station.rig.visible = true
    station.rig.position.set(1.95 + Math.sin(t * 0.21) * 0.1, 0.82 + Math.sin(t * 0.33) * 0.12, 2.15)
    station.rig.scale.setScalar(0.58)
    station.model.rotation.set(
      0.15 + Math.sin(t * 0.27) * 0.05,
      0.6 + Math.sin(t * 0.19) * 0.16,
      -0.3 + Math.sin(t * 0.23) * 0.05,
    )
    station.model.position.set(0, 0, 0)
    station.rig.rotation.set(0, 0, 0)
  }

  function updateStationFx(dt, heatNorm, power, shieldActive) {
    const t = state.clock
    for (const nav of station.navLights) {
      const s = Math.sin(t * 2.3 + nav.phase) * 0.5 + 0.5
      nav.material.opacity = 0.35 + 0.65 * Math.pow(s, 4)
    }
    const targetGlow = shieldActive ? COOL_GLOW : WARM_GLOW
    const targetCore = shieldActive ? COOL_CORE : WARM_CORE
    const k = 1 - Math.exp(-dt * 9)
    station.plasmaGlow.material.color.lerp(targetGlow, k)
    station.plasmaCore.material.color.lerp(targetCore, k)
    station.shockRing.material.color.lerp(targetGlow, k)
    station.shockRingOuter.material.color.lerp(targetGlow, k)

    const glowAmt = clamp(power * 0.85 + (shieldActive ? 0.4 : 0), 0, 1)
    station.plasmaGlow.material.opacity = glowAmt * (0.55 + 0.35 * heatNorm)
    station.plasmaGlow.scale.setScalar(5.2 + 3.2 * power + (shieldActive ? 0.8 : 0))
    station.plasmaCore.material.opacity = glowAmt * (0.5 + 0.3 * heatNorm) * (shieldActive ? 1.25 : 1)
    station.plasmaCore.scale.setScalar(2.0 + 1.4 * power)

    const wave = (t * 2.2) % 1
    station.shockRing.material.opacity = Math.max(0, power * (0.55 - wave * 0.45)) * (1 - wave * 0.3)
    station.shockRing.scale.setScalar(0.8 + wave * 0.45)
    station.shockRing.rotation.z += dt * 0.6
    const wave2 = (t * 1.35 + 0.5) % 1
    station.shockRingOuter.material.opacity = Math.max(0, power * (0.4 - wave2 * 0.32))
    station.shockRingOuter.scale.setScalar(0.82 + wave2 * 0.55)
  }

  // ── feedback helpers ───────────────────────────────────────────────────────
  const multiplierFor = chain => clamp(1 + Math.floor(Math.max(0, chain - 1) / 2), 1, 8)

  function showCallout(html, sub = '', variant = '', slow = false) {
    clearTimeout(state.calloutTimer)
    const el = dom.callout
    el.className = `callout ${variant}${slow ? ' slow' : ''}`
    el.innerHTML = sub ? `${html}<small>${sub}</small>` : html
    void el.offsetWidth
    el.classList.add('show')
    state.calloutTimer = window.setTimeout(() => el.classList.remove('show'), slow ? 1700 : 1150)
  }

  function showBanner(text, warn = false) {
    clearTimeout(state.bannerTimer)
    const el = dom.banner
    el.textContent = text
    el.classList.toggle('warn', warn)
    el.classList.remove('show')
    void el.offsetWidth
    el.classList.add('show')
    state.bannerTimer = window.setTimeout(() => el.classList.remove('show'), 2600)
  }

  function showToast(text, ms = 2400) {
    setText(dom.toast, text)
    dom.toast.classList.add('show')
    clearTimeout(state.toastTimer)
    state.toastTimer = window.setTimeout(() => dom.toast.classList.remove('show'), ms)
  }

  function spawnBurst(x, y, z, color = 0xffb060, count = 26, speed = 6) {
    const c = new THREE.Color(color)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TAU
      const u = Math.random() * 2 - 1
      const r = Math.sqrt(1 - u * u)
      const sp = speed * (0.3 + Math.random() * 0.9)
      particles.emit(
        x, y, z,
        Math.cos(a) * r * sp,
        Math.sin(a) * r * sp + 1.2,
        u * sp * 0.6,
        0.32 + Math.random() * 0.55,
        0.13 + Math.random() * 0.22,
        c.r, c.g, c.b,
        { drag: 0.965, gravity: 1.4, fadePower: 0.9 },
      )
    }
  }

  function bumpCombo() {
    const el = dom.combo
    el.classList.remove('bump')
    void el.offsetWidth
    el.classList.add('bump')
    clearTimeout(bumpCombo.timer)
    bumpCombo.timer = window.setTimeout(() => el.classList.remove('bump'), 380)
  }

  function updateComboHud() {
    const run = state.run
    if (!run) return
    setText(dom.comboX, `×${run.mult}`)
    setText(dom.comboLabel, `CHAIN ${run.chain}`)
    dom.combo.classList.toggle('hot', run.mult > 1)
  }

  function judge(distance) {
    if (distance <= PERFECT_DIST) return 'perfect'
    if (distance <= GOOD_DIST) return 'good'
    if (distance <= EDGE_DIST) return 'edge'
    return 'miss'
  }

  // ── entity pass evaluation ─────────────────────────────────────────────────
  function evaluateEntity(e, ex, ey) {
    const run = state.run
    if (!run) return

    if (e.kind === 'gate') {
      const dist = Math.hypot(ex - e.x, ey - e.y)
      const quality = judge(dist)
      e.state = 'fading'
      e.fade = 0

      if (e.target) {
        const mult = run.mult
        const points = TARGET_BASE[quality] * mult
        run.targetQuality = quality
        run.stats.impactBonus = points
        if (quality === 'miss') {
          run.chain = 0
          run.mult = 1
          audio.gate('miss')
          showCallout('TARGET MISSED', 'IMPACT POINT OFF-AXIS', 'target', true)
        } else {
          run.score += points
          run.chain++
          run.bestChain = Math.max(run.bestChain, run.chain)
          audio.gate(quality)
          const title = quality === 'perfect' ? 'BULLSEYE' : quality === 'good' ? 'IMPACT LOCKED' : 'OFF-CENTRE'
          const sub = quality === 'perfect'
            ? `DEORBIT LOCKED · +${formatNumber(points)}${mult > 1 ? ` · ×${mult}` : ''}`
            : `+${formatNumber(points)}${mult > 1 ? ` · ×${mult}` : ''} · TARGET HIT`
          showCallout(title, sub, 'target', true)
          spawnBurst(e.x, e.y, -(e.s - run.s), quality === 'perfect' ? 0xffe08a : 0xffa25a, 46, 7)
        }
        run.mult = multiplierFor(run.chain)
        run.bestMult = Math.max(run.bestMult, run.mult)
        updateComboHud()
      } else if (quality === 'miss') {
        run.chain = 0
        run.mult = 1
        run.stats.missed++
        audio.gate('miss')
        showCallout('MISSED GATE', 'CHAIN LOST', 'miss')
        updateComboHud()
      } else {
        const mult = run.mult
        const points = GATE_BASE[quality] * mult
        run.score += points
        run.chain++
        run.bestChain = Math.max(run.bestChain, run.chain)
        run.stats.gatesCleared++
        if (quality === 'perfect') run.heat = Math.max(0, run.heat - 2.5)
        run.mult = multiplierFor(run.chain)
        run.bestMult = Math.max(run.bestMult, run.mult)
        audio.gate(quality)
        const sub = `+${formatNumber(points)}${mult > 1 ? ` · ×${mult}` : ''}`
        showCallout(QUALITY_LABEL[quality], sub, quality)
        bumpCombo()
        spawnBurst(e.x, e.y, -(e.s - run.s), quality === 'perfect' ? 0xffe08a : 0x7ce8ff, quality === 'perfect' ? 34 : 18, 5)
        updateComboHud()
      }
      return
    }

    if (e.kind === 'debris') {
      const dist = Math.hypot(ex - e.x, ey - e.y)
      if (dist < e.radius + HIT_RADIUS) {
        if (player.shield > 0) {
          run.score += 40
          spawnBurst(e.x, e.y, -(e.s - run.s), 0x6ff4ff, 30, 7)
          showCallout('SHIELD DEFLECT', '+40', 'coolant')
          retireEntity(e)
        } else {
          applyDamage(DEBRIS_DAMAGE, false, e)
          retireEntity(e)
        }
      }
      return
    }

    if (e.kind === 'coolant') {
      const dist = Math.hypot(ex - e.x, ey - e.y)
      if (dist < 1.08) {
        const before = run.vents
        run.vents = Math.min(MAX_VENTS, run.vents + 1)
        run.heat = Math.max(0, run.heat - COOLANT_HEAL)
        run.score += COOLANT_SCORE
        run.stats.coolant++
        spawnBurst(e.x, e.y, -(e.s - run.s), 0x5ff5e8, 34, 6)
        audio.coolant()
        showCallout('COOLANT RECOVERED', run.vents > before ? `+${COOLANT_SCORE} · VENT +1` : `+${COOLANT_SCORE} · HEAT −${COOLANT_HEAL}%`, 'coolant', true)
        retireEntity(e)
      }
    }
  }

  function applyDamage(amount, silent = false, source = null) {
    const run = state.run
    if (!run || state.phase !== 'playing') return
    run.hull = Math.max(0, run.hull - amount)
    run.chain = 0
    run.mult = 1
    run.stats.hits++
    state.damageFlash = 1
    state.shake = Math.min(1.4, state.shake + (reducedMotion ? 0.15 : 0.85))
    if (source) spawnBurst(source.x, source.y, -(source.s - run.s), 0xff7a3d, 42, 8)
    if (!silent) {
      audio.hit()
      showCallout('HULL BREACH', `−${amount}% INTEGRITY`, 'hit', true)
      showBanner('DEBRIS IMPACT // HULL BREACH', true)
    }
    updateComboHud()
    if (run.hull <= 0) beginEnding('fail', { reason: 'hull' })
  }

  function requestVent() {
    if (state.phase !== 'playing' || !state.run) return
    const run = state.run
    if (run.vents <= 0) {
      showToast('COOLANT VENT EMPTY — GRAB A CYAN CANISTER TO REFILL')
      return
    }
    if (run.heat <= 1.5) {
      showToast('THERMAL LOAD ALREADY NOMINAL — SAVE YOUR COOLANT')
      return
    }
    run.vents--
    run.heat = Math.max(0, run.heat - VENT_HEAT)
    player.shield = VENT_SHIELD
    run.stats.ventsUsed++
    audio.vent()
    showCallout('COOLANT VENT', 'THERMAL LOAD PURGED · SHIELD UP', 'coolant')
    spawnBurst(player.x, player.y, 0.2, 0x6ff4ff, 38, 7)
    updateHud()
  }

  // ── HUD ────────────────────────────────────────────────────────────────────
  function updateHud() {
    const run = state.run
    if (!run) return
    const progress = clamp(run.s / TOTAL_DISTANCE, 0, 1)
    state.progress = progress
    setText(dom.score, formatNumber(run.score))
    setBar(dom.progressFill, progress * 100)
    if (dom.progressMarker) dom.progressMarker.style.left = `${(progress * 100).toFixed(2)}%`
    const remaining = Math.max(0, (CRASH_S - run.s) / run.speed)
    const secs = Math.ceil(remaining)
    setText(dom.timeLeft, `T− ${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`)
    setText(dom.altVal, String(Math.round(Math.max(0, lerp(408, 0, Math.pow(progress, 0.8))))))
    setText(dom.velVal, lerp(7.66, 2.4, smoothstep(0.15, 1, progress)).toFixed(2))

    const heat = clamp(run.heat, 0, 100)
    const venting = player.shield > 0
    setBar(dom.heatFill, heat)
    setText(dom.heatVal, `${Math.round(heat)}%`)
    dom.heatBlock.classList.toggle('warn', heat >= 65 && heat < 85 && !venting)
    dom.heatBlock.classList.toggle('critical', heat >= 85 && !venting)
    let heatStatus = 'NOMINAL'
    if (venting) heatStatus = 'VENTING · SHIELD UP'
    else if (heat >= 85) heatStatus = 'CRITICAL'
    else if (heat >= 65) heatStatus = 'HIGH'
    else if (heat >= 40) heatStatus = 'ELEVATED'
    setText(dom.heatStatus, heatStatus)

    const hull = clamp(run.hull, 0, 100)
    setBar(dom.hullFill, hull)
    setText(dom.hullVal, `${Math.round(hull)}%`)
    let hullStatus = 'STRUCTURE NOMINAL'
    if (hull <= 20) hullStatus = 'CRITICAL FAILURE'
    else if (hull <= 45) hullStatus = 'HEAVY DAMAGE'
    else if (hull <= 80) hullStatus = 'MINOR DAMAGE'
    setText(dom.hullStatus, hullStatus)

    setText(dom.ventCount, `${run.vents} / ${MAX_VENTS}`)
    const pips = dom.ventPips.children
    for (let i = 0; i < pips.length; i++) pips[i].classList.toggle('on', i < run.vents)
    const ventDisabled = run.vents <= 0
    dom.ventBtn.disabled = ventDisabled
    dom.ventMobile.disabled = ventDisabled
    setText(dom.ventMobileCount, run.vents > 0 ? `${run.vents} LEFT` : 'EMPTY')

    const reentry = smoothstep(0.08, 0.96, progress) * (0.26 + 0.62 * (heat / 100))
    state.reentryLevel = reentry
    dom.reentry.style.opacity = (reentry * (1 - state.endingFade)).toFixed(3)
  }

  // ── run lifecycle ──────────────────────────────────────────────────────────
  function resetRun(level) {
    state.run = {
      s: 0,
      prevS: 0,
      speed: SPEED_BASE,
      time: 0,
      score: 0,
      chain: 0,
      mult: 1,
      bestChain: 0,
      bestMult: 1,
      heat: START_HEAT,
      hull: 100,
      vents: START_VENTS,
      targetQuality: null,
      flags: {},
      stats: { gatesCleared: 0, missed: 0, hits: 0, coolant: 0, impactBonus: 0, ventsUsed: 0 },
      level,
    }
    state.earthK = 0
  }

  function resetPlayer() {
    player.x = 0
    player.y = 0.05
    player.vx = 0
    player.vy = 0
    player.prevX = 0
    player.prevY = 0.05
    player.roll = 0
    player.pitch = 0
    player.yaw = 0
    player.shield = 0
  }

  function startRun() {
    if (!state.ready) return
    audio.unlock()
    const level = buildLevel((Math.random() * 0xffffffff) >>> 0)
    state.level = level
    state.ending = null
    state.endingFade = 0
    state.flash = 0
    state.damageFlash = 0
    state.shake = 0
    state.progress = 0
    state.reentryLevel = 0
    resetPlayer()
    resetRun(level)
    drag = null
    keys.clear()
    explosions.clear()
    particles.clear()
    spawnEntities(level)
    station.rig.visible = true
    station.model.position.set(0, 0, 0)
    dom.reentry.style.opacity = '0'
    dom.damage.style.opacity = '0'
    dom.flash.style.opacity = '0'
    dom.combo.classList.remove('hot', 'bump')
    dom.callout.classList.remove('show')
    dom.hud.classList.remove('is-fading')
    showElement(dom.menu, false)
    showElement(dom.result, false)
    showElement(dom.hud, true)
    state.phase = 'playing'
    dom.app.dataset.state = 'playing'
    updateComboHud()
    updateHud()
    updateStationPlaying(0.016)
    audio.startMission()
    showBanner('DEORBIT INITIATED // THREAD THE GATES')
  }

  function goToMenu() {
    clearEntities()
    explosions.clear()
    particles.clear()
    state.run = null
    state.ending = null
    state.endingFade = 0
    state.progress = 0
    state.flash = 0
    state.damageFlash = 0
    state.shake = 0
    state.reentryLevel = 0
    drag = null
    keys.clear()
    station.rig.visible = true
    station.model.position.set(0, 0, 0)
    placeStationMenu(state.clock)
    dom.reentry.style.opacity = '0'
    dom.damage.style.opacity = '0'
    dom.flash.style.opacity = '0'
    clearTimeout(state.calloutTimer)
    clearTimeout(state.bannerTimer)
    dom.callout.classList.remove('show')
    dom.banner.classList.remove('show')
    showElement(dom.hud, false)
    showElement(dom.result, false)
    showElement(dom.menu, true)
    state.phase = state.ready ? 'menu' : 'boot'
    dom.app.dataset.state = state.phase
    refreshBestUI()
    audio.setMode('menu')
  }

  function beginEnding(type, info = {}) {
    if (state.phase !== 'playing' || !state.run) return
    const run = state.run
    const success = type === 'impact'
    const explosionPos = success ? computeImpactPoint(view.fov, view.aspect) : new THREE.Vector3(player.x, player.y, -0.4)
    state.phase = 'ending'
    dom.app.dataset.state = 'ending'
    drag = null
    keys.clear()
    clearEntities()
    particles.clear()
    state.ending = {
      type,
      reason: info.reason || null,
      t: 0,
      hold: success ? 1.7 : 1.6,
      shown: false,
      explosionPos,
      score: run.score,
      hull: run.hull,
      time: run.time,
      bestMult: run.bestMult,
      targetQuality: run.targetQuality,
      stats: { ...run.stats },
      totalGates: GATE_COUNT,
      impactBonus: run.stats.impactBonus,
    }
    state.flash = success ? 1 : 0.7
    state.shake = success ? 1.35 : 0.9
    station.rig.visible = false
    dom.hud.classList.add('is-fading')
    if (!success) spawnBurst(player.x, player.y, 0, 0xff8a45, 60, 10)
    explosions.spawn(explosionPos, { scale: success ? 1.25 : 0.95, kind: success ? 'earth' : 'air', rng: Math.random })
    if (success) audio.impact()
    else audio.fail()
    clearTimeout(state.calloutTimer)
    dom.callout.classList.remove('show')
  }

  function computeRank(score, success) {
    if (!success) return 'D'
    for (const [rank, min] of RANKS) if (score >= min) return rank
    return 'D'
  }

  function buildResult() {
    const ending = state.ending
    if (!ending) return
    const success = ending.type === 'impact'
    const rank = computeRank(ending.score, success)
    const isNewRecord = ending.score > best.score && ending.score > 0
    if (isNewRecord) {
      best = { score: Math.round(ending.score), rank }
      saveBest()
    }

    dom.resultEyebrow.innerHTML = success
      ? '<span class="pulse-dot"></span> IMPACT CONFIRMED'
      : '<span class="pulse-dot"></span> SIGNAL LOST · TELEMETRY ENDED'
    dom.resultTitle.classList.toggle('fail', !success)
    dom.resultTitle.innerHTML = success ? 'CRASH<br>CONFIRMED' : ending.reason === 'heat' ? 'BURNED<br>UP' : 'BROKEN<br>APART'

    const quality = ending.targetQuality || 'miss'
    const successCopy = {
      perfect: 'The station is down exactly where you aimed it. Textbook deorbit.',
      good: 'Right on the aim point. The steppe will remember this one.',
      edge: 'Off-centre, but the station still came down inside the corridor.',
      miss: 'You missed the aim point, but the station is down.',
    }
    dom.resultSub.textContent = success
      ? successCopy[quality]
      : ending.reason === 'heat'
        ? 'Thermal load hit 100% before impact. The station broke apart in the upper atmosphere.'
        : 'Hull integrity failed after too many debris strikes. The station disintegrated in flight.'

    dom.rankBadge.className = `rank-badge rank-${rank}`
    setText(dom.rankLetter, rank)
    setText(dom.resultScore, formatNumber(ending.score))
    dom.newRecord.classList.toggle('show', isNewRecord)
    setText(dom.statGates, `${ending.stats.gatesCleared} / ${ending.totalGates}`)
    setText(dom.statCombo, `×${ending.bestMult}`)
    setText(dom.statImpact, formatNumber(ending.impactBonus))
    setText(dom.statHull, `${Math.round(success ? ending.hull : 0)}%`)
    setText(dom.statCoolant, String(ending.stats.coolant))
    const secs = Math.floor(ending.time)
    setText(dom.statTime, `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`)
    setText(
      dom.resultFoot,
      success
        ? 'IMPACT SITE // KAZAKH STEPPE · 0 CIVILIANS IN BLAST RADIUS'
        : 'DEBRIS FIELD // KAZAKH STEPPE · RECOVERY TEAMS STANDING BY',
    )

    showElement(dom.hud, false)
    showElement(dom.result, true)
    state.phase = 'result'
    dom.app.dataset.state = 'result'
    refreshBestUI()
    audio.result(success, rank)
  }

  function updateEnding(dt) {
    const ending = state.ending
    if (!ending) return
    ending.t += dt
    if (!ending.shown && state.phase === 'ending' && ending.t >= ending.hold) {
      ending.shown = true
      buildResult()
    }
  }

  // ── flight update ──────────────────────────────────────────────────────────
  function updateStationPlaying(dt) {
    const run = state.run
    if (!run) return
    station.rig.visible = true
    station.rig.position.set(player.x, player.y, 0)
    station.rig.scale.setScalar(0.55)
    const bankTarget = clamp(-player.vx * 0.08, -0.55, 0.55)
    const pitchTarget = clamp(player.vy * 0.045, -0.22, 0.22)
    player.roll = damp(player.roll, bankTarget, 7.5, dt)
    player.pitch = damp(player.pitch, pitchTarget, 7.5, dt)
    player.yaw = damp(player.yaw, clamp(player.vx * 0.045, -0.28, 0.28), 6, dt)
    station.model.rotation.set(
      0.11 + player.pitch,
      0.1 + player.yaw,
      player.roll + Math.sin(state.clock * 0.85) * 0.022,
    )
    const heatNorm = clamp(run.heat / 100, 0, 1)
    const power = smoothstep(0.03, 0.85, state.progress) * (0.5 + 0.5 * heatNorm)
    updateStationFx(dt, heatNorm, power, player.shield > 0)
  }

  function updatePlaying(dt) {
    const run = state.run
    if (!run) return
    run.time += dt
    const progress = clamp(run.s / TOTAL_DISTANCE, 0, 1)
    run.speed = SPEED_BASE + SPEED_GAIN * Math.pow(progress, 0.85)
    run.prevS = run.s
    player.prevX = player.x
    player.prevY = player.y

    let ix = 0
    let iy = 0
    if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1
    if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1
    if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1
    if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1
    const keyLen = Math.hypot(ix, iy)
    if (keyLen > 1) {
      ix /= keyLen
      iy /= keyLen
    }

    let wantVx = ix * MAX_SPEED
    let wantVy = iy * MAX_SPEED
    if (drag) {
      drag.targetX = clamp(drag.startX + (drag.x - drag.downX) * drag.ux, -PLAY_X, PLAY_X)
      drag.targetY = clamp(drag.startY - (drag.y - drag.downY) * drag.uy, PLAY_Y_MIN, PLAY_Y_MAX)
      if (keyLen === 0) {
        wantVx = clamp((drag.targetX - player.x) * 8.0, -MAX_SPEED * 1.15, MAX_SPEED * 1.15)
        wantVy = clamp((drag.targetY - player.y) * 8.0, -MAX_SPEED * 1.15, MAX_SPEED * 1.15)
      }
    }
    const lambda = keyLen > 0 || drag ? 8.5 : 5.5
    player.vx = damp(player.vx, wantVx, lambda, dt)
    player.vy = damp(player.vy, wantVy, lambda, dt)
    player.x += player.vx * dt
    player.y += player.vy * dt
    if (player.x < -PLAY_X) {
      player.x = -PLAY_X
      player.vx = Math.max(0, player.vx)
    } else if (player.x > PLAY_X) {
      player.x = PLAY_X
      player.vx = Math.min(0, player.vx)
    }
    if (player.y < PLAY_Y_MIN) {
      player.y = PLAY_Y_MIN
      player.vy = Math.max(0, player.vy)
    } else if (player.y > PLAY_Y_MAX) {
      player.y = PLAY_Y_MAX
      player.vy = Math.min(0, player.vy)
    }

    // thermal load / coolant vent
    if (player.shield > 0) {
      player.shield = Math.max(0, player.shield - dt)
      run.heat = Math.max(0, run.heat - 30 * dt)
    } else {
      const rate = lerp(4.2, 9.0, smoothstep(0.04, 0.96, progress))
      run.heat = Math.min(100, run.heat + rate * dt)
    }

    const flags = run.flags
    if (!flags.heat && run.heat >= 82 && player.shield <= 0) {
      flags.heat = true
      showBanner('THERMAL WARNING // VENT COOLANT NOW', true)
    }
    if (!flags.final && run.s >= 2300) {
      flags.final = true
      showBanner('FINAL APPROACH // AIM FOR THE IMPACT POINT')
    }
    if (!flags.hull && run.hull <= 40) {
      flags.hull = true
      showBanner('HULL CRITICAL // AVOID DEBRIS', true)
    }

    run.s += run.speed * dt
    state.progress = clamp(run.s / TOTAL_DISTANCE, 0, 1)
    updateEntities(dt, run.prevS, Math.min(run.s, CRASH_S + 0.5))
    if (state.phase !== 'playing') return
    updateStationPlaying(dt)
    updateHud()

    if (run.heat >= 100) {
      beginEnding('fail', { reason: 'heat' })
      return
    }
    if (run.s >= CRASH_S) beginEnding('impact')
  }

  // ── camera / world / screen fx ─────────────────────────────────────────────
  function updateCamera(dt) {
    const phase = state.phase
    const t = state.clock
    const dp = cam.desiredPos
    const dl = cam.desiredLook
    let lambda = 3.2

    if (phase === 'boot' || phase === 'menu') {
      dp.set(0.2 + Math.sin(t * 0.09) * 0.35, 0.72 + Math.sin(t * 0.13) * 0.16, 11.9)
      dl.set(1.0, -0.35, -8)
      lambda = 2.2
    } else if (phase === 'playing' && state.run) {
      dp.set(player.x * 0.2, 1.15 + player.y * 0.14, view.camZ)
      dl.set(player.x * 0.44, 0.05 + player.y * 0.3, -9)
      lambda = 6.5
      if (!reducedMotion) {
        const rumble = 0.011 + 0.028 * state.progress
        dp.x += Math.sin(t * 37) * rumble
        dp.y += Math.sin(t * 43 + 1.3) * rumble
      }
    } else if (state.ending) {
      if (state.ending.type === 'impact') {
        dp.set(END_CAM_POS.x + Math.sin(t * 0.21) * 0.25, END_CAM_POS.y + Math.sin(t * 0.17) * 0.1, END_CAM_POS.z)
        dl.copy(END_CAM_LOOK)
        lambda = 2.1
      } else {
        dp.set(player.x * 0.35, 1.75 + player.y * 0.2, view.camZ + 1.3)
        dl.set(player.x * 0.6, player.y * 0.5, -6)
        lambda = 2.0
      }
    }

    cam.pos.x = damp(cam.pos.x, dp.x, lambda, dt)
    cam.pos.y = damp(cam.pos.y, dp.y, lambda, dt)
    cam.pos.z = damp(cam.pos.z, dp.z, lambda, dt)
    cam.look.x = damp(cam.look.x, dl.x, lambda, dt)
    cam.look.y = damp(cam.look.y, dl.y, lambda, dt)
    cam.look.z = damp(cam.look.z, dl.z, lambda, dt)

    const shake = state.shake
    const sMul = reducedMotion ? 0.25 : 1
    const sx = shake > 0.002 ? Math.sin(t * 71) * 0.22 * shake * sMul : 0
    const sy = shake > 0.002 ? Math.sin(t * 87 + 2) * 0.18 * shake * sMul : 0
    camera.position.set(cam.pos.x + sx, cam.pos.y + sy, cam.pos.z)
    camera.lookAt(cam.look.x + sx * 0.5, cam.look.y + sy * 0.5, cam.look.z)
    camera.rotation.z += shake * 0.012 * Math.sin(t * 59) * sMul
  }

  function updateWorld(dt) {
    const t = state.clock
    const phase = state.phase
    let targetK = 0
    let warmth = 0
    if (phase === 'playing' && state.run) {
      const progress = clamp(state.run.s / TOTAL_DISTANCE, 0, 1)
      targetK = smoothstep(0, 1, progress)
      warmth = progress * (0.45 + state.run.heat / 130)
    } else if (phase === 'ending' || phase === 'result') {
      targetK = 1
      warmth = 1.5
    }
    state.earthK = damp(state.earthK || 0, targetK, phase === 'playing' ? 14 : 2.4, dt)
    earth.group.position.lerpVectors(EARTH_START, EARTH_END, state.earthK)
    earth.group.rotation.y = -1.15 + t * 0.0045 + state.earthK * 0.24
    earth.uniforms.warmth.value = damp(earth.uniforms.warmth.value, warmth, 3, dt)
    earth.cloudUniforms.cloudShift.value = (earth.cloudUniforms.cloudShift.value + dt * 0.00055) % 1
    stars.update(t, renderer.getPixelRatio())
    sun.update(t)
    particles.update(dt)
    explosions.update(dt)
  }

  function updateScreenFx(dt) {
    state.flash = Math.max(0, state.flash - dt * (phaseEndingActive() ? 0.62 : 3))
    state.damageFlash = Math.max(0, state.damageFlash - dt * 2.6)
    state.shake = Math.max(0, state.shake - dt * 1.35)
    dom.flash.style.opacity = (Math.pow(state.flash, 1.6) * 0.95).toFixed(3)
    dom.damage.style.opacity = (state.damageFlash * 0.85).toFixed(3)
    if (state.phase === 'ending' || state.phase === 'result') {
      state.endingFade = Math.min(1, state.endingFade + dt * 1.4)
      dom.reentry.style.opacity = ((state.reentryLevel || 0) * (1 - state.endingFade)).toFixed(3)
    } else if (state.phase !== 'playing') {
      dom.reentry.style.opacity = '0'
    }
  }
  const phaseEndingActive = () => state.phase === 'ending' || state.phase === 'result'

  // ── input ──────────────────────────────────────────────────────────────────
  function toggleMute() {
    audio.unlock()
    audio.setMuted(!audio.muted)
    syncMuteUI()
  }

  function syncMuteUI() {
    dom.muteBtn.classList.toggle('is-muted', audio.muted)
    dom.muteBtn.setAttribute('aria-pressed', String(audio.muted))
    dom.muteBtn.setAttribute('aria-label', audio.muted ? 'Unmute audio' : 'Mute audio')
    setText(dom.muteLabel, audio.muted ? 'SOUND OFF' : 'SOUND ON')
  }
  syncMuteUI()

  dom.startBtn.addEventListener('click', () => {
    audio.unlock()
    audio.click()
    startRun()
  })
  dom.retryBtn.addEventListener('click', () => {
    audio.unlock()
    audio.click()
    startRun()
  })
  dom.menuBtn.addEventListener('click', () => {
    audio.unlock()
    audio.click()
    goToMenu()
  })
  dom.ventBtn.addEventListener('click', () => {
    dom.ventBtn.blur()
    requestVent()
  })
  dom.ventMobile.addEventListener('click', () => {
    dom.ventMobile.blur()
    requestVent()
  })
  dom.muteBtn.addEventListener('click', toggleMute)

  window.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const code = e.code
    if (code === 'KeyM') {
      toggleMute()
      return
    }
    if (state.phase === 'playing') {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) e.preventDefault()
      if (code === 'Space') {
        if (!e.repeat) requestVent()
        return
      }
      keys.add(code)
      return
    }
    const onBody = !document.activeElement || document.activeElement === document.body
    if (state.phase === 'result' && (code === 'KeyR' || (code === 'Enter' && onBody))) {
      audio.unlock()
      audio.click()
      startRun()
    } else if (state.phase === 'menu' && (code === 'Enter' || code === 'NumpadEnter') && onBody) {
      audio.unlock()
      audio.click()
      startRun()
    }
  })
  window.addEventListener('keyup', e => keys.delete(e.code))
  window.addEventListener('blur', () => {
    keys.clear()
    drag = null
  })

  dom.canvas.addEventListener('pointerdown', e => {
    if (state.phase !== 'playing') return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (drag) return
    audio.unlock()
    const w = Math.max(320, window.innerWidth)
    const h = Math.max(320, window.innerHeight)
    drag = {
      id: e.pointerId,
      downX: e.clientX,
      downY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      startX: player.x,
      startY: player.y,
      targetX: player.x,
      targetY: player.y,
      ux: 18 / w,
      uy: 8.5 / h,
    }
    try {
      dom.canvas.setPointerCapture(e.pointerId)
    } catch {}
    e.preventDefault()
  })
  dom.canvas.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return
    drag.x = e.clientX
    drag.y = e.clientY
  })
  const endDrag = e => {
    if (drag && e.pointerId === drag.id) drag = null
  }
  dom.canvas.addEventListener('pointerup', endDrag)
  dom.canvas.addEventListener('pointercancel', endDrag)
  dom.canvas.addEventListener('lostpointercapture', endDrag)
  dom.canvas.addEventListener('contextmenu', e => e.preventDefault())

  // ── boot loader ────────────────────────────────────────────────────────────
  let fontsReady = false
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { fontsReady = true }).catch(() => { fontsReady = true })
  } else fontsReady = true
  const bootStart = performance.now()

  function updateLoading() {
    if (state.ready) return
    const readyCount = (earth.ready.day ? 1 : 0) + (earth.ready.night ? 1 : 0) + (earth.ready.clouds ? 1 : 0)
    const elapsed = performance.now() - bootStart
    const pct = Math.min(96, 10 + readyCount * 22 + (fontsReady ? 12 : 0) + Math.min(12, elapsed / 90))
    dom.loadingFill.style.width = `${pct.toFixed(0)}%`
    setText(
      dom.loadingSub,
      !fontsReady
        ? 'LOADING TYPEFACES…'
        : readyCount < 3
          ? ['ACQUIRING DOWNLINK…', 'LOADING TERRAIN…', 'STREAMING CLOUD LAYERS…'][readyCount]
          : 'CALIBRATING GUIDANCE…',
    )
    if ((readyCount === 3 && fontsReady && elapsed > 550) || elapsed > 9000) finishLoading()
  }

  function finishLoading() {
    if (state.ready) return
    state.ready = true
    dom.loadingFill.style.width = '100%'
    setText(dom.loadingSub, 'DOWNLINK ESTABLISHED')
    window.setTimeout(() => {
      dom.loading.classList.add('is-done')
      goToMenu()
      state.clock = 0
    }, 280)
  }

  // ── main loop ──────────────────────────────────────────────────────────────
  let lastTime = performance.now()

  function frame(now) {
    window.requestAnimationFrame(frame)
    let dt = (now - lastTime) / 1000
    lastTime = now
    if (!Number.isFinite(dt) || dt < 0) dt = 0
    dt = Math.min(dt, 0.05)
    state.clock += dt

    const phase = state.phase
    if (phase === 'boot') {
      updateLoading()
      placeStationMenu(state.clock * 0.35)
      updateStationFx(dt, 0.12, 0.06, false)
    } else if (phase === 'menu') {
      placeStationMenu(state.clock)
      updateStationFx(dt, 0.12, 0.07, false)
    } else if (phase === 'playing') {
      updatePlaying(dt)
    } else if (phase === 'ending' || phase === 'result') {
      updateEnding(dt)
    }

    updateCamera(dt)
    updateWorld(dt)
    updateScreenFx(dt)

    const audioMode = state.phase === 'playing' ? 'playing' : state.phase === 'menu' ? 'menu' : 'result'
    audio.update(dt, {
      mode: audioMode,
      intensity: state.run ? state.progress : 0,
      heat: state.run ? state.run.heat : 0,
    })
    renderer.render(scene, camera)
  }
  window.requestAnimationFrame(frame)
}

try {
  boot()
} catch (error) {
  console.error('[iss-down] failed to start', error)
  showFatal('SYSTEM FAULT — RELOAD TO RETRY')
}
