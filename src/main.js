/* ==========================================================================
   HELLBREACH — Разлом Пекла
   Entry point: boot, state machine, player, combat, waves, HUD and input.
   ========================================================================== */
import * as THREE from 'three'
import { createTextures, paintHudSigil } from './art.js'
import { AudioSys } from './audio.js'
import { WeaponSystem } from './weapons.js'
import { World, PORTALS, EYE } from './world.js'
import { Enemy, ENEMY_DEFS } from './enemy.js'
import { Pickup, PICKUP_DEFS } from './pickups.js'
import { Particles, FIRE_COLORS, BLOOD_COLORS, PLASMA_COLORS, GREEN_COLORS } from './particles.js'
import {
  TOTAL_WAVES, DIFFS, WEAPON_DEFS, WAVES, INITIAL_PICKUPS, RESUPPLY_PICKUPS,
  defaultSettings, loadSettings, saveSettings, loadBest, saveBest,
  fmtInt, fmtTime, padWave
} from './config.js'

/* ------------------------------ small helpers ----------------------------- */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3)
const hexToRgb = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255]
const hexCss = (h) => '#' + (h >>> 0).toString(16).padStart(6, '0')
const $ = (id) => document.getElementById(id)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function fmtHudScore (n) {
  return String(Math.max(0, Math.round(n))).padStart(6, '0').replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const SPARK_COLORS = [[1, 0.82, 0.45], [1, 0.5, 0.15], [0.9, 0.3, 0.1]]

/* --------------------------------- DOM ------------------------------------ */
const dom = {
  game: $('game'),
  loading: $('loading'), loadingFill: $('loading-fill'), loadingSub: $('loading-sub'),
  hud: $('hud'), menu: $('menu'), pause: $('pause'), end: $('end'),
  settingsModal: $('settings-modal'), helpModal: $('help-modal'),

  btnStart: $('btn-start'), btnHelp: $('btn-help'), btnSettings: $('btn-settings'),
  diffRow: $('diff-row'),
  btnHudPause: $('btn-hud-pause'),
  btnResume: $('btn-resume'), btnPauseSettings: $('btn-pause-settings'),
  btnPauseHelp: $('btn-pause-help'), btnPauseRestart: $('btn-pause-restart'), btnPauseMenu: $('btn-pause-menu'),
  btnAgain: $('btn-again'), btnEndMenu: $('btn-end-menu'),
  btnSettingsClose: $('btn-settings-close'), btnSettingsDone: $('btn-settings-done'),
  btnSettingsDefaults: $('btn-settings-defaults'), btnHelpClose: $('btn-help-close'),
  setSens: $('set-sens'), setSensVal: $('set-sens-val'),
  setVolume: $('set-volume'), setVolumeVal: $('set-volume-val'),
  setMusic: $('set-music'), setMusicVal: $('set-music-val'), setMute: $('set-mute'),

  hudWaveNum: $('hud-wave-num'), hudWaveName: $('hud-wave-name'), hudStatus: $('hud-status'),
  waveMeterFill: $('wave-meter-fill'), hudScore: $('hud-score'), hudTime: $('hud-time'),
  hudKills: $('hud-kills'), hudCombo: $('hud-combo'),
  bossBar: $('boss-bar'), bossFill: $('boss-fill'), bossPhase: $('boss-phase'),
  crosshair: $('crosshair'), hitmarker: $('hitmarker'), damageDir: $('damage-dir'),
  pickupFeed: $('pickup-feed'), reloadHint: $('reload-hint'),
  hudHp: $('hud-hp'), hpFill: $('hp-fill'), hudArmor: $('hud-armor'), armorFill: $('armor-fill'),
  statHealth: $('stat-health'), statArmor: $('stat-armor'),
  hudWeaponName: $('hud-weapon-name'), hudAmmoLabel: $('hud-ammo-label'),
  hudAmmo: $('hud-ammo'), hudReserve: $('hud-reserve'), reloadFill: $('reload-fill'),
  hudSigil: $('hud-sigil'), waveBanner: $('wave-banner'), wbSide: $('wb-side'),
  wbNum: $('wb-num'), wbTitle: $('wb-title'), wbSub: $('wb-sub'),
  toast: $('toast'), toastTitle: $('toast-title'), toastSub: $('toast-sub'),

  pauseWave: $('pause-wave'), pauseScore: $('pause-score'), pauseTime: $('pause-time'),

  endEyebrow: $('end-eyebrow'), endTitle: $('end-title'), endSub: $('end-sub'),
  endScore: $('end-score'), endDiff: $('end-diff'), endWave: $('end-wave'),
  endKills: $('end-kills'), endAcc: $('end-acc'), endTime: $('end-time'),
  endCombo: $('end-combo'), endBest: $('end-best'),
  bestScore: $('best-score'), bestMeta: $('best-meta'),

  fxDamage: $('fx-damage'), fxLowhp: $('fx-lowhp'),
  touchStick: $('touch-stick'), touchKnob: $('touch-knob'), touchLook: $('touch-look'),
  weaponSlots: Array.from(document.querySelectorAll('.weapon-slot')),
  diffBtns: Array.from(document.querySelectorAll('#diff-row .diff-btn')),
  touchBtns: Array.from(document.querySelectorAll('.tbtn'))
}

/* ------------------------------ global state ------------------------------ */
const isCoarse = (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) ||
  (('ontouchstart' in window) && (navigator.maxTouchPoints || 0) > 0 &&
    !(typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches))
let isTouch = !!isCoarse
if (isTouch) document.body.classList.add('is-touch')

let settings = loadSettings()
if (!DIFFS[settings.diff]) settings.diff = 'veteran'

const audio = new AudioSys()

const G = {
  state: 'loading',
  diff: DIFFS[settings.diff] || DIFFS.veteran,
  renderer: null, scene: null, camera: null, tex: null, world: null, particles: null,
  weapons: null, audio, player: null, enemies: [], pickups: [], fireballs: [], shots: [], tracers: [],
  resupplyPickups: [],
  stats: { score: 0, kills: 0, shots: 0, hits: 0, time: 0, comboCount: 0, comboTimer: 0, bestCombo: 1 },
  wave: { index: -1, title: '', sub: '', queue: [], t: 0, started: false, active: false, introT: 0, interT: 0, killed: 0, spawned: 0, isBoss: false },
  ending: null, time: 0, clock: 0,
  waveKills: 0,
  lockFailed: false, locked: false, ignoreUnlock: false, lockTimer: 0,
  lookDX: 0, lookDY: 0, pitchKick: 0, yawKick: 0, fovKick: 0, shake: 0,
  hitmarkerT: 0, damageDirT: 0, crosshairKickT: 0, damageFlash: 0, deathT: 0, heartT: 0.4,
  pumpAt: 0, lastHurtSfx: -10, lastFireballSfx: -10, lastFbHitSfx: -10, lastPlasmaHitSfx: -10,
  bannerTimer: 0, toastTimer: 0, menuAngle: 0,
  touchFire: false, mouseFire: false
}

const keys = new Set()
const stick = { id: null, x: 0, y: 0 }
let lookPointer = null
let modalOpen = null
let audioTouched = false
const hudCache = {}

/* ----------------------------- loading screen ----------------------------- */
function setLoading (pct, text) {
  if (dom.loadingFill) dom.loadingFill.style.width = pct + '%'
  if (dom.loadingSub && text) dom.loadingSub.textContent = text
}

/* --------------------------- audio bootstrapping -------------------------- */
function ensureAudio () {
  const a = G.audio
  if (!a.ctx) {
    a.muted = !!settings.muted
    try { a.init() } catch (e) { /* audio is optional */ }
    applyAudioSettings()
    audioTouched = true
  } else if (a.ctx.state === 'suspended') {
    a.ctx.resume().catch(() => {})
  }
}

function applyAudioSettings () {
  const a = G.audio
  a.setVolume(settings.volume)
  a.setMusicVolume(settings.music)
  if (!!a.muted !== !!settings.muted) a.toggleMute()
  a.updateMusicGain()
}

/* ----------------------------- settings / best ---------------------------- */
function syncDiffUI () {
  for (const b of dom.diffBtns) {
    const on = b.dataset.diff === settings.diff
    b.classList.toggle('active', on)
    b.setAttribute('aria-pressed', on ? 'true' : 'false')
  }
}

function syncSettingsUI () {
  dom.setSens.value = String(settings.sens)
  dom.setSensVal.textContent = Number(settings.sens).toFixed(2)
  dom.setVolume.value = String(Math.round(settings.volume * 100))
  dom.setVolumeVal.textContent = String(Math.round(settings.volume * 100))
  dom.setMusic.value = String(Math.round(settings.music * 100))
  dom.setMusicVal.textContent = String(Math.round(settings.music * 100))
  const on = !!settings.muted
  dom.setMute.setAttribute('aria-checked', on ? 'true' : 'false')
  const txt = dom.setMute.querySelector('.toggle-text')
  if (txt) txt.textContent = on ? 'ВЫКЛ' : 'ВКЛ'
  syncDiffUI()
}

function renderBest () {
  const best = loadBest()
  if (best && best.score > 0) {
    dom.bestScore.textContent = fmtInt(best.score)
    const d = DIFFS[best.diff] || DIFFS.veteran
    dom.bestMeta.textContent = `${d.label} · ВОЛНА ${padWave(best.wave || 1)} · ${fmtTime(best.time || 0)} · ${fmtInt(best.kills || 0)} УБИТО`
  } else {
    dom.bestScore.textContent = '— — —'
    dom.bestMeta.textContent = 'Рекорд ещё не установлен'
  }
}

/* ------------------------------- screens ---------------------------------- */
function setHidden (node, hidden) {
  if (!node) return
  node.classList.toggle('hidden', hidden)
  node.setAttribute('aria-hidden', hidden ? 'true' : 'false')
}

function hideAllScreens () {
  for (const n of [dom.hud, dom.menu, dom.pause, dom.end, dom.settingsModal, dom.helpModal]) setHidden(n, true)
  modalOpen = null
}

function openModal (id) {
  const node = id === 'settings-modal' ? dom.settingsModal : dom.helpModal
  modalOpen = id
  if (id === 'settings-modal') syncSettingsUI()
  setHidden(node, false)
}

function closeModal () {
  if (!modalOpen) return
  const node = modalOpen === 'settings-modal' ? dom.settingsModal : dom.helpModal
  setHidden(node, true)
  modalOpen = null
}

function showToast (title, sub, type = 'info') {
  dom.toastTitle.textContent = title
  dom.toastSub.textContent = sub
  dom.toast.className = `toast ${type} show`
  clearTimeout(G.toastTimer)
  G.toastTimer = setTimeout(() => dom.toast.classList.remove('show'), 2900)
}

function addFeed (label, colorNum) {
  const d = document.createElement('div')
  d.className = 'feed-item'
  d.style.setProperty('--c', hexCss(colorNum))
  const i = document.createElement('i')
  const s = document.createElement('span')
  s.textContent = label
  d.append(i, s)
  dom.pickupFeed.appendChild(d)
  while (dom.pickupFeed.children.length > 5) dom.pickupFeed.removeChild(dom.pickupFeed.firstChild)
  setTimeout(() => d.classList.add('out'), 1900)
  setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d) }, 2350)
}

function showWaveBanner (n, def) {
  dom.wbSide.textContent = def.boss ? 'ФИНАЛ' : 'ВОЛНА'
  dom.wbNum.textContent = padWave(n)
  dom.wbTitle.textContent = def.title
  dom.wbSub.textContent = def.sub
  dom.waveBanner.classList.toggle('boss', !!def.boss)
  dom.waveBanner.classList.add('show')
  clearTimeout(G.bannerTimer)
  G.bannerTimer = setTimeout(() => dom.waveBanner.classList.remove('show'), 3500)
}

/* ------------------------- renderer / scene setup ------------------------- */
const projectileAssets = {
  ready: false, geo: null, core: null, glow: null,
  fireGeo: null, fireCore: {}, fireGlow: {}
}

function setupRenderer () {
  const canvas = dom.game
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false })
  renderer.setClearColor(0x050304, 1)
  renderer.autoClear = false
  renderer.outputColorSpace = THREE.SRGBColorSpace
  G.renderer = renderer
  G.scene = new THREE.Scene()
  G.camera = new THREE.PerspectiveCamera(74, window.innerWidth / Math.max(1, window.innerHeight), 0.08, 520)
  G.camera.rotation.order = 'YXZ'
  G.scene.add(G.camera)
}

function ensureProjectileAssets () {
  if (projectileAssets.ready) return
  const a = projectileAssets
  a.geo = new THREE.SphereGeometry(0.17, 10, 8)
  a.core = new THREE.MeshBasicMaterial({ color: 0x9ff6ff })
  a.glow = new THREE.SpriteMaterial({ map: G.tex.glow, color: 0x36ccff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
  a.fireGeo = new THREE.SphereGeometry(0.2, 9, 7)
  a.fireCore.imp = new THREE.MeshBasicMaterial({ color: 0xffc24a })
  a.fireCore.boss = new THREE.MeshBasicMaterial({ color: 0xff6a2a })
  a.fireGlow.imp = new THREE.SpriteMaterial({ map: G.tex.glow, color: 0xff7a22, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
  a.fireGlow.boss = new THREE.SpriteMaterial({ map: G.tex.glow, color: 0xff3a14, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
  a.ready = true
}

function newPlayer () {
  const weapons = WEAPON_DEFS.map((def, i) => ({
    def, index: i,
    mag: def.magSize,
    reserve: i === 0 ? 36 : 100,
    maxReserve: i === 0 ? 60 : 250,
    reloading: false, reloadT: 0, reloadDur: def.reloadDur, cooldown: 0
  }))
  return {
    pos: new THREE.Vector3(0, 0, 24),
    vx: 0, vz: 0, vy: 0, jumpY: 0, grounded: true, sprinting: false,
    yaw: 0, pitch: 0, hp: 100, maxHp: 100, armor: 0, maxArmor: 100,
    weapons, cur: 0, dead: false,
    bobT: 0, bobAmt: 0, landKick: 0, stepT: 0, lavaAcc: 0
  }
}

function clearProjectiles () {
  for (const fb of G.fireballs) G.scene.remove(fb.group)
  G.fireballs.length = 0
  for (const s of G.shots) G.scene.remove(s.group)
  G.shots.length = 0
  for (const t of G.tracers) {
    G.scene.remove(t.line)
    t.line.geometry.dispose()
    t.line.material.dispose()
  }
  G.tracers.length = 0
}

function clearSession () {
  for (const e of G.enemies) e.dispose()
  G.enemies.length = 0
  for (const p of G.pickups) p.dispose()
  G.pickups.length = 0
  G.resupplyPickups.length = 0
  clearProjectiles()
  if (G.world) {
    for (const f of G.world.fx) {
      G.world.scene.remove(f.mesh)
      f.mesh.material.dispose()
      f.mesh.geometry.dispose()
    }
    G.world.fx.length = 0
  }
  if (G.particles) {
    for (let i = 0; i < G.particles.max; i++) G.particles.p[i] = null
  }
  keys.clear()
  G.touchFire = false
  G.mouseFire = false
  G.ending = null
  G.lookDX = 0; G.lookDY = 0
  G.pitchKick = 0; G.yawKick = 0; G.fovKick = 0; G.shake = 0
  G.hitmarkerT = 0; G.damageDirT = 0; G.crosshairKickT = 0; G.damageFlash = 0; G.deathT = 0
  dom.hitmarker.classList.remove('show', 'head', 'kill')
  dom.damageDir.classList.remove('show')
  G.waveKills = 0
}

function updateMenuCamera (dt) {
  G.menuAngle += dt * 0.075
  const cam = G.camera
  cam.position.set(17.2, 4.25 + Math.sin(G.menuAngle * 0.9) * 0.25, 9.8)
  cam.lookAt(-2.5 + Math.sin(G.menuAngle) * 1.6, 3.05, -15)
}

function hideCursors (on) {
  dom.game.style.cursor = on ? 'none' : 'crosshair'
}

function exitLock (silent = true) {
  if (document.pointerLockElement) {
    if (silent) G.ignoreUnlock = true
    try { document.exitPointerLock() } catch (e) {}
  }
}

function requestLock () {
  if (isTouch) return
  const canvas = G.renderer.domElement
  if (document.pointerLockElement === canvas) return
  try {
    const r = canvas.requestPointerLock && canvas.requestPointerLock()
    if (r && typeof r.catch === 'function') r.catch(() => { G.lockFailed = true })
  } catch (e) { G.lockFailed = true }
  clearTimeout(G.lockTimer)
  G.lockTimer = setTimeout(() => {
    if (G.state === 'playing' && document.pointerLockElement !== canvas) G.lockFailed = true
  }, 650)
}

/* ----------------------------- state transitions -------------------------- */
function toMenu () {
  ensureAudio()
  exitLock(true)
  clearSession()
  G.state = 'menu'
  G.weapons.setVisible(false)
  hideCursors(false)
  G.player = newPlayer()
  hideAllScreens()
  setHidden(dom.menu, false)
  G.audio.setPaused(false)
  G.audio.setMode('menu')
  renderBest()
  syncSettingsUI()
  G.menuAngle = 0.9
  updateMenuCamera(0)
}

function startGame () {
  ensureAudio()
  exitLock(true)
  clearSession()
  closeModal()
  G.diff = DIFFS[settings.diff] || DIFFS.veteran
  G.player = newPlayer()
  G.stats = { score: 0, kills: 0, shots: 0, hits: 0, time: 0, comboCount: 0, comboTimer: 0, bestCombo: 1 }
  G.time = 0
  G.wave = { index: -1, title: WAVES[0].title, sub: WAVES[0].sub, queue: [], t: 0, started: false, active: false, introT: 0.55, interT: 0, killed: 0, spawned: 0, isBoss: false }
  G.ending = null
  G.waveKills = 0
  G.pumpAt = 0
  G.lockFailed = false
  G.heartT = 0.4
  G.lastHurtSfx = -10; G.lastFireballSfx = -10; G.lastFbHitSfx = -10; G.lastPlasmaHitSfx = -10
  G.damageFlash = 0
  for (const s of dom.touchBtns) s.classList.remove('active', 'spin')
  for (let i = 0; i < dom.pickupFeed.children.length; i++) dom.pickupFeed.children[i].style.display = 'none'
  dom.pickupFeed.textContent = ''
  dom.waveBanner.classList.remove('show')
  dom.toast.classList.remove('show')
  dom.fxLowhp.classList.remove('show')
  dom.fxDamage.style.opacity = '0'

  for (const [type, x, z] of INITIAL_PICKUPS) {
    const pk = new Pickup(G, type, x, z, { ttl: Infinity })
    G.pickups.push(pk)
  }

  G.weapons.reset()
  G.weapons.setVisible(true)
  G.camera.fov = 74
  G.camera.updateProjectionMatrix()
  dom.reloadFill.style.width = '0%'

  G.state = 'playing'
  hideAllScreens()
  setHidden(dom.hud, false)
  hideCursors(true)
  G.audio.setPaused(false)
  G.audio.setMode('combat')
  updateHUD()
  showToast('СЕКТОР 13', 'Удержи арену. Восемь волн. Ни шагу назад.', 'info')
  requestLock()
}

function pauseGame () {
  if (G.state !== 'playing' || G.ending || G.player.dead) return
  G.state = 'paused'
  exitLock(true)
  keys.clear()
  G.mouseFire = false
  G.touchFire = false
  G.weapons.setVisible(false)
  hideCursors(false)
  dom.pauseWave.textContent = `${padWave(Math.max(1, G.wave.index + 1))} / ${padWave(TOTAL_WAVES)}`
  dom.pauseScore.textContent = fmtInt(G.stats.score)
  dom.pauseTime.textContent = fmtTime(G.stats.time)
  setHidden(dom.pause, false)
  G.audio.setPaused(true)
}

function resumeGame () {
  if (G.state !== 'paused') return
  closeModal()
  G.state = 'playing'
  setHidden(dom.pause, true)
  G.weapons.setVisible(true)
  hideCursors(true)
  G.audio.setPaused(false)
  lastFrame = performance.now()
  requestLock()
}

function showEnd (victory) {
  G.state = 'end'
  exitLock(true)
  G.weapons.setVisible(false)
  hideCursors(false)
  G.audio.setPaused(false)
  G.audio.setMode('silent')
  hideAllScreens()
  const s = G.stats
  const acc = s.shots > 0 ? Math.round((s.hits / s.shots) * 100) : 0
  const waveN = victory ? TOTAL_WAVES : Math.max(1, G.wave.index + 1)
  const finalScore = Math.max(0, Math.round(s.score))
  dom.end.classList.toggle('defeat', !victory)
  if (victory) {
    dom.endEyebrow.textContent = 'РИТУАЛ ЗАВЕРШЁН'
    dom.endTitle.textContent = 'ПЕКЛО ПАЛО'
    dom.endSub.textContent = 'Владыка Бездны повержен. Врата захлопнулись за твоей спиной.'
  } else {
    dom.endEyebrow.textContent = 'СИГНАЛ ПОТЕРЯН'
    dom.endTitle.textContent = 'ТЫ ПАЛ'
    dom.endSub.textContent = 'Пепел твоей ярости развеян по Нижнему Кругу. Врата всё ещё открыты.'
  }
  dom.endScore.textContent = fmtInt(finalScore)
  dom.endDiff.textContent = `${G.diff.label} ×${G.diff.score.toFixed(1)}`
  dom.endWave.textContent = `${padWave(waveN)} / ${padWave(TOTAL_WAVES)}`
  dom.endKills.textContent = fmtInt(s.kills)
  dom.endAcc.textContent = `${acc}%`
  dom.endTime.textContent = fmtTime(s.time)
  dom.endCombo.textContent = `×${s.bestCombo.toFixed(1)}`

  const prev = loadBest()
  const isNew = finalScore > 0 && (!prev || finalScore > prev.score)
  if (isNew) {
    saveBest({ score: finalScore, wave: waveN, diff: settings.diff, kills: s.kills, time: Math.round(s.time), victory })
    dom.endBest.textContent = 'НОВЫЙ РЕКОРД!'
  } else if (prev && prev.score > 0) {
    dom.endBest.textContent = `ЛУЧШИЙ РЕЗУЛЬТАТ: ${fmtInt(prev.score)}`
  } else {
    dom.endBest.textContent = ''
  }
  setHidden(dom.end, false)
  dom.fxLowhp.classList.remove('show')
  dom.fxDamage.style.opacity = '0'
  renderBest()
}

/* ------------------------------ waves & spawns ---------------------------- */
function spawnEnemy (type, portalId, opts = {}) {
  const def = ENEMY_DEFS[type]
  const portal = PORTALS.find((p) => p.id === portalId) || PORTALS[0]
  const c = portal.spawn
  const il = Math.hypot(c.x, c.z) || 1
  const nx = -c.x / il, nz = -c.z / il
  const px = -nz, pz = nx
  let x = c.x, z = c.z
  for (let attempt = 0; attempt < 14; attempt++) {
    const along = 0.4 + Math.random() * 2.8
    const side = (Math.random() * 2 - 1) * 3.4
    const tx = c.x + nx * along + px * side
    const tz = c.z + nz * along + pz * side
    if (G.world.isBlocked(tx, tz, def.radius + 0.2)) continue
    if (Math.hypot(tx - G.player.pos.x, tz - G.player.pos.z) < 7 + def.radius) continue
    let crowded = false
    for (const e of G.enemies) {
      if (e.alive && Math.hypot(e.pos.x - tx, e.pos.z - tz) < def.radius + e.radius + 0.35) { crowded = true; break }
    }
    if (crowded) continue
    x = tx; z = tz
    break
  }
  const e = new Enemy(G, type, x, z, opts)
  G.enemies.push(e)
  G.world.spawnRing(x, z, {
    scale: type === 'boss' ? 5.6 : type === 'brute' ? 3.4 : 2.2,
    life: type === 'boss' ? 1.5 : 0.8,
    color: type === 'boss' ? 0xff321c : 0xff7a2e
  })
  G.particles.burst(x, 0.35, z, type === 'boss' ? 42 : 14, {
    speed: type === 'boss' ? 7 : 3.4, up: 2.6, colors: FIRE_COLORS,
    life: 0.7, size: type === 'boss' ? 0.5 : 0.32, gravity: 2, floor: 0.05, spread: 0.8
  })
  if (type === 'boss') {
    G.audio.setMode('boss')
    showToast('ВЛАДЫКА БЕЗДНЫ', 'Архидемон вышел из своих врат', 'danger')
  }
  return e
}

function spawnMinion (type, x, z) {
  const e = new Enemy(G, type, x, z, {})
  G.enemies.push(e)
  G.wave.spawned++
  G.world.spawnRing(x, z, { scale: 2.0, life: 0.7, color: 0xff5a2a })
  G.particles.burst(x, 0.3, z, 12, {
    speed: 3.2, up: 2.2, colors: FIRE_COLORS, life: 0.6, size: 0.3, gravity: 2, drag: 1.2, floor: 0.05, spread: 0.6
  })
  return e
}

G.summonMinions = (boss) => {
  G.audio.summon()
  G.addShake(0.35)
  G.world.spawnRing(boss.pos.x, boss.pos.z, { scale: 4.6, life: 0.95, color: 0xff4220 })
  G.particles.burst(boss.pos.x, 1.2, boss.pos.z, 34, {
    speed: 6, up: 2.5, colors: FIRE_COLORS, life: 0.8, size: 0.45, gravity: 1.5, floor: 0.05, spread: 1.2
  })
  const n = boss.bossPhase2 ? 3 : 2
  const types = boss.bossPhase2 ? ['imp', 'hound', 'imp'] : ['imp', 'hound']
  for (let i = 0; i < n; i++) {
    const a = boss.yaw + (i / n) * Math.PI * 2 + Math.random() * 0.6
    let x = boss.pos.x + Math.sin(a) * 4.4
    let z = boss.pos.z + Math.cos(a) * 4.4
    if (G.world.isBlocked(x, z, 0.85)) {
      x = boss.pos.x + Math.sin(a) * 3.4
      z = boss.pos.z + Math.cos(a) * 3.4
      if (G.world.isBlocked(x, z, 0.85)) continue
    }
    spawnMinion(types[i % types.length], x, z)
  }
  showToast('СВИТА БЕЗДНЫ', 'Владыка призвал подкрепление', 'danger')
}

function startWave (n) {
  const def = WAVES[n - 1]
  if (!def) return
  const w = G.wave
  w.index = n - 1
  w.title = def.title
  w.sub = def.sub
  w.isBoss = !!def.boss
  w.queue = []
  for (const grp of def.groups) {
    for (let i = 0; i < grp.count; i++) {
      w.queue.push({ t: grp.delay + i * grp.interval, type: grp.type, portal: grp.portals[i % grp.portals.length] })
    }
  }
  w.queue.sort((a, b) => a.t - b.t)
  w.t = 0
  w.spawned = 0
  w.killed = 0
  w.started = true
  w.active = true
  w.interT = 0
  showWaveBanner(n, def)
  G.audio.waveHorn()
}

function resupply () {
  for (let i = G.pickups.length - 1; i >= 0; i--) {
    const pk = G.pickups[i]
    if (pk.isResupply) { pk.dispose(); G.pickups.splice(i, 1) }
  }
  G.resupplyPickups.length = 0
  for (const [type, x, z] of RESUPPLY_PICKUPS) {
    const pk = new Pickup(G, type, x, z, { ttl: 42 })
    pk.isResupply = true
    G.pickups.push(pk)
    G.resupplyPickups.push(pk)
    G.world.spawnRing(x, z, { scale: 1.4, life: 0.75, color: PICKUP_DEFS[type].glow })
  }
}

function completeWave () {
  const w = G.wave
  if (!w.active) return
  w.active = false
  if (G.ending) return
  if (w.index >= TOTAL_WAVES - 1) { triggerVictory(); return }
  const bonus = Math.round(250 * (w.index + 1) * G.diff.score)
  G.stats.score += bonus
  G.audio.waveClear()
  showToast('ВОЛНА ОЧИЩЕНА', `Бонус +${fmtInt(bonus)} · Арена сбрасывает припасы`, 'good')
  resupply()
  clearFireballs()
  w.interT = 4.8
}

function updateWave (dt) {
  const w = G.wave
  if (G.ending) return
  if (!w.started) {
    w.introT -= dt
    if (w.introT <= 0) startWave(1)
    return
  }
  if (w.active) {
    w.t += dt
    while (w.queue.length && w.queue[0].t <= w.t) {
      const item = w.queue.shift()
      spawnEnemy(item.type, item.portal)
      w.spawned++
    }
    if (w.queue.length === 0 && !G.enemies.some((e) => e.alive)) completeWave()
  } else if (w.interT > 0) {
    w.interT -= dt
    if (w.interT <= 0) startWave(w.index + 2)
  }
}

/* --------------------------------- pickups -------------------------------- */
function dropPickup (type, x, z, ttl = 26) {
  if (!PICKUP_DEFS[type]) return null
  const pk = new Pickup(G, type, x, z, { ttl })
  G.pickups.push(pk)
  return pk
}

function updatePickups (dt) {
  const p = G.player
  for (let i = G.pickups.length - 1; i >= 0; i--) {
    const pk = G.pickups[i]
    pk.update(dt)
    if (!p.dead && !pk.collected && pk.canPickup(p)) {
      if (pk.collect(p)) {
        G.audio.pickup()
        addFeed(pk.def.label, pk.def.color)
        const gx = pk.group.position.x, gz = pk.group.position.z
        G.particles.burst(gx, 1.0, gz, 12, {
          speed: 2.6, up: 1.6, color: hexToRgb(pk.def.glow), life: 0.55, size: 0.26,
          gravity: 1.2, drag: 1.2, floor: 0.05, spread: 0.3
        })
        G.world.spawnRing(gx, gz, { scale: 1.35, life: 0.45, color: pk.def.glow })
      }
    }
    if (pk.collected) {
      pk.dispose()
      G.pickups.splice(i, 1)
    }
  }
}

/* --------------------------------- combat --------------------------------- */
function comboMult () {
  return 1 + Math.min(10, Math.max(0, G.stats.comboCount - 1)) * 0.1
}

function currentWeapon () {
  return G.player.weapons[G.player.cur]
}

function getForward () {
  const p = G.player
  const cp = Math.cos(p.pitch), sp = Math.sin(p.pitch)
  const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw)
  const fx = -sy * cp, fy = sp, fz = -cy * cp
  const rx = cy, ry = 0, rz = -sy
  const ux = ry * fz - rz * fy
  const uy = rz * fx - rx * fz
  const uz = rx * fy - ry * fx
  return { fx, fy, fz, rx, ry, rz, ux, uy, uz }
}

function markHit (head, kill) {
  G.hitmarkerT = kill ? 0.28 : 0.13
  dom.hitmarker.classList.add('show')
  dom.hitmarker.classList.toggle('head', !!head && !kill)
  dom.hitmarker.classList.toggle('kill', !!kill)
  if (kill) G.audio.killConfirm()
  else G.audio.hit()
}

function addTracer (ax, ay, az, bx, by, bz, color) {
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute([ax, ay, az, bx, by, bz], 3))
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
  const line = new THREE.Line(geo, mat)
  G.scene.add(line)
  G.tracers.push({ line, t: 0.075, max: 0.075 })
}

function updateTracers (dt) {
  for (let i = G.tracers.length - 1; i >= 0; i--) {
    const tr = G.tracers[i]
    tr.t -= dt
    if (tr.t <= 0) {
      G.scene.remove(tr.line)
      tr.line.geometry.dispose()
      tr.line.material.dispose()
      G.tracers.splice(i, 1)
    } else {
      tr.line.material.opacity = (tr.t / tr.max) * 0.85
    }
  }
}

function raycastEnemies (ox, oy, oz, dx, dy, dz, maxT) {
  let best = null
  let bestT = maxT
  for (const e of G.enemies) {
    if (!e.alive) continue
    const R = e.def.hitRadius
    const ocx = ox - e.pos.x
    const ocy = oy - e.def.centerY
    const ocz = oz - e.pos.z
    const b = ocx * dx + ocy * dy + ocz * dz
    const c = ocx * ocx + ocy * ocy + ocz * ocz - R * R
    const disc = b * b - c
    if (disc < 0) continue
    const sq = Math.sqrt(disc)
    let t = -b - sq
    if (t < 0.05) t = -b + sq
    if (t < 0.05 || t > bestT) continue
    best = e
    bestT = t
  }
  return best ? { enemy: best, t: bestT } : null
}

function fireShotgun (w) {
  const def = w.def
  const p = G.player
  const f = getForward()
  const ox = p.pos.x
  const oy = EYE + p.jumpY
  const oz = p.pos.z
  const mx = ox + f.fx * 0.68 + f.rx * 0.22 - f.ux * 0.18
  const my = oy + f.fy * 0.68 + f.ry * 0.22 - f.uy * 0.18
  const mz = oz + f.fz * 0.68 + f.rz * 0.22 - f.uz * 0.18
  G.stats.shots++
  const damageMap = new Map()
  let anyHit = false
  let headHit = false
  let killHit = false
  for (let i = 0; i < def.pellets; i++) {
    const a = Math.random() * Math.PI * 2
    const r = Math.sqrt(Math.random()) * def.spread
    const cx = Math.cos(a) * r, cy = Math.sin(a) * r
    let dx = f.fx + f.rx * cx + f.ux * cy
    let dy = f.fy + f.ry * cx + f.uy * cy
    let dz = f.fz + f.rz * cx + f.uz * cy
    const dl = Math.hypot(dx, dy, dz) || 1
    dx /= dl; dy /= dl; dz /= dl
    const wall = G.world.castRay(ox, oy, oz, dx, dy, dz, def.range)
    const maxT = wall.hit ? wall.dist : def.range
    const eh = raycastEnemies(ox, oy, oz, dx, dy, dz, maxT)
    if (eh) {
      const t = eh.t
      const e = eh.enemy
      const falloff = Math.max(0.42, 1 - Math.max(0, t - 8) / (def.range - 8) * 0.58)
      const hy = oy + dy * t
      const head = hy > e.def.headY - 0.42
      const dmg = def.pelletDmg * falloff * (head ? 1.55 : 1)
      const rec = damageMap.get(e) || { dmg: 0, head: false }
      rec.dmg += dmg
      rec.head = rec.head || head
      damageMap.set(e, rec)
      const hx = ox + dx * t, hyy = oy + dy * t, hz = oz + dz * t
      addTracer(mx, my, mz, hx, hyy, hz, 0xffb060)
      G.particles.burst(hx, hyy, hz, 3, {
        speed: 2.6, color: [1, 0.28, 0.1], life: 0.35, size: 0.24, gravity: -4, drag: 1.4, floor: 0.05
      })
    } else if (wall.hit) {
      addTracer(mx, my, mz, wall.x, wall.y, wall.z, 0xffb060)
      G.particles.burst(wall.x, wall.y, wall.z, 2, {
        speed: 2.2, colors: SPARK_COLORS, life: 0.3, size: 0.16, gravity: -6, drag: 1.2, floor: 0.05
      })
    }
  }
  for (const [e, rec] of damageMap) {
    const res = e.takeDamage(rec.dmg, { x: f.fx, z: f.fz }, { head: rec.head, source: 'shotgun' })
    if (res.dealt > 0) {
      anyHit = true
      if (rec.head) headHit = true
      if (res.killed) killHit = true
    }
  }
  if (anyHit) {
    G.stats.hits++
    markHit(headHit, killHit)
  }
  G.audio.shotgun()
  G.addShake(0.24)
  G.pitchKick += 0.032 + Math.random() * 0.012
  G.yawKick += (Math.random() - 0.5) * 0.022
  G.fovKick += 1.1
  G.crosshairKickT = 0.1
  G.weapons.fireKick(0.06)
  G.pumpAt = G.time + 0.27
}

function firePlasma (w) {
  const def = w.def
  const p = G.player
  const f = getForward()
  const ox = p.pos.x + f.fx * 0.6 + f.rx * 0.17 - f.ux * 0.12
  const oy = EYE + p.jumpY + f.fy * 0.6 + f.ry * 0.17 - f.uy * 0.12
  const oz = p.pos.z + f.fz * 0.6 + f.rz * 0.17 - f.uz * 0.12
  const a = projectileAssets
  const group = new THREE.Group()
  const mesh = new THREE.Mesh(a.geo, a.core)
  mesh.scale.set(1, 1, 1.9)
  const sp = new THREE.Sprite(a.glow)
  sp.scale.set(1.45, 1.45, 1)
  group.add(mesh, sp)
  group.position.set(ox, oy, oz)
  G.scene.add(group)
  G.shots.push({
    group,
    pos: new THREE.Vector3(ox, oy, oz),
    vel: new THREE.Vector3(f.fx, f.fy, f.fz).multiplyScalar(def.projectileSpeed),
    dmg: def.pelletDmg, life: def.range / def.projectileSpeed + 0.15, trailT: 0
  })
  G.stats.shots++
  G.audio.plasma()
  G.addShake(0.1)
  G.pitchKick += 0.0065 + Math.random() * 0.004
  G.yawKick += (Math.random() - 0.5) * 0.008
  G.fovKick += 0.35
  G.crosshairKickT = 0.07
  G.weapons.fireKick(0.045)
}

function plasmaImpact (x, y, z) {
  G.particles.burst(x, y, z, 16, {
    speed: 4.6, up: 1.2, colors: PLASMA_COLORS, life: 0.42, size: 0.34, gravity: -1.5, drag: 1.8, floor: 0.05, spread: 0.2
  })
  G.world.spawnRing(x, z, { scale: 1.8, life: 0.34, color: 0x4ed8ff, y: Math.max(0.08, Math.min(3, y - 0.1)) })
  if (G.time - G.lastPlasmaHitSfx > 0.04) {
    G.lastPlasmaHitSfx = G.time
    G.audio.plasmaHit()
  }
}

function removePlasma (i) {
  const s = G.shots[i]
  G.scene.remove(s.group)
  G.shots.splice(i, 1)
}

const _tmpDir = new THREE.Vector3()

function updatePlasma (dt) {
  for (let i = G.shots.length - 1; i >= 0; i--) {
    const s = G.shots[i]
    s.life -= dt
    const speed = s.vel.length()
    const step = speed * dt
    _tmpDir.copy(s.vel).divideScalar(speed || 1)
    const wall = G.world.castRay(s.pos.x, s.pos.y, s.pos.z, _tmpDir.x, _tmpDir.y, _tmpDir.z, step + 0.22)
    let maxT = step + 0.22
    if (wall.hit && wall.dist < maxT) maxT = wall.dist
    const eh = raycastEnemies(s.pos.x, s.pos.y, s.pos.z, _tmpDir.x, _tmpDir.y, _tmpDir.z, maxT)
    if (eh) {
      const t = eh.t
      const hx = s.pos.x + _tmpDir.x * t
      const hy = s.pos.y + _tmpDir.y * t
      const hz = s.pos.z + _tmpDir.z * t
      const e = eh.enemy
      const head = hy > e.def.headY - 0.42
      const res = e.takeDamage(s.dmg * (head ? 1.6 : 1), { x: _tmpDir.x, z: _tmpDir.z }, { head, source: 'plasma' })
      let killed = res.killed
      let anyDealt = res.dealt > 0
      for (const o of G.enemies) {
        if (o === e || !o.alive) continue
        const dx = o.pos.x - hx, dz = o.pos.z - hz
        const dd = Math.hypot(dx, dz)
        if (dd < 2.7) {
          const r2 = o.takeDamage(s.dmg * 0.35 * (1 - dd / 3.8), { x: dx / (dd || 1), z: dz / (dd || 1) }, { source: 'plasma' })
          if (r2.dealt > 0) anyDealt = true
          if (r2.killed) killed = true
        }
      }
      if (anyDealt) {
        G.stats.hits++
        markHit(head, killed)
      }
      plasmaImpact(hx, hy, hz)
      removePlasma(i)
      continue
    }
    if (wall.hit) {
      const t = Math.min(step, wall.dist)
      plasmaImpact(s.pos.x + _tmpDir.x * t, s.pos.y + _tmpDir.y * t, s.pos.z + _tmpDir.z * t)
      removePlasma(i)
      continue
    }
    s.pos.addScaledVector(s.vel, dt)
    if (s.life <= 0) { removePlasma(i); continue }
    s.group.position.copy(s.pos)
    s.group.rotation.z += dt * 9
    s.trailT -= dt
    if (s.trailT <= 0) {
      s.trailT = 0.028
      G.particles.burst(s.pos.x, s.pos.y, s.pos.z, 1, {
        speed: 0.4, colors: PLASMA_COLORS, life: 0.28, size: 0.3, gravity: 0, drag: 1.5, floor: -999
      })
    }
  }
}

/* ------------------------- enemy projectiles & FX ------------------------- */
G.spawnEnemyFireball = (ox, oy, oz, vx, vy, vz, dmg, kind = 'imp') => {
  const k = kind === 'boss' ? 'boss' : 'imp'
  const a = projectileAssets
  const group = new THREE.Group()
  const mesh = new THREE.Mesh(a.fireGeo, a.fireCore[k])
  mesh.scale.set(1, 1, 1.35)
  const sp = new THREE.Sprite(a.fireGlow[k])
  const sc = k === 'boss' ? 2.3 : 1.75
  sp.scale.set(sc, sc, 1)
  group.add(mesh, sp)
  group.position.set(ox, oy, oz)
  G.scene.add(group)
  G.fireballs.push({
    group,
    pos: new THREE.Vector3(ox, oy, oz),
    prev: new THREE.Vector3(ox, oy, oz),
    vel: new THREE.Vector3(vx, vy, vz),
    dmg, kind: k, life: 5.4,
    radius: k === 'boss' ? 0.5 : 0.36,
    phase: Math.random() * 10, trailT: Math.random() * 0.04
  })
  if (G.time - G.lastFireballSfx > 0.1) {
    G.lastFireballSfx = G.time
    G.audio.fireball()
  }
}

function removeFireball (i) {
  G.scene.remove(G.fireballs[i].group)
  G.fireballs.splice(i, 1)
}

function clearFireballs () {
  for (const fb of G.fireballs) G.scene.remove(fb.group)
  G.fireballs.length = 0
}

function fireballBurst (fb, x, y, z) {
  const big = fb.kind === 'boss'
  G.particles.burst(x, y, z, big ? 22 : 14, {
    speed: big ? 5.4 : 4.2, up: 1.6, colors: FIRE_COLORS, life: 0.5,
    size: big ? 0.52 : 0.4, gravity: -2.5, drag: 1.5, floor: 0.05, spread: 0.3
  })
  G.world.spawnRing(x, z, { scale: big ? 2.6 : 1.7, life: 0.38, color: 0xff5a20, y: 0.09 })
  if (G.time - G.lastFbHitSfx > 0.06) {
    G.lastFbHitSfx = G.time
    G.audio.fireballHit()
  }
}

function closestOnSegment (ax, ay, az, bx, by, bz, px, py, pz) {
  const abx = bx - ax, aby = by - ay, abz = bz - az
  const len2 = abx * abx + aby * aby + abz * abz
  let t = len2 > 1e-9 ? ((px - ax) * abx + (py - ay) * aby + (pz - az) * abz) / len2 : 0
  t = clamp(t, 0, 1)
  const cx = ax + abx * t, cy = ay + aby * t, cz = az + abz * t
  const dx = px - cx, dy = py - cy, dz = pz - cz
  return { d2: dx * dx + dy * dy + dz * dz, x: cx, y: cy, z: cz }
}

function updateFireballs (dt) {
  const p = G.player
  for (let i = G.fireballs.length - 1; i >= 0; i--) {
    const fb = G.fireballs[i]
    fb.life -= dt
    fb.prev.copy(fb.pos)
    fb.vel.y -= (fb.kind === 'boss' ? 1.0 : 2.4) * dt
    fb.pos.addScaledVector(fb.vel, dt)
    _tmpDir.subVectors(fb.pos, fb.prev)
    const segLen = _tmpDir.length()
    if (segLen > 0.0001) _tmpDir.divideScalar(segLen)
    const wall = G.world.castRay(fb.prev.x, fb.prev.y, fb.prev.z, _tmpDir.x, _tmpDir.y, _tmpDir.z, segLen + 0.22)
    if (wall.hit && wall.dist <= segLen + 0.22) {
      fireballBurst(fb, wall.x, wall.y + 0.05, wall.z)
      removeFireball(i)
      continue
    }
    if (fb.pos.y <= 0.2) {
      fireballBurst(fb, fb.pos.x, 0.25, fb.pos.z)
      removeFireball(i)
      continue
    }
    const near = closestOnSegment(fb.prev.x, fb.prev.y, fb.prev.z, fb.pos.x, fb.pos.y, fb.pos.z, p.pos.x, EYE * 0.72 + p.jumpY, p.pos.z)
    const pr = 0.62 + fb.radius
    if (!p.dead && near.d2 < pr * pr) {
      fireballBurst(fb, near.x, near.y, near.z)
      G.damagePlayer(fb.dmg, fb.kind === 'boss' ? 'Владыка Бездны' : 'Бес', { origin: fb.pos })
      removeFireball(i)
      continue
    }
    if (fb.life <= 0) {
      fireballBurst(fb, fb.pos.x, fb.pos.y, fb.pos.z)
      removeFireball(i)
      continue
    }
    fb.group.position.copy(fb.pos)
    fb.phase += dt
    fb.group.scale.setScalar(1 + Math.sin(fb.phase * 24) * 0.14)
    fb.group.rotation.x += dt * 7
    fb.group.rotation.y += dt * 9
    fb.trailT -= dt
    if (fb.trailT <= 0) {
      fb.trailT = 0.042
      G.particles.burst(fb.pos.x, fb.pos.y, fb.pos.z, 1, {
        speed: 0.5, colors: FIRE_COLORS, life: 0.34, size: fb.kind === 'boss' ? 0.5 : 0.38,
        gravity: 1.2, drag: 1.6, floor: 0.05
      })
    }
  }
}

function fireballImpactFromWorld (fb) { /* reserved */ }

/* --------------------------- damage & kills ------------------------------- */
function showDamageDir () {
  const p = G.player
  let best = null
  let bd = Infinity
  for (const e of G.enemies) {
    if (!e.alive) continue
    const d = (e.pos.x - p.pos.x) ** 2 + (e.pos.z - p.pos.z) ** 2
    if (d < bd) { bd = d; best = e }
  }
  let rel = Math.random() * Math.PI * 2
  if (best) rel = Math.atan2(best.pos.x - p.pos.x, best.pos.z - p.pos.z) + p.yaw
  dom.damageDir.style.transform = `rotate(${rel}rad)`
  dom.damageDir.classList.add('show')
  G.damageDirT = 0.9
}

G.damagePlayer = (amount, sourceName, opts = {}) => {
  const p = G.player
  if (G.state !== 'playing' || p.dead || G.ending) return
  let dmg = amount
  if (p.armor > 0) {
    const ad = Math.min(p.armor, dmg * 0.62)
    p.armor -= ad
    dmg -= ad
  }
  p.hp = Math.max(0, p.hp - dmg)
  if (!opts.quiet) {
    G.damageFlash = Math.min(1, G.damageFlash + 0.36 + amount / 70)
    G.addShake(Math.min(0.85, 0.14 + amount / 55))
    if (G.time - G.lastHurtSfx > 0.13) {
      G.lastHurtSfx = G.time
      G.audio.hurt()
    }
    showDamageDir()
    G.pitchKick += (Math.random() - 0.5) * 0.035
    G.yawKick += (Math.random() - 0.5) * 0.035
  } else {
    G.damageFlash = Math.min(0.5, G.damageFlash + 0.1)
  }
  if (p.hp <= 0) playerDie()
}

function playerDie () {
  const p = G.player
  if (p.dead) return
  p.dead = true
  p.hp = 0
  G.deathT = 0
  G.ending = { kind: 'defeat', t: 1.55 }
  G.mouseFire = false
  G.touchFire = false
  keys.clear()
  G.audio.playerDeath()
  G.audio.setMode('silent')
  G.weapons.setVisible(false)
  dom.waveBanner.classList.remove('show')
}

G.addShake = (amount) => {
  G.shake = Math.min(1.35, G.shake + amount)
}

G.showToast = showToast

G.meleeFX = (enemy, kind) => {
  const hit = kind !== 'miss'
  const p = G.player
  const dx = p.pos.x - enemy.pos.x, dz = p.pos.z - enemy.pos.z
  const l = Math.hypot(dx, dz) || 1
  const x = enemy.pos.x + (dx / l) * Math.min(1.8, l * 0.5)
  const z = enemy.pos.z + (dz / l) * Math.min(1.8, l * 0.5)
  G.particles.burst(x, 1.2, z, hit ? 9 : 5, {
    speed: 3.2, color: [1, 0.32, 0.12], life: 0.32, size: 0.24, gravity: -5, drag: 1.4, floor: 0.05, spread: 0.3
  })
  G.audio.melee(hit)
}

G.slamFX = (x, z, radius, color = 0xff6a24) => {
  const big = radius > 5.5
  G.world.spawnRing(x, z, { scale: radius * 0.62, life: 0.62, color, y: 0.1 })
  G.world.spawnRing(x, z, { scale: radius * 0.42, life: 0.45, color: 0xffc070, y: 0.13 })
  const n = big ? 46 : 30
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2
    const rr = Math.sqrt(Math.random()) * radius * 0.82
    G.particles.burst(x + Math.cos(a) * rr, 0.25, z + Math.sin(a) * rr, 1, {
      speed: 2.2, up: 2.2, colors: FIRE_COLORS, life: 0.62, size: big ? 0.5 : 0.4, gravity: -1.2, drag: 1.2, floor: 0.05
    })
  }
  G.audio.slam(big)
  G.addShake(big ? 0.62 : 0.4)
}

function triggerVictory () {
  if (G.ending) return
  G.ending = { kind: 'victory', t: 2.0 }
  const bonus = Math.round(5000 * G.diff.score)
  G.stats.score += bonus
  G.mouseFire = false
  G.touchFire = false
  clearFireballs()
  showToast('ВЛАДЫКА БЕЗДНЫ ПАЛ', `Бонус +${fmtInt(bonus)} очков · Разлом закрывается`, 'good')
  G.audio.victory()
  G.audio.setMode('silent')
}

G.onEnemyKilled = (enemy, opts = {}) => {
  const s = G.stats
  const w = G.wave
  s.kills++
  if (w.active) w.killed++
  s.comboCount = s.comboTimer > 0 ? s.comboCount + 1 : 1
  s.comboTimer = 4.6
  const mult = comboMult()
  if (mult > s.bestCombo) s.bestCombo = mult
  s.score += Math.round(enemy.def.score * G.diff.score * mult)

  const big = enemy.isBoss || enemy.type === 'brute'
  const cy = enemy.def.centerY
  const colCount = enemy.isBoss ? 110 : enemy.type === 'brute' ? 58 : enemy.type === 'hound' ? 22 : 28
  G.particles.burst(enemy.pos.x, cy, enemy.pos.z, colCount, {
    speed: enemy.isBoss ? 9 : big ? 6.5 : 4.4, up: 2.2, colors: BLOOD_COLORS,
    life: enemy.isBoss ? 1.1 : 0.8, size: enemy.isBoss ? 0.7 : big ? 0.52 : 0.38,
    gravity: -8, drag: 1.1, floor: 0.05, spread: enemy.def.radius
  })
  G.particles.burst(enemy.pos.x, cy, enemy.pos.z, Math.round(colCount * 0.4), {
    speed: enemy.isBoss ? 7 : 4.5, up: 2.6, colors: FIRE_COLORS,
    life: 0.75, size: 0.4, gravity: -1.5, drag: 1.2, floor: 0.05, spread: enemy.def.radius * 0.7
  })
  G.audio.gore(big)

  if (big) {
    G.world.spawnRing(enemy.pos.x, enemy.pos.z, {
      scale: enemy.isBoss ? 8.5 : 3.6, life: enemy.isBoss ? 1.2 : 0.7,
      color: enemy.isBoss ? 0xff2a14 : 0xff6a24
    })
    G.addShake(enemy.isBoss ? 1.1 : 0.5)
    G.audio.explosion(enemy.isBoss)
  }

  if (!enemy.isBoss) {
    let chance = enemy.type === 'brute' ? 1 : 0.15
    if (G.player.hp < G.player.maxHp * 0.45) chance += 0.12
    if (Math.random() < chance) {
      const pool = enemy.type === 'brute'
        ? ['health_small', 'armor', 'cells', 'shells']
        : ['health_small', 'health_small', 'shells', 'cells', 'armor']
      const type = enemy.type === 'brute' && G.player.hp < G.player.maxHp * 0.5 ? 'health_small' : pool[(Math.random() * pool.length) | 0]
      dropPickup(type, enemy.pos.x, enemy.pos.z, 28)
    }
  }

  if (enemy.isBoss) triggerVictory()
}

/* ----------------------------- player weapons ----------------------------- */
function startReload () {
  if (G.state !== 'playing' || G.ending) return
  const p = G.player
  if (p.dead) return
  const w = currentWeapon()
  if (w.reloading || G.weapons.switching) return
  if (w.mag >= w.def.magSize || w.reserve <= 0) return
  w.reloading = true
  w.reloadT = 0
  w.reloadDur = w.def.reloadDur
  G.weapons.startReload(w.reloadDur)
  G.audio.reload()
}

function finishReload (w) {
  const need = w.def.magSize - w.mag
  const take = Math.min(need, w.reserve)
  w.mag += take
  w.reserve -= take
  w.reloading = false
  w.reloadT = 0
  if (G.weapons) G.weapons.cancelReload()
  G.audio.reloadDone()
}

function cancelReload () {
  const w = currentWeapon()
  if (!w || !w.reloading) return
  w.reloading = false
  w.reloadT = 0
  if (G.weapons) G.weapons.cancelReload()
}

function switchWeapon (idx) {
  if (G.state !== 'playing' || G.ending) return
  const p = G.player
  if (p.dead || idx === p.cur || idx < 0 || idx >= p.weapons.length) return
  if (G.weapons.switching) return
  cancelReload()
  if (G.weapons.selectWeapon(idx)) {
    p.cur = idx
    G.audio.weaponSwitch()
  }
}

function cycleWeapon () {
  if (G.state !== 'playing' || G.ending || G.player.dead) return
  switchWeapon(1 - G.player.cur)
}

function jump () {
  if (G.state !== 'playing' || G.ending) return
  const p = G.player
  if (p.dead || !p.grounded) return
  p.grounded = false
  p.vy = 7.6
  p.jumpY = 0.001
  p.landKick = 0
}

function tryFire () {
  if (G.state !== 'playing' || G.ending) return
  const p = G.player
  if (p.dead || G.weapons.switching) return
  const w = currentWeapon()
  if (w.reloading || w.cooldown > 0) return
  if (w.mag <= 0) {
    if (w.reserve > 0) { startReload(); return }
    // empty: try the other weapon if it has anything left
    const other = p.weapons[1 - p.cur]
    if (other && (other.mag > 0 || other.reserve > 0)) { switchWeapon(1 - p.cur); return }
    w.cooldown = 0.35
    G.audio.dryFire()
    showToast('БОЕЗАПАС ИСЧЕРПАН', 'Подбирай патроны на арене или жди волну припасов', 'danger')
    return
  }
  w.mag--
  w.cooldown = w.def.cooldown
  if (w.def.auto) firePlasma(w)
  else fireShotgun(w)
}

/* ------------------------------ player update ----------------------------- */
function updatePlayer (dt) {
  const p = G.player
  p.landKick = Math.max(0, p.landKick - dt * 4.5)
  if (p.dead) return

  const kf = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0)
  const ks = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0)
  let ix = ks + (isTouch ? stick.x : 0)
  let iy = kf + (isTouch ? -stick.y : 0)
  const il = Math.hypot(ix, iy)
  if (il > 1) { ix /= il; iy /= il }
  const sprintKey = keys.has('ShiftLeft') || keys.has('ShiftRight')
  const touchSprint = isTouch && Math.hypot(stick.x, stick.y) > 0.86 && -stick.y > 0.45
  p.sprinting = !p.dead && p.grounded && ((sprintKey && iy > 0.25 && il > 0.15) || touchSprint)
  const maxSpeed = p.sprinting ? 10.6 : 7.0
  const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw)
  const fx = -sy, fz = -cy, rx = cy, rz = -sy
  const wishX = (fx * iy + rx * ix) * maxSpeed
  const wishZ = (fz * iy + rz * ix) * maxSpeed
  const accel = p.grounded ? (il > 0.05 ? 13 : 16) : 3.4
  const k = Math.min(1, accel * dt)
  p.vx += (wishX - p.vx) * k
  p.vz += (wishZ - p.vz) * k
  if (p.grounded && il < 0.05) {
    const damp = Math.max(0, 1 - dt * 13)
    p.vx *= damp
    p.vz *= damp
  }
  const res = G.world.resolveMove(p.pos, p.vx * dt, p.vz * dt, 0.46)
  if (res.hitX) p.vx = 0
  if (res.hitZ) p.vz = 0
  p.pos.x = clamp(p.pos.x, -49.5, 49.5)
  p.pos.z = clamp(p.pos.z, -49.5, 49.5)

  if (!p.grounded) {
    p.vy -= 23 * dt
    p.jumpY += p.vy * dt
    if (p.jumpY <= 0) {
      p.jumpY = 0
      p.grounded = true
      p.landKick = Math.min(1, Math.max(0, -p.vy / 12))
      p.vy = 0
    }
  }

  // footsteps
  const moveSpeed = Math.hypot(p.vx, p.vz)
  if (p.grounded && moveSpeed > 3) {
    p.stepT += dt * (0.75 + moveSpeed * 0.045)
    if (p.stepT > 0.42) {
      p.stepT = 0
      G.audio.noise(0.05, { type: 'lowpass', freq: p.sprinting ? 300 : 230, vol: p.sprinting ? 0.14 : 0.09 })
    }
  } else p.stepT = 0.2

  // weapon cooldowns & reload
  for (const w of p.weapons) if (w.cooldown > 0) w.cooldown = Math.max(0, w.cooldown - dt)
  const w = currentWeapon()
  if (w.reloading) {
    w.reloadT += dt
    if (w.reloadT >= w.reloadDur) finishReload(w)
  }
  if (G.mouseFire || G.touchFire) {
    if (w.def.auto || isTouch) tryFire()
  }

  // lava pools
  const cell = G.world.cellOf(p.pos.x, p.pos.z)
  if (G.world.cellAt(cell.c, cell.r) === 'L' && p.grounded) {
    p.lavaAcc += dt
    if (p.lavaAcc > 0.36) {
      p.lavaAcc = 0
      G.damagePlayer(6, 'Лава', { quiet: true })
      if (G.time - (G.lastLavaToast || -10) > 3) {
        G.lastLavaToast = G.time
        showToast('ЛАВА', 'Жар Пекла плавит броню — уходи с огня!', 'danger')
      }
    }
  } else p.lavaAcc = 0
}

/* --------------------------------- camera --------------------------------- */
function updateParticleProjection () {
  if (!G.renderer || !G.camera || !G.particles) return
  const h = G.renderer.domElement.height
  G.particles.setProjection(h / (2 * Math.tan(THREE.MathUtils.degToRad(G.camera.fov) / 2)))
}

function updateCamera (dt) {
  const p = G.player
  const cam = G.camera
  const speed = Math.hypot(p.vx, p.vz)
  const move = p.grounded ? Math.min(1, speed / 7) : 0
  p.bobAmt += (move - p.bobAmt) * Math.min(1, dt * 9)
  if (p.grounded && move > 0.02) p.bobT += dt * (7.4 + speed * 0.55)
  const bobY = Math.sin(p.bobT * 2) * 0.042 * p.bobAmt
  const bobRoll = Math.sin(p.bobT) * 0.011 * p.bobAmt

  G.shake = Math.max(0, G.shake - dt * 2.9)
  const sh = G.shake > 0.001 ? G.shake : 0
  const sxp = sh ? (Math.random() - 0.5) * sh * 0.1 : 0
  const syp = sh ? (Math.random() - 0.5) * sh * 0.1 : 0
  const sr = sh ? (Math.random() - 0.5) * sh * 0.055 : 0

  let camY = EYE + p.jumpY + bobY
  let roll = bobRoll + sr
  if (p.dead) {
    const k = easeOutCubic(Math.min(1, G.deathT / 1.15))
    camY = EYE - k * (EYE - 0.42)
    roll += k * 0.72
  }
  cam.position.set(p.pos.x, camY, p.pos.z)
  cam.rotation.set(p.pitch + G.pitchKick + sxp, p.yaw + G.yawKick + syp, roll, 'YXZ')

  const targetFov = clamp(74 + (p.sprinting && !p.dead ? 4 : 0) + G.fovKick, 72, 88)
  if (Math.abs(cam.fov - targetFov) > 0.008) {
    cam.fov += (targetFov - cam.fov) * Math.min(1, dt * 10)
    cam.updateProjectionMatrix()
    updateParticleProjection()
  }
}

function addLook (dx, dy) {
  if (G.state !== 'playing' || G.ending) return
  const p = G.player
  if (p.dead) return
  const s = 0.0022 * settings.sens * (isTouch ? 1.85 : 1)
  p.yaw -= dx * s
  p.pitch = clamp(p.pitch - dy * s, -1.42, 1.42)
  G.lookDX += dx * s
  G.lookDY += dy * s
  if (p.yaw > Math.PI * 4) p.yaw -= Math.PI * 4
  if (p.yaw < -Math.PI * 4) p.yaw += Math.PI * 4
}

/* ---------------------------------- HUD ----------------------------------- */
const textCache = new WeakMap()
const styleCache = new WeakMap()
const reloadLabel = dom.reloadHint.lastElementChild
const waveStatusBox = dom.hudStatus.parentElement

function setText (node, v) {
  if (!node) return
  if (textCache.get(node) === v) return
  textCache.set(node, v)
  node.textContent = v
}

function setWidth (node, v) {
  if (!node) return
  if (styleCache.get(node) === v) return
  styleCache.set(node, v)
  node.style.width = v
}

function setOpacity (node, v) {
  if (!node) return
  if (styleCache.get(node) === v) return
  styleCache.set(node, v)
  node.style.opacity = v
}

function updateHUD () {
  const p = G.player
  const w = p.weapons[p.cur]
  const s = G.stats
  const wave = G.wave
  if (!p) return

  setText(dom.hudHp, String(Math.max(0, Math.ceil(p.hp))))
  setText(dom.hudArmor, String(Math.max(0, Math.ceil(p.armor))))
  setWidth(dom.hpFill, `${clamp((p.hp / p.maxHp) * 100, 0, 100).toFixed(1)}%`)
  setWidth(dom.armorFill, `${clamp((p.armor / p.maxArmor) * 100, 0, 100).toFixed(1)}%`)

  setText(dom.hudScore, fmtHudScore(s.score))
  setText(dom.hudTime, fmtTime(s.time))
  setText(dom.hudKills, String(s.kills))
  setText(dom.hudCombo, `×${comboMult().toFixed(1)}`)
  dom.hudCombo.classList.toggle('hot', s.comboCount >= 5)

  setText(dom.hudAmmo, String(w.mag).padStart(2, '0'))
  setText(dom.hudReserve, String(w.reserve))
  setText(dom.hudWeaponName, w.def.name)
  setText(dom.hudAmmoLabel, w.def.ammoLabel)
  if (hudCache.weaponSlot !== p.cur) {
    hudCache.weaponSlot = p.cur
    dom.weaponSlots.forEach((el, i) => el.classList.toggle('active', i === p.cur))
  }
  setWidth(dom.reloadFill, `${(w.reloading ? clamp(w.reloadT / w.reloadDur, 0, 1) * 100 : 0).toFixed(1)}%`)

  // wave header
  const wnum = Math.max(1, wave.index + 1)
  setText(dom.hudWaveNum, `ВОЛНА ${padWave(wnum)}`)
  setText(dom.hudWaveName, wave.title || WAVES[0].title)
  const total = wave.started ? wave.spawned + wave.queue.length : 0
  const remaining = Math.max(0, total - wave.killed)
  let status = 'ПРИГОТОВЬСЯ'
  let meter = 0
  let inter = false
  if (wave.started && wave.active) {
    status = `ОСТАЛОСЬ ${padWave(remaining)}`
    meter = total > 0 ? wave.killed / total : 0
  } else if (wave.started && wave.interT > 0) {
    status = `ПЕРЕДЫШКА ${Math.ceil(wave.interT)}`
    meter = 1
    inter = true
  } else if (wave.started) {
    status = 'АРЕНА ЧИСТА'
    meter = 1
  }
  setText(dom.hudStatus, status)
  waveStatusBox.classList.toggle('intermission', inter)
  setWidth(dom.waveMeterFill, `${clamp(meter * 100, 0, 100).toFixed(1)}%`)

  // boss bar
  let boss = null
  for (const e of G.enemies) if (e.isBoss && e.alive) { boss = e; break }
  dom.bossBar.classList.toggle('show', !!boss)
  if (boss) {
    setWidth(dom.bossFill, `${clamp((boss.hp / boss.maxHp) * 100, 0, 100).toFixed(1)}%`)
    const p2 = !!boss.bossPhase2
    dom.bossBar.classList.toggle('phase2', p2)
    setText(dom.bossPhase, p2 ? 'ФАЗА II · ЯРОСТЬ' : 'ФАЗА I')
  }

  // reload / ammo hint
  let hintMode = ''
  if (w.reloading) hintMode = 'reloading'
  else if (w.mag <= 0 && w.reserve > 0) hintMode = 'need'
  else if (w.mag <= 0 && w.reserve <= 0) hintMode = 'empty'
  dom.reloadHint.classList.toggle('show', hintMode !== '')
  dom.reloadHint.classList.toggle('reloading', hintMode === 'reloading')
  dom.reloadHint.classList.toggle('warn', hintMode === 'empty')
  setText(reloadLabel, hintMode === 'reloading' ? 'ПЕРЕЗАРЯДКА…' : hintMode === 'empty' ? 'ПУСТО — ИЩИ ПАТРОНЫ' : 'ПЕРЕЗАРЯДКА')

  dom.crosshair.classList.toggle('reloading', w.reloading)
  dom.crosshair.classList.toggle('kick', G.crosshairKickT > 0)

  const low = !p.dead && p.hp / p.maxHp < 0.3
  dom.statHealth.classList.toggle('low', low)
  dom.fxLowhp.classList.toggle('show', low)
  if (dom.armorFill) dom.statArmor.classList.toggle('empty', p.armor <= 0)

  setOpacity(dom.fxDamage, clamp(G.damageFlash, 0, 1).toFixed(2))
  if (hudCache.reloading !== w.reloading) {
    hudCache.reloading = w.reloading
    for (const b of dom.touchBtns) {
      if (b.dataset.touch === 'reload') {
        b.classList.toggle('spin', w.reloading)
        b.classList.toggle('active', w.reloading)
      }
    }
  }
}

/* ------------------------------ main gameplay ----------------------------- */
function updatePlaying (dt) {
  const p = G.player
  const s = G.stats
  s.time += dt
  G.time = s.time

  if (s.comboTimer > 0) {
    s.comboTimer -= dt
    if (s.comboTimer <= 0) s.comboCount = 0
  }
  if (G.hitmarkerT > 0) {
    G.hitmarkerT -= dt
    if (G.hitmarkerT <= 0) dom.hitmarker.classList.remove('show', 'kill', 'head')
  }
  if (G.damageDirT > 0) {
    G.damageDirT -= dt
    if (G.damageDirT <= 0) dom.damageDir.classList.remove('show')
  }
  if (G.crosshairKickT > 0) G.crosshairKickT -= dt
  if (G.damageFlash > 0) G.damageFlash = Math.max(0, G.damageFlash - dt * 1.85)
  G.pitchKick *= Math.exp(-dt * 11)
  G.yawKick *= Math.exp(-dt * 11)
  G.fovKick *= Math.exp(-dt * 8)

  if (!p.dead && p.hp > 0 && p.hp / p.maxHp < 0.3) {
    G.heartT -= dt
    if (G.heartT <= 0) {
      G.heartT = 1.15
      G.audio.heartbeat()
    }
  } else G.heartT = 0.3

  if (G.pumpAt && G.time >= G.pumpAt) {
    G.pumpAt = 0
    G.audio.pump()
  }

  G.world.updateFlow(p.pos.x, p.pos.z)
  updatePlayer(dt)
  if (p.dead) G.deathT += dt
  updateWave(dt)

  for (let i = G.enemies.length - 1; i >= 0; i--) {
    const e = G.enemies[i]
    if (G.ending && e.alive) continue
    e.update(dt, p)
    if (e.removeMe) {
      e.dispose()
      G.enemies.splice(i, 1)
    }
  }

  updateFireballs(dt)
  updatePlasma(dt)
  updateTracers(dt)
  updatePickups(dt)

  G.world.update(dt, G.camera, p.pos)
  G.particles.update(dt)

  updateCamera(dt)
  if (!p.dead) {
    G.weapons.update(dt, {
      lookDX: G.lookDX, lookDY: G.lookDY,
      speed: Math.hypot(p.vx, p.vz), grounded: p.grounded,
      time: G.clock, bobRate: p.sprinting ? 10.4 : 8.2, land: p.landKick
    })
  }
  G.lookDX = 0
  G.lookDY = 0

  if (G.ending) {
    G.ending.t -= dt
    if (G.ending.t <= 0) {
      const victory = G.ending.kind === 'victory'
      G.ending = null
      showEnd(victory)
      return
    }
  }
  updateHUD()
}

/* --------------------------------- input ---------------------------------- */
const MOVE_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'ShiftLeft', 'ShiftRight'
])

function uiClick () {
  ensureAudio()
  G.audio.uiClick()
}

function togglePause () {
  if (modalOpen) { closeModal(); return }
  if (G.state === 'playing') {
    if (G.ending || G.player.dead) return
    uiClick()
    pauseGame()
  } else if (G.state === 'paused') {
    uiClick()
    resumeGame()
  }
}

function onKeyDown (e) {
  const code = e.code
  if (e.repeat) {
    if (G.state === 'playing' && (MOVE_KEYS.has(code) || code === 'Space')) e.preventDefault()
    return
  }
  if (code === 'Escape' || code === 'KeyP') {
    if (modalOpen) { closeModal(); e.preventDefault(); return }
    if (G.state === 'playing' || G.state === 'paused') {
      togglePause()
      e.preventDefault()
      return
    }
    if (G.state === 'menu' && modalOpen) closeModal()
    return
  }
  if (code === 'KeyM') {
    settings.muted = !settings.muted
    saveSettings(settings)
    syncSettingsUI()
    ensureAudio()
    applyAudioSettings()
    return
  }
  if (modalOpen) return

  if (G.state === 'menu') {
    if (code === 'Enter' || code === 'NumpadEnter') { ensureAudio(); startGame(); e.preventDefault() }
    return
  }
  if (G.state === 'end') {
    if (code === 'Enter' || code === 'NumpadEnter') { ensureAudio(); startGame(); e.preventDefault() }
    return
  }
  if (G.state !== 'playing') return
  if (G.ending || G.player.dead) return

  if (MOVE_KEYS.has(code)) {
    keys.add(code)
    e.preventDefault()
    return
  }
  if (code === 'Space') {
    jump()
    e.preventDefault()
    return
  }
  if (code === 'KeyR') { startReload(); return }
  if (code === 'KeyQ' || code === 'Tab') { cycleWeapon(); e.preventDefault(); return }
  if (code === 'Digit1' || code === 'Numpad1') { switchWeapon(0); return }
  if (code === 'Digit2' || code === 'Numpad2') { switchWeapon(1); return }
}

function onKeyUp (e) {
  keys.delete(e.code)
}

function bindInput () {
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)

  window.addEventListener('blur', () => {
    keys.clear()
    G.mouseFire = false
    G.touchFire = false
  })

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      keys.clear()
      G.mouseFire = false
      G.touchFire = false
      if (G.state === 'playing' && !G.ending && !G.player.dead) pauseGame()
    }
  })

  document.addEventListener('pointerlockchange', () => {
    const canvas = G.renderer.domElement
    const locked = document.pointerLockElement === canvas
    G.locked = locked
    if (locked) {
      G.lockFailed = false
      clearTimeout(G.lockTimer)
      return
    }
    if (G.ignoreUnlock) { G.ignoreUnlock = false; return }
    if (G.state === 'playing' && !G.ending && !G.player.dead) pauseGame()
  })

  document.addEventListener('pointerlockerror', () => {
    G.lockFailed = true
  })

  const canvas = G.renderer.domElement

  canvas.addEventListener('mousedown', (e) => {
    if (isTouch) return
    if (G.state !== 'playing' || modalOpen || G.ending || G.player.dead) return
    if (e.button === 0) {
      ensureAudio()
      if (document.pointerLockElement !== canvas && !G.lockFailed) requestLock()
      G.mouseFire = true
      tryFire()
      e.preventDefault()
    }
  })

  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) G.mouseFire = false
  })

  window.addEventListener('mousemove', (e) => {
    if (isTouch || G.state !== 'playing') return
    if (document.pointerLockElement === canvas || G.lockFailed) {
      addLook(e.movementX || 0, e.movementY || 0)
    }
  })

  window.addEventListener('wheel', (e) => {
    if (G.state !== 'playing' || modalOpen) return
    if (Math.abs(e.deltaY) < 2) return
    cycleWeapon()
    e.preventDefault()
  }, { passive: false })

  canvas.addEventListener('contextmenu', (e) => e.preventDefault())
  document.addEventListener('contextmenu', (e) => {
    if (G.state === 'playing') e.preventDefault()
  })

  // touch controls
  const stickEl = dom.touchStick
  const knobEl = dom.touchKnob
  let stickId = null
  let stickCx = 0
  let stickCy = 0
  let stickR = 44

  const moveStick = (e) => {
    const dx = e.clientX - stickCx
    const dy = e.clientY - stickCy
    const len = Math.hypot(dx, dy)
    const k = len > stickR ? stickR / len : 1
    const ox = dx * k
    const oy = dy * k
    stick.x = clamp(ox / stickR, -1, 1)
    stick.y = clamp(oy / stickR, -1, 1)
    knobEl.style.setProperty('--jx', ox.toFixed(1) + 'px')
    knobEl.style.setProperty('--jy', oy.toFixed(1) + 'px')
  }

  const endStick = (e) => {
    if (e && e.pointerId !== undefined && e.pointerId !== stickId) return
    stickId = null
    stick.x = 0
    stick.y = 0
    stickEl.classList.remove('active')
    knobEl.style.setProperty('--jx', '0px')
    knobEl.style.setProperty('--jy', '0px')
  }

  if (stickEl) {
    stickEl.addEventListener('pointerdown', (e) => {
      if (G.state !== 'playing' || modalOpen) return
      e.preventDefault()
      ensureAudio()
      stickId = e.pointerId
      try { stickEl.setPointerCapture(e.pointerId) } catch (err) {}
      const r = stickEl.getBoundingClientRect()
      stickCx = r.left + r.width / 2
      stickCy = r.top + r.height / 2
      stickR = Math.max(24, r.width * 0.36)
      stickEl.classList.add('active')
      moveStick(e)
    })
    stickEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== stickId) return
      e.preventDefault()
      moveStick(e)
    })
    stickEl.addEventListener('pointerup', endStick)
    stickEl.addEventListener('pointercancel', endStick)
    stickEl.addEventListener('lostpointercapture', (e) => { if (e.pointerId === stickId) endStick(e) })
  }

  const lookEl = dom.touchLook
  let lookId = null
  let lookX = 0
  let lookY = 0
  if (lookEl) {
    lookEl.addEventListener('pointerdown', (e) => {
      if (G.state !== 'playing' || modalOpen) return
      e.preventDefault()
      ensureAudio()
      lookId = e.pointerId
      lookX = e.clientX
      lookY = e.clientY
      try { lookEl.setPointerCapture(e.pointerId) } catch (err) {}
    })
    lookEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== lookId) return
      e.preventDefault()
      const dx = e.clientX - lookX
      const dy = e.clientY - lookY
      lookX = e.clientX
      lookY = e.clientY
      addLook(dx * 1.35, dy * 1.35)
    })
    const endLook = (e) => { if (e.pointerId === lookId) lookId = null }
    lookEl.addEventListener('pointerup', endLook)
    lookEl.addEventListener('pointercancel', endLook)
    lookEl.addEventListener('lostpointercapture', endLook)
  }

  for (const btn of dom.touchBtns) {
    const action = btn.dataset.touch
    const down = (e) => {
      if (G.state !== 'playing' || modalOpen) return
      e.preventDefault()
      e.stopPropagation()
      ensureAudio()
      if (action === 'fire') {
        G.touchFire = true
        btn.classList.add('active')
        tryFire()
      } else if (action === 'reload') {
        startReload()
      } else if (action === 'switch') {
        cycleWeapon()
      } else if (action === 'jump') {
        jump()
      }
      try { btn.setPointerCapture(e.pointerId) } catch (err) {}
    }
    const up = (e) => {
      if (action === 'fire') {
        G.touchFire = false
        btn.classList.remove('active')
      }
    }
    btn.addEventListener('pointerdown', down)
    btn.addEventListener('pointerup', up)
    btn.addEventListener('pointercancel', up)
    btn.addEventListener('lostpointercapture', up)
    btn.addEventListener('click', (e) => e.preventDefault())
  }
}

/* --------------------------------- UI wiring ------------------------------- */
function bindUI () {
  dom.btnStart.addEventListener('click', () => { ensureAudio(); G.audio.uiClick(); startGame() })
  dom.btnHelp.addEventListener('click', () => { uiClick(); openModal('help-modal') })
  dom.btnSettings.addEventListener('click', () => { uiClick(); openModal('settings-modal') })
  dom.btnHelpClose.addEventListener('click', () => { uiClick(); closeModal() })
  dom.btnSettingsClose.addEventListener('click', () => { uiClick(); closeModal() })
  dom.btnSettingsDone.addEventListener('click', () => { uiClick(); closeModal(); saveSettings(settings) })

  for (const node of [dom.settingsModal, dom.helpModal]) {
    if (!node) continue
    node.addEventListener('mousedown', (e) => { if (e.target === node) closeModal() })
  }

  for (const b of dom.diffBtns) {
    b.addEventListener('click', () => {
      const d = b.dataset.diff
      if (!DIFFS[d]) return
      settings.diff = d
      saveSettings(settings)
      syncDiffUI()
      uiClick()
    })
  }

  dom.btnHudPause.addEventListener('click', () => {
    if (G.state === 'playing' && !G.ending && !G.player.dead) { uiClick(); pauseGame() }
  })

  dom.btnResume.addEventListener('click', () => { uiClick(); resumeGame() })
  dom.btnPauseSettings.addEventListener('click', () => { uiClick(); openModal('settings-modal') })
  dom.btnPauseHelp.addEventListener('click', () => { uiClick(); openModal('help-modal') })
  dom.btnPauseRestart.addEventListener('click', () => { uiClick(); startGame() })
  dom.btnPauseMenu.addEventListener('click', () => { uiClick(); toMenu() })

  dom.btnAgain.addEventListener('click', () => { uiClick(); startGame() })
  dom.btnEndMenu.addEventListener('click', () => { uiClick(); toMenu() })

  dom.weaponSlots.forEach((el, i) => {
    el.addEventListener('click', () => {
      if (G.state === 'playing' && !G.ending) switchWeapon(i)
    })
  })

  dom.setSens.addEventListener('input', () => {
    settings.sens = clamp(parseFloat(dom.setSens.value) || 1, 0.3, 2.5)
    saveSettings(settings)
    dom.setSensVal.textContent = Number(settings.sens).toFixed(2)
  })
  dom.setVolume.addEventListener('input', () => {
    settings.volume = clamp((parseFloat(dom.setVolume.value) || 0) / 100, 0, 1)
    saveSettings(settings)
    dom.setVolumeVal.textContent = String(Math.round(settings.volume * 100))
    ensureAudio()
    applyAudioSettings()
  })
  dom.setMusic.addEventListener('input', () => {
    settings.music = clamp((parseFloat(dom.setMusic.value) || 0) / 100, 0, 1)
    saveSettings(settings)
    dom.setMusicVal.textContent = String(Math.round(settings.music * 100))
    ensureAudio()
    applyAudioSettings()
  })
  dom.setMute.addEventListener('click', () => {
    settings.muted = !settings.muted
    saveSettings(settings)
    ensureAudio()
    applyAudioSettings()
    syncSettingsUI()
    G.audio.uiClick()
  })
  dom.btnSettingsDefaults.addEventListener('click', () => {
    settings = defaultSettings()
    saveSettings(settings)
    ensureAudio()
    applyAudioSettings()
    syncSettingsUI()
    G.audio.uiClick()
  })
}

/* ------------------------------ frame & resize ----------------------------- */
function onResize () {
  const w = Math.max(1, window.innerWidth)
  const h = Math.max(1, window.innerHeight)
  const pr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.6 : 2)
  G.renderer.setPixelRatio(pr)
  G.renderer.setSize(w, h, false)
  G.camera.aspect = w / h
  G.camera.updateProjectionMatrix()
  if (G.weapons) G.weapons.setAspect(w / h)
  updateParticleProjection()
}

function renderFrame () {
  const r = G.renderer
  if (!r || !G.scene || !G.camera) return
  r.setRenderTarget(null)
  r.clear(true, true, true)
  r.render(G.scene, G.camera)
  if (G.state === 'playing' && G.weapons && G.weapons.visible) {
    r.clearDepth()
    r.render(G.weapons.scene, G.weapons.camera)
  }
}

let lastFrame = performance.now()

function frame (now) {
  requestAnimationFrame(frame)
  if (G.state === 'loading' || !G.renderer) return
  let dt = (now - lastFrame) / 1000
  lastFrame = now
  if (!Number.isFinite(dt) || dt < 0) dt = 0
  dt = Math.min(dt, 0.05)
  G.clock += dt

  if (G.state === 'playing') {
    updatePlaying(dt)
  } else if (G.state === 'menu') {
    updateMenuCamera(dt)
    G.world.update(dt, G.camera, G.player.pos)
    G.particles.update(dt)
  } else if (G.state === 'end') {
    G.world.update(dt, G.camera, G.player.pos)
    G.particles.update(dt)
  }
  renderFrame()
}

/* ---------------------------------- boot ---------------------------------- */
async function boot () {
  try {
    setLoading(10, 'РОЗЖИГАЕМ ПЕЧЬ ПЕКЛА…')
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
    await Promise.race([Promise.resolve(fontsReady).catch(() => {}), sleep(1400)])
    await sleep(20)

    setupRenderer()
    setLoading(24, 'ПРОБУЖДАЕМ ТЕКСТУРЫ И СВЕТ…')
    await sleep(20)
    G.tex = createTextures()

    setLoading(42, 'ВОЗВОДИМ СТЕНЫ АРЕНЫ…')
    await sleep(20)
    G.particles = new Particles(1300)
    G.scene.add(G.particles.points)
    G.world = new World(G.scene, G.tex, G.particles)

    setLoading(66, 'ЗАЖИГАЕМ ЖАРОВНИ И ВРАТА…')
    await sleep(20)
    ensureProjectileAssets()
    G.weapons = new WeaponSystem(G.renderer, G.tex)
    G.player = newPlayer()
    dom.hudSigil.src = paintHudSigil('#ff5b22')

    setLoading(84, 'ЗАРЯЖАЕМ «МОЛОТ» И «ЖНЕЦ»…')
    await sleep(20)
    bindUI()
    bindInput()
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', () => setTimeout(onResize, 120))
    onResize()
    syncSettingsUI()

    setLoading(100, 'ГОТОВО К СПУСКУ')
    await sleep(240)
    dom.loading.classList.add('hidden')
    toMenu()
    lastFrame = performance.now()
    requestAnimationFrame(frame)
  } catch (err) {
    console.error('[HELLBREACH] boot failed', err)
    if (dom.loadingSub) dom.loadingSub.textContent = 'ОШИБКА ЗАГРУЗКИ: ' + (err && err.message ? err.message : String(err))
    if (dom.loadingFill) dom.loadingFill.style.background = '#ff3b1f'
  }
}

// Small diagnostic handle (used by automated browser verification).
window.__HB = {
  G,
  startGame, toMenu, pauseGame, resumeGame,
  spawnEnemy, spawnMinion, startWave, completeWave, triggerVictory, showEnd,
  dropPickup, fireShotgun, firePlasma, getForward
}

boot()
