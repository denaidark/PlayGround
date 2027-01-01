/* IMPACT LAB — UI, input, audio, camera and main loop */
(() => {
  'use strict';
  const CL = window.CL;
  const W = CL.world;
  const { clamp, fmt } = CL;

  const $ = (id) => document.getElementById(id);
  const canvas = $('stage');
  const ctx = canvas.getContext('2d', { alpha: false });
  CL.canvas = canvas; CL.ctx = ctx;

  const view = (CL.view = { w: 0, h: 0, dpr: 1 });
  const camera = (CL.camera = { x: 0, y: 0, zoom: 24, shake: 0, shakeX: 0, shakeY: 0 });
  const state = (CL.state = {
    key: 'frontal', manualMode: false, slowmo: false, cameraMode: 'auto',
    impactSlow: 0, realTime: 0, report: { shown: false, dismissed: false },
  });

  let player = null;
  let lastTs = 0, accumulator = 0, hudTimer = 0, toastTimer = null, launchBannerSeen = false;

  const el = {
    tabs: [...document.querySelectorAll('.tab')],
    livePanel: $('livePanel'), statusPanel: $('statusPanel'), reportPanel: $('reportPanel'),
    testTag: $('testTag'), modePill: $('modePill'), title: $('scenarioTitle'), desc: $('scenarioDesc'),
    speedVal: $('speedVal'), targetVal: $('targetVal'), speedBar: $('speedBar'),
    gVal: $('gVal'), dvVal: $('dvVal'), crushVal: $('crushVal'),
    integrityVal: $('integrityVal'), integrityFill: $('integrityFill'), integrityBox: document.querySelector('.integrity'),
    lpFoot: document.querySelector('.lp-foot'),
    liveScore: $('liveScore'), statusCarName: $('statusCarName'), statusBars: $('statusBars'),
    occLevel: $('occLevel'), occFill: $('occFill'), statusPanelOcc: document.querySelector('#statusPanel .occ-head'),
    comboBadge: $('comboBadge'), comboVal: $('comboVal'), comboFill: $('comboFill'),
    toast: $('toast'), slowFlag: $('slowFlag'),
    autoBanner: $('autoBanner'), autoBannerText: $('autoBannerText'),
    reportTestLabel: $('reportTestLabel'), reportGrade: $('reportGrade'), reportStars: $('reportStars'),
    reportScore: $('reportScore'), reportTags: $('reportTags'), reportSpeed: $('reportSpeed'),
    reportG: $('reportG'), reportDv: $('reportDv'), reportCrush: $('reportCrush'), reportDamage: $('reportDamage'),
    reportHits: $('reportHits'), reportRisk: $('reportRisk'), reportRiskFill: $('reportRiskFill'),
    reportRiskBox: document.querySelector('.rp-risk .occ-head'),
    btnSlow: $('btnSlow'), btnCamera: $('btnCamera'), btnSound: $('btnSound'), btnReset: $('btnReset'),
    btnReplay: $('btnReplay'), btnWheel: $('btnWheel'), btnNext: $('btnNext'), reportClose: $('reportClose'),
    touchButtons: [...document.querySelectorAll('.touch-btn')],
  };

  // speed bar segments
  const SEGS = 24;
  const segEls = [];
  for (let i = 0; i < SEGS; i++) { const s = document.createElement('i'); el.speedBar.appendChild(s); segEls.push(s); }
  // status rows
  const statusRows = {};
  document.querySelectorAll('.status-row').forEach((row) => {
    statusRows[row.dataset.part] = { row, bar: row.querySelector('.status-track i'), label: row.querySelector('b') };
  });

  /* ------------------------------------------------------------------ */
  /* AUDIO (procedural, no assets)                                       */
  /* ------------------------------------------------------------------ */
  const Sound = {
    enabled: true, ctx: null, master: null, engGain: null, engFilter: null, osc1: null, osc2: null,
    noiseBuf: null, ready: false,
    unlock() {
      if (!this.enabled) return;
      try {
        if (!this.ctx) this.init();
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      } catch (e) { /* audio is optional */ }
    },
    init() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ac = (this.ctx = new AC());
      this.master = ac.createGain(); this.master.gain.value = this.enabled ? 0.6 : 0; this.master.connect(ac.destination);
      // white noise buffer
      const len = ac.sampleRate * 2;
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      // engine
      this.engGain = ac.createGain(); this.engGain.gain.value = 0;
      this.engFilter = ac.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.frequency.value = 380; this.engFilter.Q.value = 1.2;
      this.osc1 = ac.createOscillator(); this.osc1.type = 'sawtooth'; this.osc1.frequency.value = 55;
      this.osc2 = ac.createOscillator(); this.osc2.type = 'square'; this.osc2.frequency.value = 27.5;
      const g2 = ac.createGain(); g2.gain.value = 0.35;
      this.osc1.connect(this.engFilter); this.osc2.connect(g2); g2.connect(this.engFilter);
      this.engFilter.connect(this.engGain); this.engGain.connect(this.master);
      this.osc1.start(); this.osc2.start();
      this.ready = true;
    },
    noise(dur, type, freq, q, gain, delay = 0) {
      const ac = this.ctx; if (!ac || !this.enabled || !this.noiseBuf) return;
      const t = ac.currentTime + delay;
      const src = ac.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
      const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(this.master);
      src.start(t, Math.random() * 1.2); src.stop(t + dur + 0.03);
    },
    tone(f0, f1, dur, gain, type = 'sine', delay = 0) {
      const ac = this.ctx; if (!ac || !this.enabled) return;
      const t = ac.currentTime + delay;
      const o = ac.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.03);
    },
    crash(closing, isStatic) {
      if (!this.ready) return;
      const p = clamp(closing / 18, 0.25, 1.25);
      this.noise(0.36 + p * 0.25, 'lowpass', 700 + p * 900, 0.8, 0.42 * p);
      this.noise(0.16, 'bandpass', 2100, 1.3, isStatic ? 0.3 * p : 0.18 * p);
      this.tone(92, 34, 0.34, 0.5 * p, 'sine');
      this.tone(160, 58, 0.14, 0.22 * p, 'triangle');
    },
    glass(closing) {
      if (!this.ready) return;
      const p = clamp(closing / 16, 0.35, 1.1);
      this.noise(0.4, 'highpass', 3600, 0.9, 0.16 * p);
      for (let i = 0; i < 5; i++) this.tone(2600 + Math.random() * 3600, 1700 + Math.random() * 1300, 0.06 + Math.random() * 0.08, 0.035 * p, 'triangle', 0.03 + Math.random() * 0.22);
    },
    airbag() {
      if (!this.ready) return;
      this.noise(0.26, 'lowpass', 800, 0.7, 0.24);
      this.tone(120, 50, 0.22, 0.28, 'sine');
    },
    prop(impact, kind) {
      if (!this.ready) return;
      const p = clamp(impact / 10, 0.15, 0.9);
      if (kind === 'cone') this.tone(420, 150, 0.12, 0.12 * p, 'triangle');
      else this.noise(0.2, 'bandpass', kind === 'barrel' ? 520 : 300, 1.6, 0.22 * p);
    },
    update(vf, throttle, engineDamage, active) {
      if (!this.ready || !this.ctx) return;
      if (!Number.isFinite(vf) || !Number.isFinite(throttle) || !Number.isFinite(engineDamage)) return;
      const t = this.ctx.currentTime;
      const sp = Math.min(Math.abs(vf), 45);
      const alive = active ? 1 : 0.3;
      const gain = this.enabled ? alive * (0.012 + throttle * 0.034 + Math.min(sp, 28) / 28 * 0.022) * (engineDamage > 70 ? 0.75 : 1) : 0;
      this.engGain.gain.setTargetAtTime(gain, t, 0.08);
      const freq = 46 + Math.min(sp, 32) * 4.6 + throttle * 12;
      this.osc1.frequency.setTargetAtTime(freq, t, 0.07);
      this.osc2.frequency.setTargetAtTime(freq * 0.5, t, 0.07);
      this.engFilter.frequency.setTargetAtTime(320 + sp * 36 + throttle * 180, t, 0.09);
    },
    setEnabled(on) {
      this.enabled = on;
      if (on) this.unlock();
      if (this.master && this.ctx) this.master.gain.setTargetAtTime(on ? 0.6 : 0, this.ctx.currentTime, 0.03);
    },
  };

  /* ------------------------------------------------------------------ */
  /* HOOKS FROM PHYSICS                                                  */
  /* ------------------------------------------------------------------ */
  Object.assign(CL.hooks, {
    autoEnded() {
      updateModePill(); updateAutoBanner();
    },
    playerHit() {
      if (state.report.dismissed) { state.report.dismissed = false; state.report.shown = false; }
      reportDirty = true;
    },
    score() { reportDirty = true; },
    slowmo({ amount }) { state.impactSlow = Math.max(state.impactSlow, amount); },
    shake({ amount }) { camera.shake = Math.max(camera.shake, amount); },
    crashSound({ closing, static: isStatic }) { Sound.crash(closing, isStatic); },
    glassSound({ closing }) { Sound.glass(closing); },
    airbag({ car }) { Sound.airbag(); if (car && car.isPlayer) toast('<b>AIRBAG</b> DEPLOYED', 1300); },
    wheelOff() { toast('<b>WHEEL</b> DETACHED — RUNNING ON THREE', 1600); },
    propSound({ impact, kind }) { Sound.prop(impact, kind); },
    propScore({ points, x, y }) {
      CL.addFloater(x, y - 0.4, `+${points}`, { color: '#ffd24a', size: 12, life: 0.85, maxLife: 0.85 });
    },
  });

  /* ------------------------------------------------------------------ */
  /* HELPERS                                                             */
  /* ------------------------------------------------------------------ */
  let reportDirty = true;
  function toast(html, ms = 1700) {
    el.toast.innerHTML = html; el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), ms);
  }
  function ensureAudio() { Sound.unlock(); }

  function riskInfo(peakG, cabin, damage, collisions) {
    if (!collisions) return { label: 'STANDBY', lvl: 'low', pct: 8, rank: 0 };
    const s = clamp(peakG / 48, 0, 1.5) * 0.5
      + clamp(cabin / 70, 0, 1) * 0.45
      + clamp(damage / 100, 0, 1) * 0.38;
    if (s < 0.2) return { label: 'LOW', lvl: 'low', pct: clamp(16 + s * 70, 14, 30), rank: 1 };
    if (s < 0.42) return { label: 'MODERATE', lvl: 'mid', pct: 36 + (s - 0.2) / 0.22 * 22, rank: 2 };
    if (s < 0.72) return { label: 'HIGH', lvl: 'high', pct: 59 + (s - 0.42) / 0.3 * 24, rank: 3 };
    return { label: 'CRITICAL', lvl: 'crit', pct: clamp(84 + (s - 0.72) * 35, 84, 98), rank: 4 };
  }
  function riskFor(player) {
    return riskInfo(player.stats.peakG, player.profile.cabin, player.damagePct, player.stats.collisions);
  }
  function nextKey() {
    const order = CL.SCENARIO_ORDER;
    const i = order.indexOf(state.key);
    return order[(i + 1) % order.length];
  }

  /* ------------------------------------------------------------------ */
  /* INPUT                                                               */
  /* ------------------------------------------------------------------ */
  const keys = new Set();
  const touchInput = { left: false, right: false, up: false, down: false, handbrake: false };
  const DRIVE_CODES = new Set(['KeyA', 'KeyD', 'KeyW', 'KeyS', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space']);
  const KEY_TO_ACTION = {
    KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
    KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', Space: 'handbrake',
  };
  CL.readInput = () => ({
    left: keys.has('KeyA') || keys.has('ArrowLeft') || touchInput.left,
    right: keys.has('KeyD') || keys.has('ArrowRight') || touchInput.right,
    up: keys.has('KeyW') || keys.has('ArrowUp') || touchInput.up,
    down: keys.has('KeyS') || keys.has('ArrowDown') || touchInput.down,
    handbrake: keys.has('Space') || touchInput.handbrake,
  });

  function driveIntent() {
    ensureAudio();
    if (state.report.shown && !state.report.dismissed) closeReport();
    if (player && player.auto.enabled) takeWheel(true);
  }

  function takeWheel(quiet = false) {
    if (!player) return;
    if (player.auto.enabled) {
      player.auto.enabled = false;
      state.manualMode = true;
      updateModePill(); updateAutoBanner();
      if (!quiet) toast('MANUAL CONTROL ENGAGED', 1200);
    }
  }

  function resetCurrent() {
    ensureAudio();
    loadScenario(state.key, { manual: state.manualMode });
  }

  function toggleSlow() {
    state.slowmo = !state.slowmo;
    el.btnSlow.setAttribute('aria-pressed', String(state.slowmo));
    updateSlowFlag();
  }
  function toggleCamera() {
    state.cameraMode = state.cameraMode === 'chase' ? 'auto' : 'chase';
    el.btnCamera.setAttribute('aria-pressed', String(state.cameraMode === 'chase'));
    toast(state.cameraMode === 'chase' ? '<b>CHASE CAM</b> LOCKED ON' : '<b>TEST CAM</b> WIDE FRAMING', 1000);
  }
  function toggleSound() {
    Sound.setEnabled(!Sound.enabled);
    el.btnSound.setAttribute('aria-pressed', String(Sound.enabled));
    el.btnSound.classList.toggle('is-off', !Sound.enabled);
    el.btnSound.setAttribute('aria-label', Sound.enabled ? 'Mute sound' : 'Unmute sound');
    if (Sound.enabled) toast('<b>AUDIO</b> ON', 900);
  }

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const code = e.code;
    if (DRIVE_CODES.has(code)) {
      e.preventDefault();
      if (!e.repeat) { driveIntent(); keys.add(code); }
      return;
    }
    if (e.repeat) return;
    if (code === 'Escape' && state.report.shown && !state.report.dismissed) { e.preventDefault(); closeReport(); }
    else if (code === 'KeyR') { e.preventDefault(); resetCurrent(); }
    else if (code === 'KeyT') { e.preventDefault(); ensureAudio(); toggleSlow(); }
    else if (code === 'KeyC') { e.preventDefault(); toggleCamera(); }
    else if (code === 'KeyM') { e.preventDefault(); toggleSound(); }
  });
  window.addEventListener('keyup', (e) => { if (DRIVE_CODES.has(e.code)) keys.delete(e.code); });
  window.addEventListener('blur', () => {
    keys.clear();
    Object.keys(touchInput).forEach((k) => (touchInput[k] = false));
    el.touchButtons.forEach((b) => b.classList.remove('pressed'));
  });
  window.addEventListener('pointerdown', ensureAudio, { passive: true });

  // touch buttons
  for (const btn of el.touchButtons) {
    const key = btn.dataset.touch;
    const press = (e) => {
      e.preventDefault();
      touchInput[key] = true; btn.classList.add('pressed');
      driveIntent();
      try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    };
    const release = () => { touchInput[key] = false; btn.classList.remove('pressed'); };
    btn.addEventListener('pointerdown', press);
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // top bar buttons
  el.tabs.forEach((tab) => tab.addEventListener('click', () => {
    ensureAudio();
    loadScenario(tab.dataset.scn, { manual: false });
  }));
  el.btnSlow.addEventListener('click', () => { ensureAudio(); toggleSlow(); });
  el.btnCamera.addEventListener('click', () => { ensureAudio(); toggleCamera(); });
  el.btnSound.addEventListener('click', () => toggleSound());
  el.btnReset.addEventListener('click', () => resetCurrent());
  el.btnReplay.addEventListener('click', () => { ensureAudio(); loadScenario(state.key, { manual: false }); });
  el.btnWheel.addEventListener('click', () => { ensureAudio(); loadScenario(state.key, { manual: true }); });
  el.btnNext.addEventListener('click', () => { ensureAudio(); loadScenario(nextKey(), { manual: false }); });
  el.reportClose.addEventListener('click', () => { ensureAudio(); closeReport(); });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  /* ------------------------------------------------------------------ */
  /* SCENARIO LOADING                                                    */
  /* ------------------------------------------------------------------ */
  function updateModePill() {
    if (!player) return;
    let text = 'AUTO', cls = 'mode-pill';
    if (state.key === 'sandbox') { text = 'FREE'; cls = 'mode-pill free'; }
    else if (state.manualMode) { text = 'MANUAL'; cls = 'mode-pill manual'; }
    else if (!player.auto.enabled && player.stats.collisions > 0) { text = 'IMPACT'; cls = 'mode-pill manual'; }
    el.modePill.textContent = text; el.modePill.className = cls;
  }
  function updateAutoBanner() {
    if (!player) return;
    const show = player.auto.enabled && !(state.report.shown && !state.report.dismissed);
    el.autoBanner.classList.toggle('hidden', !show);
    if (!show) return;
    const mobile = view.w < 760;
    const armed = W.time < player.auto.launchAt;
    if (mobile) el.autoBannerText.textContent = armed ? 'AUTO TEST ARMED · TOUCH TO TAKE THE WHEEL' : 'AUTO RUN · TOUCH OR PRESS W TO TAKE OVER';
    else el.autoBannerText.textContent = armed ? 'AUTO TEST ARMED · PRESS W OR TOUCH TO TAKE THE WHEEL' : 'AUTO RUN IN PROGRESS · PRESS W OR TOUCH TO TAKE THE WHEEL';
  }

  function loadScenario(key, opts = {}) {
    const scn = CL.SCENARIOS[key] ? CL.SCENARIOS[key] : CL.SCENARIOS.frontal;
    state.key = scn.id;
    const manual = scn.id === 'sandbox' ? true : !!opts.manual;
    CL.buildScenario(scn.id, { manual });
    player = W.cars.find((c) => c.isPlayer);
    state.manualMode = manual;
    state.report = { shown: false, dismissed: false };
    state.impactSlow = 0;
    accumulator = 0; reportDirty = true; hudTimer = 0;
    lastHud = {}; lastLit = -1;
    keys.clear(); Object.keys(touchInput).forEach((k) => (touchInput[k] = false));
    el.touchButtons.forEach((b) => b.classList.remove('pressed'));
    clearTimeout(toastTimer);
    el.toast.classList.remove('show');
    el.comboBadge.classList.remove('show');

    // tabs & scenario copy
    el.tabs.forEach((t) => t.classList.toggle('active', t.dataset.scn === scn.id));
    el.testTag.textContent = `TEST ${scn.num} · TELEMETRY`;
    el.title.textContent = scn.title;
    el.desc.textContent = scn.desc;
    el.targetVal.textContent = scn.target ? String(scn.target) : 'FREE';
    el.statusCarName.textContent = `${player.name} · ${player.kind.toUpperCase()}`;
    el.lpFoot.innerHTML = scn.id === 'sandbox'
      ? '<span class="hint-key">W</span><span>throttle</span><span class="hint-key" style="margin-left:4px">SPACE</span><span>handbrake</span>'
      : '<span class="hint-key">W</span><span>take the wheel anytime</span>';
    el.autoBannerText.textContent = '';

    // panels
    document.body.classList.remove('report-open');
    el.reportPanel.classList.remove('open'); el.reportPanel.setAttribute('aria-hidden', 'true');
    el.statusPanel.classList.add('active');

    // report buttons
    el.btnWheel.classList.toggle('hidden', scn.id === 'sandbox');
    el.btnNext.classList.toggle('wide', scn.id === 'sandbox');
    el.btnNext.textContent = 'NEXT TEST →';
    el.btnReplay.innerHTML = 'REPLAY <kbd>R</kbd>';

    updateModePill(); updateAutoBanner();
    updateSlowFlag();
    snapCamera();
    updateHud(0.016);
    CL.render();
  }

  /* ------------------------------------------------------------------ */
  /* CAMERA                                                              */
  /* ------------------------------------------------------------------ */
  function safeRect() {
    const w = view.w, h = view.h;
    const lp = el.livePanel.getBoundingClientRect();
    const rp = el.statusPanel.getBoundingClientRect();
    let left = lp.width ? lp.right + 18 : 0;
    let right = rp.width ? rp.left - 18 : w;
    // Keep at least a broad centre window on tight desktops
    const minW = w * 0.34;
    if (right - left < minW) {
      const mid = w / 2;
      left = Math.min(left, mid - minW / 2); right = Math.max(right, mid + minW / 2);
    }
    return { left, right, width: right - left };
  }

  function targetCamera() {
    const w = view.w, h = view.h, scn = CL.SCENARIOS[state.key];
    const mobile = w < 760;
    const cx = Math.cos(player.angle), sy = Math.sin(player.angle);
    const sp = player.speed;
    let fx = cx, fy = sy;
    if (sp > 2.2 && !(player.auto.enabled && W.time < player.auto.launchAt)) {
      const wgt = 0.38;
      fx = cx * (1 - wgt) + (player.vx / sp) * wgt; fy = sy * (1 - wgt) + (player.vy / sp) * wgt;
      const m = Math.hypot(fx, fy) || 1; fx /= m; fy /= m;
    }

    if (mobile) {
      const z = scn.mobileZoom || 16.2;
      const auto = state.key !== 'sandbox' && player.auto.enabled;
      const look = auto ? 4.4 : 2.2 + Math.min(2.8, sp * 0.13);
      const tx = player.x + fx * look;
      const ty = player.y + fy * look;
      const targetScreenY = h * 0.43;
      return { x: tx, y: ty - (targetScreenY - h / 2) / z, zoom: z };
    }

    const follow = state.cameraMode === 'chase' || scn.camera.mode === 'follow';
    if (follow) {
      const safe = safeRect();
      const z = clamp(Math.min(27.2, (h - 150) / 24.2, w / 38), 14, 28);
      const screenX = safe.left + safe.width * (state.cameraMode === 'chase' ? 0.38 : 0.34);
      const screenY = h * 0.5 + 4;
      const ahead = scn.camera.ahead !== undefined ? Math.min(scn.camera.ahead, 6) : 3.2;
      const tx = player.x + fx * ahead - (screenX - w / 2) / z;
      const ty = player.y + fy * ahead - (screenY - h / 2) / z;
      return { x: tx, y: ty, zoom: z };
    }

    // fixed test-cell framing inside the free area between the HUD panels
    const b = scn.camera.bounds;
    const safe = safeRect();
    const z = clamp(Math.min(safe.width / (b.x2 - b.x1), (h - 128) / (b.y2 - b.y1)), 10, 31);
    const bcx = (b.x1 + b.x2) / 2, bcy = (b.y1 + b.y2) / 2;
    const scx = (safe.left + safe.right) / 2, scy = h / 2 + 4;
    return { x: bcx - (scx - w / 2) / z, y: bcy - (scy - h / 2) / z, zoom: z };
  }

  function applyCamera(target, snap, dt) {
    const w = view.w, h = view.h;
    if (snap) {
      camera.x = target.x; camera.y = target.y; camera.zoom = target.zoom;
    } else {
      const k = 1 - Math.exp(-dt * 4.4);
      camera.x += (target.x - camera.x) * k;
      camera.y += (target.y - camera.y) * k;
      camera.zoom += (target.zoom - camera.zoom) * (1 - Math.exp(-dt * 3.2));
    }
    // keep the view mostly over the 80 x 40 m proving ground
    const halfW = w / (2 * camera.zoom), halfH = h / (2 * camera.zoom);
    const mx = Math.max(0, 40 - halfW), my = Math.max(0, 20 - halfH);
    camera.x = clamp(camera.x, -mx, mx); camera.y = clamp(camera.y, -my, my);
    camera.shake = Math.max(0, camera.shake - dt * 2.6);
    const amp = camera.shake * camera.shake * 15;
    camera.shakeX = amp > 0.02 ? (Math.random() * 2 - 1) * amp : 0;
    camera.shakeY = amp > 0.02 ? (Math.random() * 2 - 1) * amp : 0;
  }
  function snapCamera() {
    applyCamera(targetCamera(), true, 0);
  }
  function updateCamera(dt) {
    const target = targetCamera();
    applyCamera(target, false, dt);
    if (state.key === 'pileup' || state.key === 'sandbox') {
      // (no-op: hooks kept simple)
    }
  }

  /* ------------------------------------------------------------------ */
  /* REPORT                                                              */
  /* ------------------------------------------------------------------ */
  function reportData() {
    const st = player.stats;
    const damage = player.damagePct;
    const peakG = st.peakG;
    const score = W.score;
    const raw = (damage / 100) * 2.45 + (Math.min(peakG, 60) / 60) * 1.72 + (Math.min(score, 3200) / 3200) * 0.83;
    const stars = st.collisions ? clamp(Math.round(raw), 1, 5) : 0;
    const grades = { 5: 'TOTALED', 4: 'CATASTROPHIC', 3: 'HEAVY DAMAGE', 2: 'MODERATE DAMAGE', 1: 'MINOR DAMAGE', 0: 'NO IMPACT' };
    return { stars, grade: grades[stars], risk: riskFor(player), score, damage, peakG, st };
  }

  function fillReport() {
    const r = reportData();
    const scn = CL.SCENARIOS[state.key];
    el.reportTestLabel.textContent = scn.reportLabel;
    el.reportGrade.textContent = r.grade;
    el.reportGrade.classList.toggle('long', r.grade.length > 10);
    el.reportStars.innerHTML = Array.from({ length: 5 }, (_, i) => `<span class="${i < r.stars ? '' : 'star-off'}">★</span>`).join('');
    el.reportStars.setAttribute('aria-label', `${r.stars} out of 5 severity stars`);
    el.reportScore.textContent = fmt(r.score);
    el.reportSpeed.textContent = Math.round(r.st.impactSpeed * 3.6);
    el.reportG.textContent = r.peakG.toFixed(1);
    el.reportDv.textContent = Math.round(r.st.maxDeltaV * 3.6);
    el.reportCrush.textContent = Math.round(r.st.maxCrushMm);
    el.reportDamage.textContent = Math.round(r.damage);
    el.reportHits.textContent = r.st.collisions;
    el.reportRisk.textContent = r.risk.label;
    el.reportRisk.className = `level-${r.risk.lvl}`;
    el.reportRiskFill.style.width = `${r.risk.pct}%`;
    el.reportRiskFill.className = `level-${r.risk.lvl}`;
    const tags = [...player.events].filter((t) => t !== 'ENGINE DAMAGE' || player.engineDamage > 55).slice(0, 6);
    el.reportTags.innerHTML = tags.length
      ? tags.map((t) => `<span class="${/AIRBAG|WHEEL|TOTALED/.test(t) ? 'cool' : ''}">${t}</span>`).join('')
      : '<span class="cool">NO SECONDARY EVENTS</span>';
  }

  function showReport() {
    if (!player || !player.stats.collisions) return;
    state.report.shown = true; state.report.dismissed = false;
    fillReport();
    el.reportPanel.classList.add('open'); el.reportPanel.setAttribute('aria-hidden', 'false');
    el.statusPanel.classList.remove('active');
    document.body.classList.add('report-open');
    updateAutoBanner();
  }
  function closeReport() {
    state.report.dismissed = true;
    el.reportPanel.classList.remove('open'); el.reportPanel.setAttribute('aria-hidden', 'true');
    el.statusPanel.classList.add('active');
    document.body.classList.remove('report-open');
    Object.keys(touchInput).forEach((k) => (touchInput[k] = false));
    el.touchButtons.forEach((b) => b.classList.remove('pressed'));
    updateAutoBanner();
  }
  function checkReport() {
    if (!player || state.report.shown || state.report.dismissed) return;
    const st = player.stats;
    if (!st.collisions) return;
    const since = W.time - st.lastImpactTime;
    if (since > 1.45 && (player.speed < 2.8 || since > 2.7)) showReport();
  }

  /* ------------------------------------------------------------------ */
  /* HUD                                                                 */
  /* ------------------------------------------------------------------ */
  let lastHud = {}, lastLit = -1;
  function setText(key, node, value) {
    if (lastHud[key] === value) return;
    lastHud[key] = value; node.textContent = value;
  }
  function updateSlowFlag() {
    const active = state.slowmo || state.impactSlow > 0;
    el.slowFlag.classList.toggle('show', active);
  }
  function updateHud(dt) {
    if (!player) return;
    const scn = CL.SCENARIOS[state.key];
    const sp = player.speed, kmh = Math.round(sp * 3.6);
    setText('speed', el.speedVal, String(kmh));
    setText('g', el.gVal, player.stats.peakG.toFixed(1));
    setText('dv', el.dvVal, String(Math.round(player.stats.maxDeltaV * 3.6)));
    setText('crush', el.crushVal, String(Math.round(player.stats.maxCrushMm)));
    const integrity = clamp(100 - player.damagePct, 0, 100);
    setText('integrity', el.integrityVal, `${Math.round(integrity)}%`);
    if (lastHud.intW !== integrity) { lastHud.intW = integrity; el.integrityFill.style.width = `${integrity}%`; }
    const ic = integrity < 35 ? 'danger' : integrity < 65 ? 'warn' : '';
    if (lastHud.intC !== ic) { lastHud.intC = ic; el.integrityBox.className = `integrity ${ic}`; }

    const maxScale = scn.target ? scn.target * 1.15 : 100;
    const segN = clamp(Math.round((kmh / maxScale) * SEGS), 0, SEGS);
    if (segN !== lastLit) {
      lastLit = segN;
      for (let i = 0; i < SEGS; i++) {
        const on = i < segN;
        const frac = (i + 1) / SEGS;
        segEls[i].className = on ? (frac > 0.9 ? 'on max' : frac > 0.72 ? 'on hot' : 'on') : '';
      }
    }

    setText('score', el.liveScore, fmt(W.score));
    // status bars
    for (const part of ['front', 'rear', 'left', 'right', 'cabin']) {
      const val = clamp(Math.round(player.profile[part]), 0, 100);
      const row = statusRows[part];
      if (lastHud['p_' + part] !== val) {
        lastHud['p_' + part] = val;
        row.bar.style.width = `${val}%`; row.label.textContent = `${val}%`;
        row.row.className = `status-row ${val >= 55 ? 'danger' : val >= 25 ? 'warn' : ''}`;
      }
    }
    const risk = riskFor(player);
    setText('occ', el.occLevel, risk.label);
    const occKey = risk.label + Math.round(risk.pct);
    if (lastHud.occKey !== occKey) {
      lastHud.occKey = occKey;
      el.occLevel.className = `level-${risk.lvl}`;
      el.occFill.style.width = `${risk.pct}%`;
      el.occFill.className = `level-${risk.lvl}`;
    }

    // mode and auto banner
    updateModePill();
    updateAutoBanner();

    // combo badge
    const showCombo = W.combo >= 2 && W.comboT > 0;
    el.comboBadge.classList.toggle('show', showCombo);
    if (showCombo) {
      setText('combo', el.comboVal, `×${W.combo}`);
      el.comboFill.style.transform = `scaleX(${clamp(W.comboT / 4.2, 0, 1)})`;
    }
    updateSlowFlag();
    updateCameraElements();

    // report open → live refresh of values in sandbox / multi-hit runs
    if (state.report.shown && !state.report.dismissed) fillReport();
    // report settlement
    checkReport();

    // allow camera target recalculation after layout changes at most 4 Hz
    if (dt > 0) {
      camera._layoutAge = (camera._layoutAge || 0) + dt;
      if (camera._layoutAge > 0.25) { camera._layoutAge = 0; }
    }
  }
  function updateCameraElements() {
    const active = state.slowmo || state.impactSlow > 0;
    el.slowFlag.classList.toggle('show', active);
  }

  /* ------------------------------------------------------------------ */
  /* SIZE + LOOP                                                         */
  /* ------------------------------------------------------------------ */
  function resize() {
    const w = Math.max(320, window.innerWidth);
    const h = Math.max(480, window.innerHeight || document.documentElement.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    view.w = w; view.h = h; view.dpr = dpr;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
  }

  function frame(ts) {
    requestAnimationFrame(frame);
    const now = ts / 1000;
    let realDt = lastTs ? now - lastTs : 1 / 60;
    lastTs = now;
    // Generous catch-up window so the test still runs in real time on slow software renderers.
    if (realDt > 0.24) realDt = 0.24; if (realDt <= 0) realDt = 1 / 60;
    state.realTime += realDt;

    if (state.impactSlow > 0) state.impactSlow = Math.max(0, state.impactSlow - realDt);
    const slowFactor = state.slowmo || state.impactSlow > 0 ? 0.32 : 1;
    accumulator += realDt * slowFactor;
    let steps = 0;
    while (accumulator >= CL.STEP && steps < 32) {
      CL.physicsStep(CL.STEP);
      accumulator -= CL.STEP; steps++;
    }
    if (steps >= 32) accumulator = 0;

    updateCamera(realDt);
    updateHud(realDt);

    if (player) {
      const active = !!(player.auto.enabled || player.throttle || Math.abs(player.forwardSpeed) > 0.4);
      Sound.update(player.forwardSpeed, player.throttle || 0, player.engineDamage, active);
    }
    CL.render();
  }

  /* ------------------------------------------------------------------ */
  /* BOOT                                                                */
  /* ------------------------------------------------------------------ */
  resize();
  let resizeRaf = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => { resize(); snapCamera(); });
  });
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => { /* panel layout is stable; camera target reads live rects */ });
    ro.observe(document.body);
  }

  // test / debug API (also handy for automated checks)
  window.CrashLab = {
    loadScenario,
    reset: resetCurrent,
    takeWheel,
    toggleSlow,
    toggleCamera,
    get world() { return W; },
    get player() { return player; },
    getSnapshot() {
      if (!player) return null;
      return {
        key: state.key, manual: state.manualMode, time: W.time, score: W.score, combo: W.combo,
        reportShown: state.report.shown, reportOpen: el.reportPanel.classList.contains('open'),
        speedKmh: player.speed * 3.6, damage: player.damagePct, engineDamage: player.engineDamage,
        stats: JSON.parse(JSON.stringify(player.stats)), profile: Object.assign({}, player.profile),
        cars: W.cars.map((c) => ({ name: c.name, x: +c.x.toFixed(2), y: +c.y.toFixed(2), angle: +c.angle.toFixed(2), speed: +(c.speed * 3.6).toFixed(1), damage: +c.damagePct.toFixed(1), dents: c.dents.length })),
        grade: el.reportGrade.textContent, auto: player.auto.enabled,
      };
    },
  };

  loadScenario('frontal', { manual: false });
  requestAnimationFrame(frame);
})();
