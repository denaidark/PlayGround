/* Fully procedural audio: metal riffs, furnace pads and every gore-drenched
   sound effect are synthesized with the Web Audio API — no sample files. */

const BPM = 140
const STEP = 60 / BPM / 4
const E2 = 82.4069
const semitone = (n) => E2 * Math.pow(2, (n - 40) / 12)

const BASS_PATTERNS = [
  [40, 40, -1, 40, -1, 40, 43, -1, 40, 40, -1, 40, 45, -1, 46, 45],
  [40, 40, -1, 40, -1, 40, 43, -1, 40, 40, 48, -1, 47, -1, 46, 45],
  [40, 40, -1, 40, -1, 40, 43, -1, 40, 40, 43, -1, 45, -1, 47, 48],
  [40, 40, -1, 40, -1, 40, 43, -1, 46, 46, -1, 46, 47, 47, 48, 51]
]
const LEAD_PATTERNS = [
  [64, -1, -1, 67, -1, -1, 66, -1, 64, -1, -1, 62, -1, 60, -1, 62],
  [64, -1, -1, 67, -1, 69, 67, -1, 64, -1, 67, -1, 71, -1, 69, 67],
  [64, -1, 67, -1, 71, -1, 67, 64, 66, -1, 69, -1, 72, -1, 71, 69],
  [76, -1, 72, -1, 71, -1, 67, -1, 69, -1, 67, -1, 64, -1, 62, -1]
]

export class AudioSys {
  constructor () {
    this.ctx = null
    this.ready = false
    this.muted = false
    this.mode = 'silent'
    this.paused = false
    this.step = 0
    this.nextTime = 0
    this.timer = null
    this.padNodes = null
    this.musicLevel = 0.0
    this.sfxLevel = 0.85
    this.masterLevel = 0.82
    this.volume = 0.82
    this.musicVolume = 0.58
    this.lastStepAt = 0
  }

  init () {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return }
    try {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return
      this.ctx = new AC()
      const ctx = this.ctx
      this.master = ctx.createGain()
      this.master.gain.value = this.muted ? 0 : this.masterLevel * this.volume
      const comp = ctx.createDynamicsCompressor()
      comp.threshold.value = -16
      comp.knee.value = 18
      comp.ratio.value = 6
      comp.attack.value = 0.004
      comp.release.value = 0.18
      this.master.connect(comp)
      comp.connect(ctx.destination)
      this.sfx = ctx.createGain()
      this.sfx.gain.value = this.sfxLevel
      this.sfx.connect(this.master)
      this.music = ctx.createGain()
      this.music.gain.value = 0.0001
      this.music.connect(this.master)

      // pre-baked noise buffer
      const len = ctx.sampleRate * 2
      const buf = ctx.createBuffer(1, len, ctx.sampleRate)
      const d = buf.getChannelData(0)
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
      this.noiseBuf = buf

      // waveshaper curve for the bass
      const n = 1024
      this.curve = new Float32Array(n)
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / n - 1
        this.curve[i] = ((3 + 42) * x * 20 * Math.PI / 180) / (Math.PI + 42 * Math.abs(x))
      }
      this.ready = true
      this.nextTime = ctx.currentTime + 0.08
      this.timer = setInterval(() => this.scheduler(), 28)
      this.startPad()
      if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    } catch (e) {
      this.ready = false
    }
  }

  setVolume (v) {
    this.volume = Math.max(0, Math.min(1, v))
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.masterLevel * this.volume, this.ctx.currentTime, 0.03)
  }

  setMusicVolume (v) {
    this.musicVolume = Math.max(0, Math.min(1, v))
  }

  toggleMute () {
    this.muted = !this.muted
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.masterLevel * this.volume, this.ctx.currentTime, 0.03)
    return this.muted
  }

  setMode (mode) {
    // silent | menu | combat | boss
    this.mode = mode
    this.updateMusicGain()
  }

  setPaused (p) {
    this.paused = p
    this.updateMusicGain()
  }

  updateMusicGain () {
    if (!this.ready) return
    const t = this.ctx.currentTime
    let target = 0.0001
    if (!this.paused) {
      if (this.mode === 'menu') target = this.musicVolume * 0.42
      else if (this.mode === 'combat') target = this.musicVolume * 0.7
      else if (this.mode === 'boss') target = this.musicVolume * 0.85
    }
    this.music.gain.setTargetAtTime(target, t, 0.35)
  }

  startPad () {
    const ctx = this.ctx
    const g = ctx.createGain()
    g.gain.value = 0.075
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 240
    lp.Q.value = 2
    const oscs = []
    for (const [f, type, amp] of [[41.2, 'sawtooth', 0.5], [61.74, 'triangle', 0.45], [123.47, 'sine', 0.16]]) {
      const o = ctx.createOscillator()
      o.type = type
      o.frequency.value = f
      const og = ctx.createGain()
      og.gain.value = amp
      o.connect(og); og.connect(lp)
      o.start()
      oscs.push(o)
    }
    // slow filter breathing
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.07
    const lfoG = ctx.createGain()
    lfoG.gain.value = 85
    lfo.connect(lfoG); lfoG.connect(lp.frequency)
    lfo.start()
    lp.connect(g); g.connect(this.music)
    this.pad = { g, lp, oscs, lfo }
  }

  /* ----------------------------- primitives ----------------------------- */
  noise (dur, opt = {}) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime + (opt.at || 0)
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuf
    src.loop = true
    src.playbackRate.value = opt.rate || 1
    const f = ctx.createBiquadFilter()
    f.type = opt.type || 'lowpass'
    f.frequency.setValueAtTime(opt.freq || 1000, t)
    if (opt.to) f.frequency.exponentialRampToValueAtTime(Math.max(20, opt.to), t + dur)
    f.Q.value = opt.q ?? 0.8
    const g = ctx.createGain()
    const vol = opt.vol ?? 0.3
    const a = opt.attack ?? 0.003
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + a)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(f); f.connect(g); g.connect(opt.dest || this.sfx)
    src.start(t, Math.random() * 1.5)
    src.stop(t + dur + 0.05)
    if (opt.shaper) {
      const ws = ctx.createWaveShaper()
      ws.curve = this.curve
      g.disconnect(); g.connect(ws); ws.connect(opt.dest || this.sfx)
    }
  }

  tone (freq, dur, opt = {}) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime + (opt.at || 0)
    const o = ctx.createOscillator()
    o.type = opt.type || 'sine'
    o.frequency.setValueAtTime(Math.max(10, freq), t)
    if (opt.to) o.frequency.exponentialRampToValueAtTime(Math.max(10, opt.to), t + (opt.glide ?? dur))
    if (opt.detune) o.detune.value = opt.detune
    let node = o
    if (opt.filter) {
      const f = ctx.createBiquadFilter()
      f.type = opt.filter
      f.frequency.setValueAtTime(opt.fc || 800, t)
      if (opt.fcTo) f.frequency.exponentialRampToValueAtTime(Math.max(20, opt.fcTo), t + dur)
      f.Q.value = opt.q ?? 1
      o.connect(f); node = f
    }
    const g = ctx.createGain()
    const vol = opt.vol ?? 0.25
    const a = opt.attack ?? 0.005
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + a)
    if (opt.sustain) {
      g.gain.setValueAtTime(Math.max(0.0002, vol * opt.sustain), t + Math.max(a, dur * 0.5))
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    } else {
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    }
    if (opt.shaper) {
      const ws = ctx.createWaveShaper()
      ws.curve = this.curve
      node.connect(ws); ws.connect(g)
    } else node.connect(g)
    g.connect(opt.dest || this.sfx)
    o.start(t)
    o.stop(t + dur + 0.05)
  }

  /* --------------------------------- music ------------------------------- */
  scheduleStep (step, t) {
    const ctx = this.ctx
    const bar = Math.floor(step / 16)
    const s = step % 16
    const delay = Math.max(0, t - ctx.currentTime)
    const mode = this.mode
    const boss = mode === 'boss'
    const active = mode === 'combat' || mode === 'boss'

    // pad level per mode
    if (this.pad) {
      const pv = this.paused ? 0.025 : (mode === 'menu' ? 0.08 : boss ? 0.11 : 0.075)
      this.pad.g.gain.setTargetAtTime(pv, ctx.currentTime, 0.25)
    }
    if (mode === 'silent' || mode === 'menu' && (s % 8 !== 0)) return

    const pattern = BASS_PATTERNS[bar % 4]
    const note = pattern[s]
    // bass riff
    if (note >= 0 && (active || s === 0)) {
      const f = semitone(note)
      const dur = STEP * (s === 0 ? 2.6 : 1.85)
      this.tone(f, dur, { type: 'sawtooth', vol: active ? 0.23 : 0.1, at: delay, shaper: true, filter: 'lowpass', fc: boss ? 520 : 380, q: 3, attack: 0.012, sustain: 0.55 })
      this.tone(f * 2, dur * 0.8, { type: 'square', vol: active ? 0.045 : 0.02, at: delay, filter: 'lowpass', fc: 700, q: 2, attack: 0.01 })
    }
    // kick
    const kicks = boss ? [0, 2, 3, 6, 8, 10, 11, 14] : [0, 3, 6, 8, 11, 14]
    if (kicks.includes(s) && active) {
      this.tone(150, 0.16, { type: 'sine', to: 42, vol: 0.48, at: delay, attack: 0.002 })
      this.noise(0.025, { type: 'highpass', freq: 1800, vol: 0.12, at: delay })
    }
    // snare
    if ((s === 4 || s === 12) && active) {
      this.noise(0.16, { type: 'bandpass', freq: 1800, q: 0.7, vol: 0.3, at: delay })
      this.tone(190, 0.1, { type: 'triangle', to: 120, vol: 0.2, at: delay })
    }
    if (boss && s === 7 && bar % 2 === 1) {
      this.noise(0.1, { type: 'bandpass', freq: 2400, q: 0.9, vol: 0.2, at: delay })
    }
    // hats
    if (active && s % 2 === 0) {
      this.noise(s % 4 === 2 ? 0.09 : 0.035, { type: 'highpass', freq: 6800, vol: s === 14 ? 0.13 : 0.065, at: delay })
    }
    // chugging extra bass notes for boss
    if (boss && s % 2 === 1) {
      this.tone(semitone(note >= 0 ? note : 40) * 0.5, STEP * 0.9, { type: 'sawtooth', vol: 0.1, at: delay, shaper: true, filter: 'lowpass', fc: 420, q: 2 })
    }
    // power-chord stabs
    if (active && (s === 0 || s === 6) && bar % 2 === 1) {
      const root = s === 0 ? 52 : 47
      for (const iv of [0, 7, 12]) {
        this.tone(semitone(root + iv), STEP * 2.2, { type: 'sawtooth', vol: 0.055, at: delay, filter: 'lowpass', fc: 1500, fcTo: 500, q: 2, sustain: 0.4 })
      }
    }
    // eerie lead in boss phase
    if (boss) {
      const lead = LEAD_PATTERNS[bar % 4][s]
      if (lead >= 0) {
        this.tone(semitone(lead), STEP * 1.5, { type: 'square', vol: 0.06, at: delay, filter: 'bandpass', fc: 1300, q: 2.2 })
        this.tone(semitone(lead) * 1.005, STEP * 1.5, { type: 'sawtooth', vol: 0.045, at: delay, filter: 'lowpass', fc: 2100, q: 1 })
      }
    }
    // cavernous tom fills at phrase ends
    if (active && s >= 12 && bar % 4 === 3) {
      this.tone(105 - (s - 12) * 7, 0.16, { type: 'sine', to: 48, vol: 0.25, at: delay })
    }
  }

  scheduler () {
    if (!this.ready || this.ctx.state !== 'running') return
    while (this.nextTime < this.ctx.currentTime + 0.14) {
      this.scheduleStep(this.step, this.nextTime)
      this.step++
      this.nextTime += STEP
    }
  }

  /* --------------------------------- sfx --------------------------------- */
  shotgun () {
    this.noise(0.34, { type: 'lowpass', freq: 2600, to: 180, q: 0.7, vol: 0.95 })
    this.noise(0.09, { type: 'highpass', freq: 2400, vol: 0.45 })
    this.tone(130, 0.3, { type: 'sine', to: 36, vol: 0.9, shaper: true })
    this.tone(62, 0.42, { type: 'triangle', to: 30, vol: 0.55, delay: 0.01 })
  }

  pump () {
    this.noise(0.055, { type: 'bandpass', freq: 1500, q: 3, vol: 0.34 })
    this.noise(0.06, { type: 'bandpass', freq: 1100, q: 3, vol: 0.36, at: 0.2 })
    this.tone(340, 0.04, { type: 'square', vol: 0.06, to: 180 })
  }

  plasma () {
    this.tone(1250, 0.11, { type: 'square', to: 190, vol: 0.16, filter: 'lowpass', fc: 3200, fcTo: 500, q: 3 })
    this.tone(2400, 0.07, { type: 'sawtooth', to: 520, vol: 0.075, filter: 'bandpass', fc: 2200, q: 3 })
    this.noise(0.07, { type: 'bandpass', freq: 3300, q: 1.4, vol: 0.12 })
  }

  plasmaHit () {
    this.noise(0.16, { type: 'bandpass', freq: 2600, to: 700, q: 1.4, vol: 0.32 })
    this.tone(620, 0.12, { type: 'sawtooth', to: 90, vol: 0.2, filter: 'lowpass', fc: 2200 })
  }

  hit () {
    this.tone(980, 0.035, { type: 'square', to: 640, vol: 0.12 })
    this.noise(0.035, { type: 'bandpass', freq: 1900, q: 1.2, vol: 0.16 })
  }

  killConfirm () {
    this.tone(520, 0.06, { type: 'square', vol: 0.14 })
    this.tone(810, 0.1, { type: 'square', vol: 0.15, at: 0.055 })
    this.noise(0.12, { type: 'bandpass', freq: 1500, q: 0.8, vol: 0.2 })
  }

  dryFire () {
    this.noise(0.035, { type: 'highpass', freq: 2800, vol: 0.25 })
    this.tone(240, 0.03, { type: 'square', to: 130, vol: 0.1 })
  }

  weaponSwitch () {
    this.noise(0.06, { type: 'bandpass', freq: 1700, q: 2, vol: 0.24 })
    this.noise(0.08, { type: 'bandpass', freq: 1000, q: 2, vol: 0.22, at: 0.12 })
  }

  reload () {
    this.noise(0.06, { type: 'bandpass', freq: 1300, q: 3, vol: 0.3 })
    this.tone(300, 0.05, { type: 'square', to: 170, vol: 0.07, at: 0.02 })
    this.noise(0.31, { type: 'bandpass', freq: 700, to: 1400, q: 1.4, vol: 0.13, at: 0.35 })
    this.noise(0.06, { type: 'bandpass', freq: 1600, q: 3, vol: 0.33, at: 0.85 })
    this.tone(420, 0.05, { type: 'square', to: 210, vol: 0.08, at: 0.86 })
  }

  reloadDone () {
    this.noise(0.05, { type: 'bandpass', freq: 2000, q: 3, vol: 0.28 })
    this.tone(660, 0.08, { type: 'square', to: 990, vol: 0.08 })
  }

  hurt () {
    this.tone(190, 0.25, { type: 'sawtooth', to: 65, vol: 0.34, filter: 'lowpass', fc: 900, q: 3 })
    this.noise(0.24, { type: 'lowpass', freq: 700, to: 160, vol: 0.36 })
  }

  heartbeat () {
    this.tone(64, 0.13, { type: 'sine', to: 38, vol: 0.34 })
    this.tone(56, 0.16, { type: 'sine', to: 34, vol: 0.26, at: 0.2 })
  }

  playerDeath () {
    this.tone(220, 1.5, { type: 'sawtooth', to: 32, vol: 0.45, filter: 'lowpass', fc: 900, fcTo: 100, q: 2 })
    this.noise(1.2, { type: 'lowpass', freq: 900, to: 80, vol: 0.45 })
    this.tone(80, 0.8, { type: 'sine', to: 25, vol: 0.6, at: 0.05 })
  }

  enemyCast (kind) {
    if (kind === 'boss') {
      this.tone(90, 0.6, { type: 'sawtooth', to: 170, vol: 0.22, filter: 'lowpass', fc: 500, fcTo: 1400, q: 3 })
      this.noise(0.5, { type: 'bandpass', freq: 240, to: 1100, q: 1.5, vol: 0.22 })
    } else {
      this.tone(160, 0.42, { type: 'sawtooth', to: 260, vol: 0.11, filter: 'lowpass', fc: 600, fcTo: 1500, q: 3 })
      this.noise(0.36, { type: 'bandpass', freq: 380, to: 1200, q: 1.6, vol: 0.14 })
    }
  }

  fireball () {
    this.noise(0.32, { type: 'bandpass', freq: 360, to: 1500, q: 1.3, vol: 0.25 })
    this.tone(140, 0.25, { type: 'sawtooth', to: 360, vol: 0.12, filter: 'lowpass', fc: 1100 })
  }

  fireballHit () {
    this.noise(0.3, { type: 'lowpass', freq: 1400, to: 120, vol: 0.42 })
    this.tone(125, 0.28, { type: 'sine', to: 38, vol: 0.5 })
  }

  explosion (big = false) {
    this.noise(big ? 0.9 : 0.5, { type: 'lowpass', freq: big ? 1800 : 1300, to: 70, vol: big ? 0.85 : 0.55, shaper: false })
    this.tone(big ? 92 : 130, big ? 0.75 : 0.45, { type: 'sine', to: 26, vol: big ? 0.85 : 0.5 })
    if (big) this.noise(0.25, { type: 'highpass', freq: 1800, vol: 0.3 })
  }

  slam (big = false) {
    this.tone(big ? 88 : 118, big ? 0.7 : 0.5, { type: 'sine', to: 25, vol: big ? 0.95 : 0.7, shaper: true })
    this.noise(big ? 0.6 : 0.42, { type: 'lowpass', freq: 700, to: 80, vol: big ? 0.6 : 0.42 })
    if (big) this.tone(46, 0.9, { type: 'sawtooth', to: 22, vol: 0.35, filter: 'lowpass', fc: 160, q: 2 })
  }

  gore (big = false) {
    this.noise(big ? 0.42 : 0.24, { type: 'bandpass', freq: big ? 280 : 480, to: 130, q: 0.9, vol: big ? 0.5 : 0.3 })
    this.tone(big ? 95 : 145, big ? 0.36 : 0.2, { type: 'sawtooth', to: 45, vol: big ? 0.26 : 0.14, filter: 'lowpass', fc: 480 })
  }

  melee (hit = false) {
    this.noise(0.14, { type: 'bandpass', freq: 1100, to: 280, q: 1.2, vol: hit ? 0.3 : 0.16 })
    if (hit) this.tone(150, 0.12, { type: 'sawtooth', to: 70, vol: 0.2 })
  }

  pickup () {
    this.tone(587, 0.075, { type: 'square', vol: 0.14 })
    this.tone(880, 0.075, { type: 'square', vol: 0.14, at: 0.07 })
    this.tone(1175, 0.14, { type: 'square', vol: 0.14, at: 0.14 })
    this.noise(0.12, { type: 'highpass', freq: 4200, vol: 0.08 })
  }

  waveHorn () {
    for (const [f, v] of [[55, 0.3], [82.4, 0.24], [110.2, 0.14]]) {
      this.tone(f, 1.8, { type: 'sawtooth', vol: v, attack: 0.18, sustain: 0.62, filter: 'lowpass', fc: 420, fcTo: 720, q: 3 })
    }
    this.noise(1.2, { type: 'lowpass', freq: 300, vol: 0.18, attack: 0.25, at: 0.05 })
    this.tone(220, 0.5, { type: 'triangle', vol: 0.14, attack: 0.08, at: 0.02 })
  }

  waveClear () {
    this.tone(330, 0.2, { type: 'triangle', vol: 0.16 })
    this.tone(440, 0.2, { type: 'triangle', vol: 0.16, at: 0.14 })
    this.tone(660, 0.4, { type: 'triangle', vol: 0.18, at: 0.28 })
    this.noise(0.5, { type: 'lowpass', freq: 500, vol: 0.1, attack: 0.15 })
  }

  bossRoar () {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime
    for (const [f, type, vol] of [[68, 'sawtooth', 0.42], [46, 'square', 0.25], [136, 'sawtooth', 0.16]]) {
      const o = ctx.createOscillator()
      o.type = type
      o.frequency.setValueAtTime(f, t)
      o.frequency.linearRampToValueAtTime(f * 1.45, t + 0.28)
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 1.5)
      const lfo = ctx.createOscillator()
      lfo.frequency.value = 24
      const lg = ctx.createGain()
      lg.gain.value = f * 0.07
      lfo.connect(lg); lg.connect(o.frequency)
      const ws = ctx.createWaveShaper()
      ws.curve = this.curve
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'; lp.frequency.value = 720; lp.Q.value = 3
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(vol, t + 0.1)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.65)
      o.connect(ws); ws.connect(lp); lp.connect(g); g.connect(this.sfx)
      o.start(t); lfo.start(t); o.stop(t + 1.7); lfo.stop(t + 1.7)
    }
    this.noise(1.4, { type: 'bandpass', freq: 250, to: 560, q: 1.1, vol: 0.35, attack: 0.1 })
  }

  summon () {
    this.tone(300, 0.9, { type: 'sawtooth', to: 70, vol: 0.24, filter: 'bandpass', fc: 900, fcTo: 220, q: 2 })
    this.noise(0.9, { type: 'bandpass', freq: 1300, to: 220, q: 1.2, vol: 0.28 })
  }

  victory () {
    const notes = [164.8, 196, 246.9, 329.6, 392, 493.9, 659.3]
    notes.forEach((f, i) => {
      this.tone(f, 1.6, { type: 'triangle', vol: 0.2, at: i * 0.16, attack: 0.03, sustain: 0.5 })
      this.tone(f * 2, 1.2, { type: 'sine', vol: 0.07, at: i * 0.16 })
    })
    this.tone(82.4, 3.2, { type: 'sawtooth', vol: 0.22, attack: 0.2, sustain: 0.5, filter: 'lowpass', fc: 300, q: 2 })
  }

  uiClick () {
    this.noise(0.035, { type: 'highpass', freq: 2200, vol: 0.2 })
    this.tone(520, 0.055, { type: 'square', to: 680, vol: 0.075 })
  }

  pickupDrop () {
    this.tone(900, 0.04, { type: 'square', vol: 0.05 })
  }
}
