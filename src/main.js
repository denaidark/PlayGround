// Costa Sol GP — main game controller: scene setup, game state, input, camera,
// HUD, menus and the frame loop. Gameplay glue around Race (physics/AI),
// buildWorld (environment), createCar (models) and SoundSystem (audio).

import * as THREE from 'three';
import { Track, LAPS, wrapAngle } from './track.js';
import { createCar as buildCarModel } from './car.js';
import { buildWorld } from './world.js';
import { SoundSystem } from './audio.js';
import * as Race from './race.js';

const clamp = Race.clamp;
const lerp = Race.lerp;
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const $ = (id) => document.getElementById(id);
const parseHex = (s) => parseInt(String(s).replace('#', ''), 16);

const MAX_KMH = 320;
const COUNT_STEP = 1.05; // seconds per countdown number
const DIFFICULTIES = {
  rookie: { label: 'ROOKIE', pace: 0.885, mistakeCd: 0.72 },
  pro: { label: 'PRO', pace: 0.952, mistakeCd: 1.0 },
  legend: { label: 'LEGEND', pace: 1.008, mistakeCd: 1.55 },
};

// AI grid. `pace` is a driver multiplier applied on top of the difficulty pace.
const AI_DRIVERS = [
  { name: 'M. VEGA', team: 'COSTA RACING', number: 12, primary: '#10b7cc', accent: '#fff0d8', pace: 0.985, lineBias: 0.94 },
  { name: 'L. MARÍN', team: 'SOL Y MAR', number: 21, primary: '#ffc531', accent: '#15223e', pace: 0.975, lineBias: 1.0 },
  { name: 'A. BRUNO', team: 'VELA CORSE', number: 33, primary: '#ff3d86', accent: '#fff0d8', pace: 0.99, lineBias: 0.96 },
  { name: 'K. OSEI', team: 'PALMA GP', number: 44, primary: '#8fdc3c', accent: '#101f3c', pace: 0.965, lineBias: 1.0 },
  { name: 'R. QUINN', team: 'MAREA', number: 55, primary: '#f2ead8', accent: '#e8452c', pace: 0.98, lineBias: 0.97 },
];

const State = { MENU: 'menu', COUNTDOWN: 'countdown', RACE: 'race', FINISH: 'finish', RESULTS: 'results' };

// ---------------------------------------------------------------------------
// DOM
// ---------------------------------------------------------------------------
const el = {};
for (const id of [
  'game', 'menu', 'hud', 'touchUI', 'pause', 'results', 'loader', 'menuMuteBtn', 'muteBtn', 'swatches', 'liveryName',
  'difficulty', 'className', 'startBtn', 'posNum', 'lapNum', 'curTime', 'bestTime', 'totTime', 'minimap', 'pauseBtn', 'toast',
  'gearNum', 'speedNum', 'speedArc', 'dialTicks', 'nitroFill', 'countdown', 'countSub', 'countNum', 'finishBanner',
  'finishSmall', 'finishBig', 'finishPos', 'btnDrift', 'btnLeft', 'btnRight', 'btnBoost', 'btnBrake', 'btnGas',
  'resumeBtn', 'restartBtn', 'quitBtn', 'againBtn', 'menuBtn', 'resEyebrow', 'resTitle', 'resSub', 'resPos', 'resTotal',
  'resBest', 'resTop', 'standings', 'speedlines', 'flash', 'vignette',
]) el[id] = $(id);
el.startSub = document.querySelector('.start-sub');

const LIVERIES = [...el.swatches.querySelectorAll('.swatch')].map((b) => ({
  idx: Number(b.dataset.idx), primary: b.dataset.primary, accent: b.dataset.accent, name: b.dataset.name,
}));

// ---------------------------------------------------------------------------
// Persistent preferences (best-effort)
// ---------------------------------------------------------------------------
const prefs = { livery: 0, diff: 'pro', muted: false };
try {
  const raw = JSON.parse(localStorage.getItem('costaSolGP.prefs') || 'null');
  if (raw && typeof raw === 'object') {
    if (Number.isInteger(raw.livery) && raw.livery >= 0 && raw.livery < LIVERIES.length) prefs.livery = raw.livery;
    if (typeof raw.diff === 'string' && DIFFICULTIES[raw.diff]) prefs.diff = raw.diff;
    prefs.muted = !!raw.muted;
  }
} catch (e) { /* private mode etc. */ }
function savePrefs() {
  try { localStorage.setItem('costaSolGP.prefs', JSON.stringify(prefs)); } catch (e) { /* ignore */ }
}

// ---------------------------------------------------------------------------
// Globals
// ---------------------------------------------------------------------------
let renderer, camera, scene, track, world;
const audio = new SoundSystem();
let state = State.MENU;
let paused = false;
let clock = 0;
let raceTime = 0;
let countdownT = 0;
let countIdx = -1;
let goHideT = 0;
let finishT = 0;
let resultsT = 0;
let debugAutopilot = false;
let debugFrozen = false;
let rubberT = 0;
let liveryIdx = prefs.livery;
let diffKey = prefs.diff;
let muted = prefs.muted;
let player = null;
let entries = [];
let states = [];

// Camera state
const focus = new THREE.Vector3();
const lookCur = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
let camYaw = 0;
let camHeight = 2.6;
let camShake = 0;
let menuCamReady = false;

// HUD state
let dialLen = 351;
let miniBg = null;
let miniCtx = null;
let miniProject = null;
let toastTimer = 0;
let flashTimer = 0;

// Input state
const keys = new Set();
const touch = { left: false, right: false, gas: false, brake: false, drift: false, boost: false };
const driveInput = { steer: 0, throttle: 0, brake: 0, drift: false, boost: false };
const GAME_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight']);

// Quality / frame pacing
let qualityScale = 1;
let frameAcc = 0, frameFrames = 0;
let isTouch = false;

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
function fmtTime(t) {
  if (!(t > 0.0005)) return '0:00.000';
  const ms = Math.floor(t * 1000 + 0.0001);
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = ms % 1000;
  return `${m}:${String(s).padStart(2, '0')}.${String(r).padStart(3, '0')}`;
}

function gearFor(speed) {
  const th = [0, 12, 23, 35, 47, 60];
  let g = 1;
  for (let i = 1; i < th.length; i++) if (speed >= th[i]) g = i + 1;
  return Math.min(6, g);
}

function showToast(html, ms = 2000) {
  el.toast.innerHTML = html;
  el.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('show'), ms);
}

function flashScreen() {
  el.flash.classList.add('on');
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => el.flash.classList.remove('on'), 70);
}

function setCountText(text, isGo) {
  el.countNum.textContent = text;
  el.countNum.classList.toggle('go', !!isGo);
  el.countNum.classList.remove('pop');
  void el.countNum.offsetWidth;
  el.countNum.classList.add('pop');
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
async function boot() {
  detectTouch();
  applyPrefsToUI();
  try {
    await Promise.all([
      document.fonts.load('900 64px "Barlow Condensed"'),
      document.fonts.load('italic 900 64px "Barlow Condensed"'),
      document.fonts.load('800 64px "Barlow Condensed"'),
      document.fonts.load('800 12px "Manrope"'),
      document.fonts.load('600 12px "Manrope"'),
    ]);
  } catch (e) { /* fall back to system fonts */ }

  try {
    init();
  } catch (err) {
    console.error(err);
    const sub = document.querySelector('.loader-sub');
    if (sub) sub.textContent = 'WEBGL IS REQUIRED TO RUN THIS RACE';
    return;
  }

  bindUI();
  // Let the first frames (and the hidden-tab friendly start) render before lifting the curtain.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    el.loader.classList.add('done');
    setTimeout(() => { if (el.loader && el.loader.parentNode) el.loader.parentNode.removeChild(el.loader); }, 900);
  }));
}

function detectTouch() {
  isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)
    || ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0;
  if (isTouch) document.body.classList.add('touch');
  window.addEventListener('touchstart', () => {
    if (!document.body.classList.contains('touch')) { document.body.classList.add('touch'); isTouch = true; resize(); }
  }, { passive: true, once: true });
}

function applyPrefsToUI() {
  // Livery
  liveryIdx = clamp(liveryIdx, 0, LIVERIES.length - 1);
  el.swatches.querySelectorAll('.swatch').forEach((b) => b.classList.toggle('active', Number(b.dataset.idx) === liveryIdx));
  el.liveryName.textContent = LIVERIES[liveryIdx].name;
  // Difficulty
  if (!DIFFICULTIES[diffKey]) diffKey = 'pro';
  el.difficulty.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.diff === diffKey));
  el.className.textContent = DIFFICULTIES[diffKey].label;
  el.startSub.textContent = `${DIFFICULTIES[diffKey].label} CLASS · ${LAPS} LAPS`;
  // Mute
  document.body.classList.toggle('muted', muted);
  for (const b of [el.muteBtn, el.menuMuteBtn]) if (b) b.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
}

function init() {
  const canvas = el.game;
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a1d3d);
  camera = new THREE.PerspectiveCamera(41, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 2600);
  camera.position.set(0, 6, 20);

  track = new Track();
  world = buildWorld(scene, renderer, track);

  buildEntries();
  buildMinimapBg();
  setupDial();
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));

  audio.setMuted(muted);
  leaveToMenu(true);
  camShake = 0;
  lookCur.set(0, 1, 0);

  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Grid / entries
// ---------------------------------------------------------------------------
function gridSlot(i) {
  const row = Math.floor(i / 2);
  const col = i % 2;
  return { off: 8 + row * 8.5, d: col === 0 ? 2.75 : -2.75 };
}

function buildEntries() {
  const livery = LIVERIES[liveryIdx];
  const pModel = buildCarModel({ primary: parseHex(livery.primary), accent: parseHex(livery.accent), number: 7, flame: true });
  scene.add(pModel.root);
  player = { isPlayer: true, index: 0, model: pModel, st: null, seed: 1.37, pitch: 0, roll: 0, bounce: 0, prevSpeed: 0, lastInput: null };
  entries = [player];
  AI_DRIVERS.forEach((ai, i) => {
    const model = buildCarModel({ primary: parseHex(ai.primary), accent: parseHex(ai.accent), number: ai.number, flame: false });
    scene.add(model.root);
    entries.push({ isPlayer: false, ai, index: i, model, st: null, seed: 0.7 + i * 2.13, pitch: 0, roll: 0, bounce: 0, prevSpeed: 0, lastInput: null });
  });
}

// (Re)create the race state for every car and park them on the grid.
// forRace = false puts the player's car on the front row for the menu hero shot.
function placeCars(forRace) {
  const livery = LIVERIES[liveryIdx];
  const diff = DIFFICULTIES[diffKey];
  for (const e of entries) {
    let slotIdx;
    if (e.isPlayer) slotIdx = forRace ? 5 : 1;
    else slotIdx = forRace ? e.index : (e.index === 0 ? 0 : e.index + 1);
    const slot = gridSlot(slotIdx);
    const s = -slot.off;
    const p = track.point(s, slot.d, 0);
    const common = { s, d: slot.d, theta: p.theta, x: p.x, y: p.y + 0.045, z: p.z };
    let st;
    if (e.isPlayer) {
      st = Race.createCar({ ...common, isPlayer: true, name: 'YOU', team: livery.name, number: 7, primary: livery.primary, accent: livery.accent });
    } else {
      const ai = e.ai;
      const pace = ai.pace * diff.pace;
      const jitter = 1 + (((e.index * 37) % 11) / 11 - 0.5) * 0.012;
      st = Race.createCar({
        ...common, name: ai.name, team: ai.team, number: ai.number, primary: ai.primary, accent: ai.accent,
        topSpeed: Race.PHYS.topSpeed * pace * jitter,
        accel: Race.PHYS.accel * (0.9 + 0.1 * pace),
        brake: Race.PHYS.brake * Math.max(0.86, pace),
        aLat: Race.PHYS.aLat * Math.pow(pace, 2.6),
        pace, lineBias: ai.lineBias,
        aiSeed: e.index * 7.31 + 1.7 + Math.random() * 9.3,
        mistakeCd: (5 + e.index * 1.9 + Math.random() * 5) * diff.mistakeCd,
      });
      Race.buildSpeedProfile(st, track);
    }
    e.st = st;
    e.prevSpeed = 0; e.pitch = 0; e.roll = 0; e.bounce = 0; e.lastInput = null;
    e.model.root.position.set(st.cx, st.cy, st.cz);
    e.model.root.rotation.set(0, st.yaw, 0, 'YXZ');
    e.model.tilt.position.y = 0;
    for (const w of e.model.wheels) { w.spin.rotation.x = 0; w.pivot.rotation.y = 0; }
    for (const f of e.model.flames) f.visible = false;
  }
  states = entries.map((e) => e.st);
}

// ---------------------------------------------------------------------------
// Race flow
// ---------------------------------------------------------------------------
function startRace() {
  if (state === State.COUNTDOWN) return;
  audio.init();
  audio.setPaused(false);
  paused = false;
  blurActive();
  clearInputs();

  el.menu.classList.add('hidden');
  el.results.classList.add('hidden');
  el.pause.classList.add('hidden');
  el.finishBanner.classList.add('hidden');
  el.countdown.classList.remove('hidden');
  el.speedlines.classList.remove('on');
  el.hud.classList.remove('hidden');
  el.touchUI.classList.toggle('hidden', !isTouch);

  placeCars(true);
  state = State.COUNTDOWN;
  countdownT = 0; countIdx = -1; goHideT = 0; finishT = 0; resultsT = 0; rubberT = 0; raceTime = 0; camShake = 0;
  el.countSub.textContent = 'GET READY';
  setCountText('3', false);
  world.gantry.setLights(0);
  el.toast.classList.remove('show');

  // camera initialisation
  const st = player.st;
  camYaw = st.yaw;
  camHeight = 2.7;
  lookCur.set(st.cx + Math.sin(st.yaw) * 5, st.cy + 1.1, st.cz + Math.cos(st.yaw) * 5);
  updateCountdownHud();
  updateChaseCamera(0, 0);
  syncModels(0.016);
  updateAudio();
  if (audio.ctx) audio.setMusic(true);
}

function leaveToMenu(silent = false) {
  state = State.MENU;
  paused = false;
  audio.setPaused(false);
  clearInputs();
  el.menu.classList.remove('hidden');
  el.hud.classList.add('hidden');
  el.pause.classList.add('hidden');
  el.results.classList.add('hidden');
  el.touchUI.classList.add('hidden');
  el.finishBanner.classList.add('hidden');
  el.countdown.classList.add('hidden');
  el.speedlines.classList.remove('on');
  el.toast.classList.remove('show');
  world.gantry.setLights(0);
  placeCars(false);
  camShake = 0;
  menuCamReady = false;
  audio.silenceDrive();
  if (audio.ctx) { audio.setPaused(false); audio.setMusic(true); }
  if (!silent) refreshMenuPreview();
}

function refreshMenuPreview() {
  // called after livery/difficulty change so the parked cars reflect the setup
  for (const e of entries) {
    if (e.isPlayer) {
      const lv = LIVERIES[liveryIdx];
      e.model.setLivery(parseHex(lv.primary), parseHex(lv.accent));
      if (e.st) { e.st.primary = lv.primary; e.st.accent = lv.accent; e.st.team = lv.name; }
    }
  }
}

function setPaused(p) {
  const racingLike = state === State.RACE || state === State.COUNTDOWN || state === State.FINISH;
  if (p && !racingLike) return;
  if (!p && !paused) return;
  paused = p;
  el.pause.classList.toggle('hidden', !p);
  el.touchUI.classList.toggle('hidden', p || !isTouch || state === State.RESULTS || state === State.MENU);
  if (p) clearInputs(); else blurActive();
  if (audio.ctx) audio.setPaused(p);
  el.toast.classList.remove('show');
}

function blurActive() {
  try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) { /* ignore */ }
}

function toggleMute() {
  muted = !muted;
  prefs.muted = muted;
  savePrefs();
  audio.init();
  audio.setMuted(muted);
  if (audio.ctx && !audio.musicWanted) audio.setMusic(true);
  document.body.classList.toggle('muted', muted);
  for (const b of [el.muteBtn, el.menuMuteBtn]) b.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
  showToast(muted ? 'SOUND OFF' : 'SOUND ON', 1100);
}

function onFirstGesture() {
  audio.init();
  if (audio.ctx) audio.setMusic(true);
}

// ---------------------------------------------------------------------------
// UI bindings
// ---------------------------------------------------------------------------
function bindUI() {
  window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('keydown', onFirstGesture, { capture: true });

  el.startBtn.addEventListener('click', () => { audio.beep('click'); startRace(); });

  el.swatches.addEventListener('click', (e) => {
    const btn = e.target.closest('.swatch');
    if (!btn) return;
    liveryIdx = clamp(Number(btn.dataset.idx) || 0, 0, LIVERIES.length - 1);
    prefs.livery = liveryIdx;
    savePrefs();
    el.swatches.querySelectorAll('.swatch').forEach((b) => b.classList.toggle('active', Number(b.dataset.idx) === liveryIdx));
    el.liveryName.textContent = LIVERIES[liveryIdx].name;
    refreshMenuPreview();
    audio.init(); audio.beep('click');
  });

  el.difficulty.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-diff]');
    if (!btn) return;
    const key = btn.dataset.diff;
    if (!DIFFICULTIES[key]) return;
    diffKey = key;
    prefs.diff = diffKey;
    savePrefs();
    el.difficulty.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
    el.className.textContent = DIFFICULTIES[diffKey].label;
    el.startSub.textContent = `${DIFFICULTIES[diffKey].label} CLASS · ${LAPS} LAPS`;
    audio.init(); audio.beep('click');
  });

  el.menuMuteBtn.addEventListener('click', toggleMute);
  el.muteBtn.addEventListener('click', toggleMute);
  el.pauseBtn.addEventListener('click', () => { if (!paused) setPaused(true); });
  el.resumeBtn.addEventListener('click', () => setPaused(false));
  el.restartBtn.addEventListener('click', () => { audio.beep('click'); startRace(); });
  el.quitBtn.addEventListener('click', () => { audio.beep('click'); leaveToMenu(); });
  el.againBtn.addEventListener('click', () => { audio.beep('click'); startRace(); });
  el.menuBtn.addEventListener('click', () => { audio.beep('click'); leaveToMenu(); });

  // Touch driving controls (multi-touch friendly through pointer capture)
  bindHold(el.btnLeft, 'left'); bindHold(el.btnRight, 'right');
  bindHold(el.btnGas, 'gas'); bindHold(el.btnBrake, 'brake');
  bindHold(el.btnDrift, 'drift'); bindHold(el.btnBoost, 'boost');

  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', clearInputs);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if ((state === State.RACE || state === State.COUNTDOWN || state === State.FINISH) && !paused) setPaused(true);
    }
  });
  // Stop long-press menus / pinch zoom on the game surface
  window.addEventListener('contextmenu', (e) => { if (e.target.closest && e.target.closest('#game, #touchUI')) e.preventDefault(); });
  window.addEventListener('gesturestart', (e) => e.preventDefault());
  window.addEventListener('dblclick', (e) => { if (e.target.closest && e.target.closest('#touchUI')) e.preventDefault(); });
}

function bindHold(btn, key) {
  if (!btn) return;
  const down = (e) => {
    if (paused) return;
    e.preventDefault();
    touch[key] = true;
    btn.classList.add('active');
    try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  };
  const up = () => { touch[key] = false; btn.classList.remove('active'); };
  btn.addEventListener('pointerdown', down);
  btn.addEventListener('pointerup', up);
  btn.addEventListener('pointercancel', up);
  btn.addEventListener('lostpointercapture', up);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
}

function clearInputs() {
  keys.clear();
  for (const k of Object.keys(touch)) touch[k] = false;
  for (const id of ['btnLeft', 'btnRight', 'btnGas', 'btnBrake', 'btnDrift', 'btnBoost']) {
    const b = el[id]; if (b) b.classList.remove('active');
  }
}

function onKeyDown(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const code = e.code;
  if (GAME_KEYS.has(code)) {
    if (state === State.RACE || state === State.COUNTDOWN) {
      keys.add(code);
      e.preventDefault();
    }
    return;
  }
  if (e.repeat) return;
  if (code === 'Escape' || code === 'KeyP') {
    if (paused) setPaused(false);
    else if (state === State.RACE || state === State.COUNTDOWN || state === State.FINISH) setPaused(true);
    e.preventDefault();
  } else if (code === 'KeyR') {
    if (state === State.RACE && !paused) resetPlayer();
  } else if (code === 'KeyM') {
    toggleMute();
  } else if (code === 'Enter' || code === 'NumpadEnter') {
    const onButton = document.activeElement && document.activeElement.tagName === 'BUTTON';
    if (onButton) return; // let the focused button handle it
    if (paused) { setPaused(false); e.preventDefault(); }
    else if (state === State.MENU || state === State.RESULTS) { startRace(); e.preventDefault(); }
  }
}

function onKeyUp(e) {
  if (GAME_KEYS.has(e.code)) keys.delete(e.code);
}

function readDriveInput() {
  const kLeft = keys.has('KeyA') || keys.has('ArrowLeft');
  const kRight = keys.has('KeyD') || keys.has('ArrowRight');
  const kGas = keys.has('KeyW') || keys.has('ArrowUp');
  const kBrake = keys.has('KeyS') || keys.has('ArrowDown');
  driveInput.steer = clamp(((kRight || touch.right) ? 1 : 0) - ((kLeft || touch.left) ? 1 : 0), -1, 1);
  driveInput.throttle = (kGas || touch.gas) ? 1 : 0;
  driveInput.brake = (kBrake || touch.brake) ? 1 : 0;
  driveInput.drift = keys.has('Space') || touch.drift;
  driveInput.boost = keys.has('ShiftLeft') || keys.has('ShiftRight') || touch.boost;
  return driveInput;
}

function resetPlayer() {
  if (state !== State.RACE || paused) return;
  const st = player.st;
  Race.resetOnTrack(st, track);
  camYaw = st.yaw;
  camShake = Math.max(camShake, 0.1);
  showToast('<b>CAR RESET</b> · BACK ON TRACK', 1400);
}

// ---------------------------------------------------------------------------
// Simulation
// ---------------------------------------------------------------------------
function rubberBand(h) {
  rubberT += h;
  if (rubberT < 0.3) return;
  rubberT = 0;
  const ps = player.st.s;
  for (const e of entries) {
    if (e.isPlayer) continue;
    const gap = e.st.s - ps;
    let target = 1;
    if (gap > 24) target = 1 - 0.022 * Math.min(1, (gap - 24) / 45);
    else if (gap < -24) target = 1 + 0.032 * Math.min(1, (-gap - 24) / 45);
    e.st.rubber += (target - e.st.rubber) * 0.35;
  }
}

function stepSim(dt) {
  const steps = Math.max(1, Math.ceil(dt / (1 / 90)));
  const h = dt / steps;
  for (let i = 0; i < steps; i++) {
    raceTime += h;
    let pIn = null;
    if (state === State.RACE && !debugAutopilot) {
      const live = readDriveInput();
      pIn = { steer: live.steer, throttle: live.throttle, brake: live.brake, drift: live.drift, boost: live.boost };
    }
    for (const e of entries) {
      let input;
      if (e.isPlayer && state === State.RACE && !debugAutopilot) input = pIn;
      else if (e.isPlayer && state === State.RACE) input = autoPlayerInput(e.st, h);
      else input = Race.aiInput(e.st, states, track, h, raceTime, { mistakes: false });
      e.lastInput = input;
      Race.stepCar(e.st, input, track, h, raceTime);
    }
    Race.collideCars(states);
    if (state === State.RACE) rubberBand(h);
    processEvents();
    for (const e of entries) if (e.st.events.length) e.st.events.length = 0;
  }
}

// Test-only driver: lets the AI brain steer the player's car (used for automated
// full-race verification and attract-mode style checks).
function autoPlayerInput(st, h) {
  const inp = Race.aiInput(st, states, track, h, raceTime, { mistakes: false });
  const k1 = Math.abs(track.sample(st.s + 15).k), k2 = Math.abs(track.sample(st.s + 48).k);
  inp.boost = st.nitro > 35 && k1 < 0.012 && k2 < 0.012 && !st.offroad;
  return inp;
}

function distToPlayerSq(st) {
  const p = player.st;
  const dx = st.cx - p.cx, dz = st.cz - p.cz;
  return dx * dx + dz * dz;
}

function processEvents() {
  for (const e of entries) {
    const st = e.st;
    const evs = st.events;
    if (!evs.length) continue;
    for (let i = 0; i < evs.length; i++) {
      const ev = evs[i];
      if (ev.type === 'lap') {
        st.lastLapTime = ev.time - st.lapStartTime;
        st.lapStartTime = ev.time;
        st.lapsDone = ev.lap;
        if (!st.bestLapTime || st.lastLapTime < st.bestLapTime) st.bestLapTime = st.lastLapTime;
        if (e.isPlayer && state === State.RACE && ev.lap < LAPS) {
          if (ev.lap === LAPS - 1) showToast(`<b>FINAL LAP</b> · ${fmtTime(st.lastLapTime)}`, 2300);
          else showToast(`<b>LAP ${ev.lap + 1} / ${LAPS}</b> · ${fmtTime(st.lastLapTime)}`, 2300);
        }
      } else if (ev.type === 'finish') {
        if (e.isPlayer) onPlayerFinish(st);
      } else if (ev.type === 'wall') {
        if (e.isPlayer) {
          camShake = Math.min(1.25, camShake + 0.22 + ev.strength * 0.6);
          audio.collision(0.35 + ev.strength * 0.65);
          flashScreen();
        } else if (distToPlayerSq(st) < 1400) {
          audio.collision(0.12 + ev.strength * 0.25);
        }
      } else if (ev.type === 'bump') {
        const near = e.isPlayer || ev.other === player.st;
        if (near) {
          camShake = Math.min(1.25, camShake + 0.18 + ev.strength * 0.5);
          audio.collision(0.28 + ev.strength * 0.55);
          flashScreen();
        }
      }
    }
    evs.length = 0;
  }
}

function onPlayerFinish(st) {
  if (state !== State.RACE) return;
  state = State.FINISH;
  finishT = 0;
  Race.rankCars(states);
  const pos = st.position;
  const diff = DIFFICULTIES[diffKey];
  el.finishSmall.textContent = pos === 1 ? `VICTORY · ${diff.label} CLASS` : `RACE COMPLETE · ${diff.label} CLASS`;
  el.finishBig.textContent = 'FINISH';
  el.finishPos.textContent = `P${pos}`;
  el.finishBanner.classList.remove('hidden');
  el.toast.classList.remove('show');
  el.countdown.classList.add('hidden');
  el.speedlines.classList.remove('on');
  audio.beep('finish');
  camShake = Math.max(camShake, 0.12);
}

function computeStandings() {
  const rows = states.map((st) => ({
    st,
    time: st.finished ? st.finishTime : Race.projectFinishTime(st, raceTime, track),
  }));
  rows.sort((a, b) => a.time - b.time);
  return rows;
}

function showResults() {
  if (state !== State.FINISH) return;
  state = State.RESULTS;
  resultsT = 0;
  el.finishBanner.classList.add('hidden');
  el.touchUI.classList.add('hidden');
  el.countdown.classList.add('hidden');
  el.speedlines.classList.remove('on');
  clearInputs();

  const pst = player.st;
  const rows = computeStandings();
  const pos = rows.findIndex((r) => r.st === pst) + 1;
  const winnerTime = rows[0].time;
  const diff = DIFFICULTIES[diffKey];

  el.resEyebrow.textContent = `RACE COMPLETE · ${diff.label} CLASS`;
  if (pos === 1) { el.resTitle.textContent = 'VICTORY'; el.resSub.textContent = 'A sunset drive to remember.'; }
  else if (pos === 2) { el.resTitle.textContent = 'PODIUM'; el.resSub.textContent = 'So close to the top step of the podium.'; }
  else if (pos === 3) { el.resTitle.textContent = 'PODIUM'; el.resSub.textContent = 'A hard-earned trophy on the coast.'; }
  else if (pos === 4) { el.resTitle.textContent = 'RACE COMPLETE'; el.resSub.textContent = 'Just off the podium — the coast will be here tomorrow.'; }
  else { el.resTitle.textContent = 'RACE COMPLETE'; el.resSub.textContent = 'A character-building drive in the sun.'; }
  el.resPos.textContent = `P${pos}`;
  el.resTotal.textContent = fmtTime(pst.finishTime || raceTime);
  el.resBest.textContent = pst.bestLapTime > 0 ? fmtTime(pst.bestLapTime) : '--:--.---';
  el.resTop.innerHTML = `${Math.round(pst.topSpeedSeen * 3.6)} <i>KM/H</i>`;

  el.standings.innerHTML = rows.map((r, i) => {
    const s = r.st;
    const me = s === pst;
    const gap = i === 0 ? '<small>WINNER</small>' : `<small>+${(r.time - winnerTime).toFixed(3)}</small>`;
    return `<div class="standing-row${me ? ' me' : ''}" style="animation-delay:${60 + i * 55}ms">`
      + `<span class="pos">${i + 1}</span>`
      + `<span class="chip" style="background:${s.primary}"></span>`
      + `<span class="name"><b>${me ? 'YOU' : s.name}</b><span>${s.team} · #${s.number}</span></span>`
      + `<span class="time">${fmtTime(r.time)}${gap}</span>`
      + '</div>';
  }).join('');

  // spot on the results list
  el.results.classList.remove('hidden');
  audio.beep('lap');
  lookCur.set(pst.cx, pst.cy + 0.8, pst.cz);
  resultsOrbitAngle = Math.atan2(camera.position.x - pst.cx, camera.position.z - pst.cz);
}
let resultsOrbitAngle = 0.6;

// ---------------------------------------------------------------------------
// Input-driven HUD refresh helpers
// ---------------------------------------------------------------------------
function updateCountdownHud() {
  const st = player.st;
  el.posNum.textContent = String(st.position || 6);
  el.lapNum.textContent = '1';
  el.curTime.textContent = '0:00.000';
  el.bestTime.textContent = '--:--.---';
  el.totTime.textContent = '0:00.000';
  el.speedNum.textContent = '0';
  el.gearNum.textContent = '1';
  el.speedArc.style.strokeDashoffset = String(dialLen);
  el.nitroFill.style.width = '100%';
  drawMinimap();
}

// ---------------------------------------------------------------------------
// Camera
// ---------------------------------------------------------------------------
function updateMenuCamera(dt) {
  const st = player.st;
  const t = clock;
  const cp = track.point(st.s + 11.8 + Math.sin(t * 0.13) * 1.5, st.d + 6.4 + Math.sin(t * 0.09 + 1) * 0.8, 1.52 + Math.sin(t * 0.11) * 0.2);
  const lk = track.point(st.s - 1.6, st.d - 2.05, 1.02);
  _v1.set(cp.x, cp.y, cp.z);
  _v2.set(lk.x, lk.y, lk.z);
  if (!menuCamReady) {
    camera.position.copy(_v1); lookCur.copy(_v2); menuCamReady = true;
  } else {
    const k = 1 - Math.exp(-dt * 3.5);
    camera.position.lerp(_v1, k); lookCur.lerp(_v2, k);
  }
  camera.lookAt(lookCur);
  camera.fov += (41 - camera.fov) * (1 - Math.exp(-dt * 3.5));
  camera.updateProjectionMatrix();
}

function updateChaseCamera(dt, blend) {
  const st = player.st;
  const px = st.cx, py = st.cy, pz = st.cz;
  const speedN = Math.min(1.5, Math.abs(st.speed) / Race.PHYS.topSpeed);
  const targetYaw = st.yaw + wrapAngle(st.velYaw - st.yaw) * 0.32;
  camYaw += wrapAngle(targetYaw - camYaw) * (1 - Math.exp(-dt * 4.8));
  const fin = state === State.FINISH ? 1 : 0;
  const dist = 6.5 + Math.min(1.2, speedN) * 1.8 + (st.boosting ? 0.85 : 0) + fin * 1.1;
  const hT = 2.55 + Math.min(1.2, speedN) * 0.55 + fin * 0.45;
  camHeight += (hT - camHeight) * (1 - Math.exp(-dt * 4));

  const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
  const cx = px - fx * dist, cz = pz - fz * dist;
  let cy = py + camHeight;

  // Look slightly ahead of the car, following its body yaw more closely than the camera yaw.
  const lookYaw = camYaw + wrapAngle(st.yaw - camYaw) * 0.62;
  const ahead = 4.4 + Math.min(1.2, speedN) * 2.4;
  const lx = px + Math.sin(lookYaw) * ahead;
  const lz = pz + Math.cos(lookYaw) * ahead;
  const ly = py + 1.12;
  const lk = dt > 0 ? 1 - Math.exp(-dt * 16) : 1;
  lookCur.x += (lx - lookCur.x) * lk; lookCur.y += (ly - lookCur.y) * lk; lookCur.z += (lz - lookCur.z) * lk;

  // shake (impacts + rumble strips / boost / speed)
  camShake *= Math.exp(-dt * 5.5); if (camShake < 0.001) camShake = 0;
  const rumble = (st.offroad && Math.abs(st.speed) > 4 ? 0.045 : 0) + (st.boosting ? 0.02 : 0) + Math.min(1, speedN) * 0.005;
  const amp = camShake + rumble;
  const shx = (Math.random() - 0.5) * 2 * amp, shy = (Math.random() - 0.5) * 2 * amp;

  let fovT = 57 + Math.min(1, speedN) * 11 + (st.boosting ? 6 : 0);

  if (blend < 1) {
    // countdown intro: front three-quarter view that sweeps behind the car
    const ip = track.point(st.s + 12.5, st.d + 5.2, 2.15);
    const b = blend;
    const cxp = lerp(ip.x, cx + shx, b), cyp = lerp(ip.y, Math.max(cy, py + 1.25) + shy, b), czp = lerp(ip.z, cz, b);
    camera.position.set(cxp, cyp, czp);
    camera.lookAt(lerp(px, lookCur.x, b), lerp(py + 0.72, lookCur.y + shy * 0.4, b), lerp(pz, lookCur.z, b));
    fovT = lerp(42, fovT, b);
  } else {
    camera.position.set(cx + shx, Math.max(cy, py + 1.25) + shy, cz);
    camera.lookAt(lookCur.x, lookCur.y + shy * 0.4, lookCur.z);
    camera.rotateZ(-st.steer * 0.014 * Math.min(1, speedN));
  }
  camera.fov += (fovT - camera.fov) * (1 - Math.exp(-dt * 5));
  camera.updateProjectionMatrix();
}

function updateResultsCamera(dt) {
  const st = player.st;
  resultsOrbitAngle += dt * 0.3;
  const r = 8.2;
  _v1.set(st.cx + Math.sin(resultsOrbitAngle) * r, st.cy + 2.6 + Math.sin(resultsT * 0.45) * 0.25, st.cz + Math.cos(resultsOrbitAngle) * r);
  _v2.set(st.cx, st.cy + 0.8, st.cz);
  const k = 1 - Math.exp(-dt * 2.6);
  camera.position.lerp(_v1, k);
  lookCur.lerp(_v2, 1 - Math.exp(-dt * 5));
  camera.lookAt(lookCur);
  camera.fov += (48 - camera.fov) * (1 - Math.exp(-dt * 3));
  camera.updateProjectionMatrix();
}

// ---------------------------------------------------------------------------
// Models
// ---------------------------------------------------------------------------
function syncModels(dt) {
  for (const e of entries) {
    const st = e.st, m = e.model;
    if (!st) continue;
    const speedN = Math.min(1.5, Math.abs(st.speed) / Race.PHYS.topSpeed);
    const accelV = dt > 0 ? (st.speed - e.prevSpeed) / dt : 0;
    e.prevSpeed = st.speed;
    const pitchT = clamp(-accelV * 0.0026, -0.05, 0.06);
    e.pitch += (pitchT - e.pitch) * (1 - Math.exp(-dt * 5.5));
    const slip = wrapAngle(st.yaw - st.velYaw);
    const rollT = clamp(st.steer * (0.03 + 0.065 * Math.min(1, speedN)) + (st.drifting ? slip * 0.22 : 0), -0.14, 0.14);
    e.roll += (rollT - e.roll) * (1 - Math.exp(-dt * 8));
    e.bounce = Math.sin(clock * 19 + e.seed * 7) * 0.004 * speedN
      + (st.offroad && Math.abs(st.speed) > 4 ? Math.sin(clock * 43 + e.seed) * 0.016 : 0);

    m.root.position.set(st.cx, st.cy, st.cz);
    m.root.rotation.set(e.pitch, st.yaw, e.roll, 'YXZ');
    m.tilt.position.y = e.bounce;

    const rearSpin = st.drifting && st.boostTime <= 0 ? 1.45 : 1;
    const spin = (st.speed / 0.385) * dt;
    for (const w of m.wheels) {
      w.spin.rotation.x += spin * (w.isFront ? 1 : rearSpin * (st.boosting ? 1.25 : 1));
      if (w.isFront) w.pivot.rotation.y = st.steer * 0.46 - slip * 0.45;
    }
    for (const f of m.flames) {
      f.visible = st.boosting;
      if (st.boosting) {
        f.scale.set(0.9 + Math.random() * 0.3, 0.9 + Math.random() * 0.3, 0.7 + Math.random() * 0.65);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// HUD: dial, minimap, timers
// ---------------------------------------------------------------------------
function setupDial() {
  const NS = 'http://www.w3.org/2000/svg';
  const cx = 110, cy = 116.44, a0 = 150.35, a1 = 390.35, N = 16;
  const frag = document.createDocumentFragment();
  for (let i = 0; i <= N; i++) {
    const am = ((a0 + (a1 - a0) * (i / N)) * Math.PI) / 180;
    const major = i % 4 === 0;
    const r1 = major ? 66 : 72, r2 = 79.5;
    const ln = document.createElementNS(NS, 'line');
    ln.setAttribute('x1', (cx + Math.cos(am) * r1).toFixed(2)); ln.setAttribute('y1', (cy + Math.sin(am) * r1).toFixed(2));
    ln.setAttribute('x2', (cx + Math.cos(am) * r2).toFixed(2)); ln.setAttribute('y2', (cy + Math.sin(am) * r2).toFixed(2));
    ln.setAttribute('class', major ? 'tick-major' : 'tick-minor');
    frag.appendChild(ln);
  }
  el.dialTicks.appendChild(frag);
  try { dialLen = el.speedArc.getTotalLength(); } catch (e) { dialLen = 351; }
  if (!(dialLen > 10)) dialLen = 351;
  el.speedArc.style.strokeDasharray = `${dialLen} ${dialLen}`;
  el.speedArc.style.strokeDashoffset = String(dialLen);
}

function buildMinimapBg() {
  const S = 320;
  miniBg = document.createElement('canvas'); miniBg.width = S; miniBg.height = S;
  const g = miniBg.getContext('2d');
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of track.pos) {
    if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z; if (p.z > maxZ) maxZ = p.z;
  }
  const pad = 42;
  const sc = Math.min((S - pad * 2) / (maxX - minX), (S - pad * 2) / (maxZ - minZ));
  const ox = S / 2 - ((minX + maxX) / 2) * sc;
  const oz = S / 2 - ((minZ + maxZ) / 2) * sc;
  miniProject = (x, z) => [ox + x * sc, oz + z * sc];
  const path = () => {
    g.beginPath();
    for (let i = 0; i <= track.n; i += 3) {
      const p = track.pos[i % track.n];
      const [x, y] = miniProject(p.x, p.z);
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath();
  };
  g.lineJoin = 'round'; g.lineCap = 'round';
  path(); g.strokeStyle = 'rgba(255, 243, 223, 0.16)'; g.lineWidth = 24; g.stroke();
  path(); g.strokeStyle = 'rgba(10, 20, 42, 0.94)'; g.lineWidth = 14; g.stroke();
  path(); g.strokeStyle = 'rgba(255, 243, 223, 0.52)'; g.lineWidth = 2.6; g.stroke();
  // start / finish tick
  const a = track.point(0, -8.5, 0), b = track.point(0, 8.5, 0);
  const [ax, ay] = miniProject(a.x, a.z), [bx, by] = miniProject(b.x, b.z);
  g.strokeStyle = '#fff3df'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke();
  miniCtx = el.minimap.getContext('2d');
}

function drawMinimap() {
  if (!miniBg || !miniCtx || !miniProject) return;
  const g = miniCtx, S = 320;
  g.clearRect(0, 0, S, S);
  g.drawImage(miniBg, 0, 0);
  for (const e of entries) {
    const st = e.st;
    if (!st || e.isPlayer) continue;
    const [x, y] = miniProject(st.cx, st.cz);
    g.beginPath(); g.arc(x, y, 6.4, 0, Math.PI * 2);
    g.fillStyle = st.primary; g.fill();
    g.lineWidth = 2.2; g.strokeStyle = 'rgba(7, 13, 29, 0.9)'; g.stroke();
  }
  const st = player.st;
  if (st) {
    const [x, y] = miniProject(st.cx, st.cz);
    g.beginPath(); g.arc(x, y, 13, 0, Math.PI * 2); g.fillStyle = 'rgba(255, 255, 255, 0.16)'; g.fill();
    g.beginPath(); g.arc(x, y, 8.4, 0, Math.PI * 2);
    g.fillStyle = st.primary; g.fill();
    g.lineWidth = 3; g.strokeStyle = '#fff8ea'; g.stroke();
    const hx = Math.sin(st.yaw), hz = Math.cos(st.yaw);
    g.beginPath(); g.moveTo(x + hx * 6, y + hz * 6); g.lineTo(x + hx * 19, y + hz * 19);
    g.strokeStyle = '#fff8ea'; g.lineWidth = 3.6; g.lineCap = 'round'; g.stroke();
  }
}

function updateHUD() {
  const st = player.st;
  if (!st) return;
  el.posNum.textContent = String(st.position || 1);
  const lapNow = Math.min(LAPS, Math.floor(Math.max(0, st.s) / track.length) + 1);
  el.lapNum.textContent = String(st.finished ? LAPS : lapNow);
  const cur = st.finished ? st.lastLapTime : Math.max(0, raceTime - st.lapStartTime);
  el.curTime.textContent = fmtTime(cur);
  el.bestTime.textContent = st.bestLapTime > 0 ? fmtTime(st.bestLapTime) : '--:--.---';
  el.totTime.textContent = fmtTime(st.finished ? st.finishTime : raceTime);
  const kmh = Math.round(Math.abs(st.speed) * 3.6);
  el.speedNum.textContent = String(kmh);
  el.gearNum.textContent = st.speed < -0.5 ? 'R' : String(gearFor(st.speed));
  el.speedArc.style.strokeDashoffset = String(dialLen * (1 - clamp(kmh / MAX_KMH, 0, 1)));
  el.nitroFill.style.width = `${clamp(st.nitro, 0, 100).toFixed(1)}%`;
  el.speedlines.classList.toggle('on', st.boosting || kmh > 238);
  drawMinimap();
}

// ---------------------------------------------------------------------------
// Audio
// ---------------------------------------------------------------------------
function updateAudio() {
  if (!audio.ctx) return;
  if (paused) return;
  if (state === State.MENU || state === State.RESULTS) {
    audio.silenceDrive();
    audio.scheduleMusic();
    return;
  }
  if (state === State.COUNTDOWN) {
    const inp = readDriveInput();
    audio.updateEngine({ speed: inp.throttle * 30, throttle: inp.throttle, boost: false, drifting: false, offroad: false, active: true });
  } else {
    const st = player.st;
    const li = player.lastInput;
    audio.updateEngine({
      speed: Math.abs(st.speed), throttle: li ? li.throttle : 0, boost: st.boosting,
      drifting: st.drifting, offroad: st.offroad && Math.abs(st.speed) > 4, active: true,
    });
  }
  audio.scheduleMusic();
}

// ---------------------------------------------------------------------------
// Frame loop
// ---------------------------------------------------------------------------
function resize() {
  if (!renderer) return;
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(Math.max(0.55, dpr * qualityScale));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function update(dt) {
  clock += dt;
  if (state === State.MENU) {
    updateMenuCamera(dt);
    syncModels(dt);
    world.update(clock, camera, focus.set(player.st.cx, player.st.cy + 0.6, player.st.cz));
    updateAudio();
    return;
  }

  if (state === State.COUNTDOWN) {
    countdownT += dt;
    const idx = Math.floor(countdownT / COUNT_STEP);
    if (idx !== countIdx) {
      countIdx = idx;
      if (idx < 3) {
        setCountText(String(3 - idx), false);
        world.gantry.setLights([1, 3, 5][idx]);
        audio.beep('count');
      } else {
        setCountText('GO!', true);
        world.gantry.setLights(0);
        audio.beep('go');
        state = State.RACE;
        raceTime = 0; goHideT = 0.95; rubberT = 0;
        Race.rankCars(states);
      }
    }
    const blend = smoothstep(0.25, 1.65, countdownT);
    // during the countdown the player can rev / wiggle the steering wheel but not move
    const inp = readDriveInput();
    player.st.steer += clamp(inp.steer - player.st.steer, -6.4 * dt, 6.4 * dt);
    player.st.throttle = inp.throttle;
    syncModels(dt);
    updateChaseCamera(dt, blend);
    world.update(clock, camera, focus.set(player.st.cx, player.st.cy + 0.6, player.st.cz));
    updateCountdownHud();
    updateAudio();
    return;
  }

  // RACE / FINISH / RESULTS — live simulation
  stepSim(dt);
  Race.rankCars(states);

  if (state === State.FINISH) {
    finishT += dt;
    if (finishT >= 2.7) showResults();
  } else if (state === State.RESULTS) {
    resultsT += dt;
  }
  if (state === State.RACE) {
    goHideT -= dt;
    if (goHideT <= 0) el.countdown.classList.add('hidden');
  }

  syncModels(dt);
  if (state === State.RESULTS) updateResultsCamera(dt);
  else updateChaseCamera(dt, 1);

  const pst = player.st;
  world.update(clock, camera, focus.set(pst.cx, pst.cy + 0.6, pst.cz));
  if (state !== State.RESULTS) updateHUD();
  updateAudio();
}

let lastTs = 0;
function frame(ts) {
  requestAnimationFrame(frame);
  if (!lastTs) { lastTs = ts; return; }
  const rawDt = Math.max(0, (ts - lastTs) / 1000);
  lastTs = ts;
  // test/diagnostic hook: freeze the real-time loop so the simulation can be
  // driven deterministically through __costa.debug.step() on slow renderers.
  if (debugFrozen) return;
  const dt = Math.min(rawDt, 0.1);

  if (!paused) update(dt);
  renderer.render(scene, camera);

  // adaptive resolution: keep the frame rate playable on weak / software GPUs
  // (skip only the huge gaps produced while the tab was in the background)
  if (rawDt > 0 && rawDt < 2) {
    frameAcc += rawDt; frameFrames++;
    if (frameAcc >= 1.6) {
      const fps = frameFrames / frameAcc;
      if (fps < 32 && qualityScale > 0.6 && (state === State.MENU || state === State.RACE || state === State.COUNTDOWN)) {
        qualityScale = Math.max(0.6, qualityScale * 0.85);
        resize();
      }
      frameAcc = 0; frameFrames = 0;
    }
  }
}

// ---------------------------------------------------------------------------
// Debug / test hooks (also handy for checking the simulation headlessly)
// ---------------------------------------------------------------------------
window.__costa = {
  get state() { return state; },
  get paused() { return paused; },
  get raceTime() { return raceTime; },
  get player() { return player; },
  get entries() { return entries; },
  get states() { return states; },
  get track() { return track; },
  get scene() { return scene; },
  get world() { return world; },
  get renderer() { return renderer; },
  get camera() { return camera; },
  startRace, leaveToMenu, setPaused,
  debug: {
    setAutopilot(on) { debugAutopilot = !!on; return debugAutopilot; },
    // Deterministic fast-forward for automated verification (and for anyone
    // poking at the simulation from the console). Advances the game clock in
    // fixed steps without waiting for real-time animation frames, then renders
    // one fresh frame. Capped at 300 simulated seconds per call.
    step(seconds, step = 1 / 60, render = true) {
      const total = clamp(Number(seconds) || 0, 0, 300);
      const h = clamp(Number(step) || 1 / 60, 1 / 240, 0.1);
      let t = 0;
      while (t < total - 1e-9) {
        const dt = Math.min(h, total - t);
        update(dt);
        t += dt;
      }
      if (render !== false) renderer.render(scene, camera);
      return {
        state, paused, raceTime, simClock: clock,
        player: player && { s: player.st.s, lap: player.st.lapsDone, finished: player.st.finished, position: player.st.position },
      };
    },
    // Stop / resume the real-time loop (update + render). While frozen the
    // simulation only advances when step() is called; renderNow() draws a frame.
    freeze(on = true) { debugFrozen = !!on; return debugFrozen; },
    renderNow() { renderer.render(scene, camera); return true; },
    renderInfo() {
      const size = renderer.getSize(new THREE.Vector2());
      return { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, qualityScale, dpr: renderer.getPixelRatio(), size: size.toArray(), shadows: renderer.shadowMap.enabled, autoReset: renderer.info.autoReset };
    },
    setQuality(q) { qualityScale = clamp(Number(q) || 1, 0.3, 1); resize(); return qualityScale; },
    setShadows(on) {
      renderer.shadowMap.enabled = !!on;
      world.sun.castShadow = !!on;
      scene.traverse((o) => {
        if (!o.material) return;
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.needsUpdate = true;
      });
      return !!on;
    },
    skipToFinish(leadMeters = 12) {
      if (state !== State.RACE) return false;
      const st = player.st;
      st.s = LAPS * track.length - leadMeters;
      st.d = 0; st.yaw = track.sample(st.s).theta; st.velYaw = st.yaw; st.speed = 55;
      return true;
    },
  },
};

boot();
