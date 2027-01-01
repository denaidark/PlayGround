/**
 * Tiny procedural soundtrack + SFX engine. No audio files, everything is synthesised.
 * All entry points are defensive: if Web Audio is blocked the game simply plays silently.
 */
export class GameAudio {
  constructor() {
    this.ctx = null
    this.master = null
    this.noiseBuffer = null
    this.available = false
    this.mode = 'menu'
    this.step = 0
    this.nextNoteTime = 0
    this.intensity = 0
    this.muted = false
    try {
      this.muted = localStorage.getItem('issdown-muted') === '1'
    } catch {
      this.muted = false
    }
    this.lastWarningAt = 0
  }

  init() {
    if (this.ctx) return
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      this.ctx = new Ctx()
      this.master = this.ctx.createGain()
      this.master.gain.value = this.muted ? 0 : 0.5
      this.master.connect(this.ctx.destination)
      const length = this.ctx.sampleRate * 2
      this.noiseBuffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate)
      const data = this.noiseBuffer.getChannelData(0)
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1
      this.nextNoteTime = this.ctx.currentTime + 0.08
      this.available = true
    } catch (error) {
      console.warn('[audio] unavailable', error)
      this.available = false
    }
  }

  unlock() {
    this.init()
    if (!this.ctx) return
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
  }

  setMuted(muted) {
    this.muted = Boolean(muted)
    try {
      localStorage.setItem('issdown-muted', this.muted ? '1' : '0')
    } catch {}
    if (this.master && this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime)
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.5, this.ctx.currentTime, 0.03)
    }
  }

  // ------------------------------------------------------------- primitives
  tone(freq, duration, { type = 'sine', gain = 0.1, endFreq = null, when = 0, attack = 0.006, release = null } = {}) {
    if (!this.available) return
    try {
      const ctx = this.ctx
      const t0 = ctx.currentTime + Math.max(0, when)
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(Math.max(20, freq), t0)
      if (endFreq != null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + duration)
      const rel = release ?? Math.min(0.15, duration * 0.4)
      g.gain.setValueAtTime(0.0001, t0)
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack)
      g.gain.setValueAtTime(Math.max(0.0002, gain), t0 + Math.max(attack, duration - rel))
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)
      osc.connect(g)
      g.connect(this.master)
      osc.start(t0)
      osc.stop(t0 + duration + 0.03)
    } catch {}
  }

  noise(duration, { gain = 0.2, type = 'lowpass', freq = 1200, endFreq = null, q = 0.8, when = 0, attack = 0.005, release = null } = {}) {
    if (!this.available || !this.noiseBuffer) return
    try {
      const ctx = this.ctx
      const t0 = ctx.currentTime + Math.max(0, when)
      const src = ctx.createBufferSource()
      src.buffer = this.noiseBuffer
      src.loop = true
      const filter = ctx.createBiquadFilter()
      filter.type = type
      filter.Q.value = q
      filter.frequency.setValueAtTime(Math.max(30, freq), t0)
      if (endFreq != null) filter.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + duration)
      const g = ctx.createGain()
      const rel = release ?? Math.min(0.2, duration * 0.5)
      g.gain.setValueAtTime(0.0001, t0)
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack)
      g.gain.setValueAtTime(Math.max(0.0002, gain), t0 + Math.max(attack, duration - rel))
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)
      src.connect(filter)
      filter.connect(g)
      g.connect(this.master)
      src.start(t0)
      src.stop(t0 + duration + 0.05)
    } catch {}
  }

  // ------------------------------------------------------------- music loop
  setMode(mode) {
    this.mode = mode
  }

  startMission() {
    this.unlock()
    this.step = 0
    if (!this.available) return
    this.nextNoteTime = this.ctx.currentTime + 0.06
    this.intensity = 0
    this.mode = 'playing'
    // launch whoosh + rising chord
    this.noise(1.1, { gain: 0.22, type: 'bandpass', freq: 260, endFreq: 1800, q: 0.9 })
    ;[110, 164.81, 220, 329.63].forEach((f, i) => {
      this.tone(f, 1.7, { type: 'triangle', gain: 0.055, when: 0.05 + i * 0.08, attack: 0.25, release: 0.8 })
    })
  }

  update(dt, { mode = 'menu', intensity = 0, heat = 0 } = {}) {
    if (!this.available || this.ctx.state !== 'running') return
    this.mode = mode
    this.intensity = intensity
    const ctx = this.ctx
    const stepDur = 60 / 112 / 4
    if (this.nextNoteTime < ctx.currentTime - 0.5) this.nextNoteTime = ctx.currentTime + 0.05
    let guard = 0
    while (this.nextNoteTime < ctx.currentTime + 0.16 && guard < 8) {
      this.scheduleStep(this.step, this.nextNoteTime)
      this.step = (this.step + 1) % 64
      this.nextNoteTime += stepDur
      guard++
    }
    if (mode === 'playing' && heat >= 80 && ctx.currentTime - this.lastWarningAt > 1.15) {
      this.lastWarningAt = ctx.currentTime
      this.tone(1040, 0.09, { type: 'square', gain: 0.045 })
      this.tone(1040, 0.09, { type: 'square', gain: 0.045, when: 0.16 })
    }
  }

  scheduleStep(step, time) {
    const when = Math.max(0, time - this.ctx.currentTime)
    const intensity = this.intensity
    if (this.mode === 'menu') {
      if (step % 8 === 0) {
        const chord = [[55, 0], [82.41, 1.8], [110, 0.6], [130.81, 3.6], [164.81, 5.2]]
        for (const [f, extra] of chord) {
          this.tone(f, 3.6, { type: 'triangle', gain: 0.035, when: when + extra, attack: 0.7, release: 1.5 })
          this.tone(f * 2, 2.8, { type: 'sine', gain: 0.016, when: when + extra + 0.3, attack: 0.5, release: 1.2 })
        }
      }
      if (step % 16 === 6) {
        const notes = [329.63, 392, 493.88, 440, 587.33, 493.88]
        this.tone(notes[(step / 16 | 0) % notes.length], 0.9, { type: 'sine', gain: 0.03, when, attack: 0.04, release: 0.5 })
      }
      return
    }
    if (this.mode !== 'playing') return

    const s = step % 16
    // driving bass pulse
    const bass = [55, 0, 55, 55, 0, 55, 65.41, 0, 55, 0, 55, 55, 0, 49, 65.41, 0]
    if (bass[s]) {
      this.tone(bass[s], 0.2, { type: 'sawtooth', gain: 0.05 + 0.025 * intensity, when, attack: 0.004, release: 0.1 })
      this.tone(bass[s] / 2, 0.22, { type: 'sine', gain: 0.09, when, attack: 0.004, release: 0.1 })
    }
    // kick / snare / hats
    if (step % 8 === 0 || (intensity > 0.32 && step % 16 === 11)) {
      this.tone(132, 0.17, { type: 'sine', gain: 0.24, endFreq: 42, when, attack: 0.003, release: 0.12 })
    }
    if (s === 4 || s === 12) {
      this.noise(0.13, { gain: 0.055 + intensity * 0.035, type: 'bandpass', freq: 1900, q: 0.8, when })
    }
    if (step % 2 === 0) {
      this.noise(0.035, { gain: 0.016 + intensity * 0.02, type: 'highpass', freq: 7600, when })
    } else if (intensity > 0.55) {
      this.noise(0.025, { gain: 0.012, type: 'highpass', freq: 8200, when })
    }
    // arpeggio that gets denser with progress
    const arp = [220, 261.63, 329.63, 392, 440, 392, 329.63, 261.63, 220, 261.63, 329.63, 523.25, 493.88, 392, 329.63, 293.66]
    if (step % 2 === 0 || intensity > 0.46) {
      const note = arp[s] * (intensity > 0.72 && s % 4 === 3 ? 2 : 1)
      this.tone(note, 0.2, { type: 'triangle', gain: 0.028 + 0.016 * intensity, when, attack: 0.004, release: 0.12 })
      this.tone(note, 0.24, { type: 'triangle', gain: 0.009, when: when + 0.27, attack: 0.004, release: 0.15 })
    }
    // pad swell every 4 bars
    if (step % 32 === 0) {
      for (const f of [110, 164.81, 220, 261.63]) {
        this.tone(f, 3.8, { type: 'sawtooth', gain: 0.016 + intensity * 0.008, when, attack: 0.8, release: 1.2 })
      }
    }
  }

  // ------------------------------------------------------------- SFX
  click() {
    this.unlock()
    this.tone(540, 0.07, { type: 'triangle', gain: 0.09, endFreq: 820 })
  }

  gate(quality) {
    if (quality === 'perfect') {
      this.tone(880, 0.14, { type: 'triangle', gain: 0.12 })
      this.tone(1318.51, 0.24, { type: 'triangle', gain: 0.11, when: 0.07 })
      this.noise(0.16, { gain: 0.05, type: 'highpass', freq: 5200, when: 0.01 })
    } else if (quality === 'good') {
      this.tone(739.99, 0.13, { type: 'triangle', gain: 0.1 })
      this.tone(987.77, 0.2, { type: 'triangle', gain: 0.08, when: 0.06 })
    } else if (quality === 'edge') {
      this.tone(587.33, 0.18, { type: 'triangle', gain: 0.085 })
    } else {
      this.tone(170, 0.24, { type: 'sawtooth', gain: 0.08, endFreq: 92 })
    }
  }

  hit() {
    this.noise(0.42, { gain: 0.5, type: 'lowpass', freq: 1100, endFreq: 120, q: 0.6 })
    this.tone(130, 0.38, { type: 'sine', gain: 0.4, endFreq: 38, release: 0.2 })
    this.tone(320, 0.1, { type: 'square', gain: 0.06, endFreq: 150 })
  }

  coolant() {
    this.tone(540, 0.26, { type: 'triangle', gain: 0.1, endFreq: 1180 })
    this.tone(1240, 0.2, { type: 'sine', gain: 0.07, when: 0.12 })
    this.noise(0.28, { gain: 0.07, type: 'highpass', freq: 3200 })
  }

  vent() {
    this.noise(0.7, { gain: 0.28, type: 'highpass', freq: 1400, endFreq: 4200, q: 0.7, release: 0.35 })
    this.noise(0.45, { gain: 0.12, type: 'bandpass', freq: 480, endFreq: 180, q: 1.2 })
    this.tone(220, 0.5, { type: 'sine', gain: 0.08, endFreq: 110 })
  }

  warning() {
    this.tone(980, 0.08, { type: 'square', gain: 0.05 })
  }

  impact() {
    this.noise(1.7, { gain: 0.7, type: 'lowpass', freq: 1800, endFreq: 70, q: 0.7, release: 1.1, attack: 0.01 })
    this.tone(105, 1.9, { type: 'sine', gain: 0.66, endFreq: 26, release: 1.2, attack: 0.005 })
    this.tone(48, 2.2, { type: 'triangle', gain: 0.3, endFreq: 22, release: 1.4 })
    this.noise(0.5, { gain: 0.35, type: 'bandpass', freq: 2800, q: 0.5, when: 0.02 })
    this.tone(196, 0.5, { type: 'sawtooth', gain: 0.1, endFreq: 49, when: 0.02 })
  }

  fail() {
    this.noise(0.9, { gain: 0.4, type: 'lowpass', freq: 1300, endFreq: 90, release: 0.6 })
    this.tone(260, 1.15, { type: 'sawtooth', gain: 0.16, endFreq: 48, release: 0.8 })
    this.tone(130, 0.9, { type: 'square', gain: 0.07, endFreq: 40 })
  }

  result(success, rank) {
    if (!this.available) return
    const chord = success ? [220, 277.18, 329.63, 440] : [146.83, 174.61, 207.65]
    chord.forEach((f, i) => this.tone(f, 2.3, { type: 'triangle', gain: 0.055, when: 0.05 + i * 0.09, attack: 0.03, release: 1.4 }))
    if (success && (rank === 'S' || rank === 'A')) {
      this.tone(880, 0.28, { type: 'triangle', gain: 0.07, when: 0.28 })
      this.tone(1108.73, 0.38, { type: 'triangle', gain: 0.06, when: 0.4 })
    }
  }
}
