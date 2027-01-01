// Small procedural audio engine: tribal drums, a soft flute motif and UI/combat SFX.
// No audio files are downloaded; everything is synthesised after the first gesture.
export class AudioEngine {
  constructor() {
    this.ctx = null; this.master = null; this.music = null; this.sfx = null;
    this.muted = false; this.ready = false; this.step = 0; this.timer = null; this.intensity = 0;
    this.noiseBuf = null; this.lastHit = 0;
  }
  init() {
    if (this.ready) { this.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = this.ctx = new AC();
      this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.55; this.master.connect(ctx.destination);
      this.music = ctx.createGain(); this.music.gain.value = 0.19; this.music.connect(this.master);
      this.sfx = ctx.createGain(); this.sfx.gain.value = 0.75; this.sfx.connect(this.master);
      const len = ctx.sampleRate * 1.2;
      this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.ready = true;
      this.startMusic();
    } catch (e) { this.ready = false; }
  }
  resume() { if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {}); }
  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.03);
  }
  suspend() { if (this.ctx?.state === 'running') this.ctx.suspend().catch(() => {}); }
  resumeCtx() { this.resume(); }

  noise(dur, { type = 'lowpass', freq = 900, q = 0.7, gain = 0.3, dest = null, attack = 0.004 } = {}) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(dest || this.sfx); src.start(t); src.stop(t + dur + 0.03);
  }
  tone(freq, dur, { type = 'sine', gain = 0.2, dest = null, slideTo = null, attack = 0.008, delay = 0 } = {}) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest || this.sfx); o.start(t); o.stop(t + dur + 0.04);
  }
  click() { this.tone(520, 0.06, { type: 'triangle', gain: 0.07 }); this.tone(780, 0.05, { type: 'sine', gain: 0.045 }); }
  error() { this.tone(170, 0.14, { type: 'square', gain: 0.055, slideTo: 115 }); }
  select() { this.tone(640, 0.07, { type: 'triangle', gain: 0.055 }); this.tone(880, 0.09, { type: 'sine', gain: 0.04, delay: 0.04 }); }
  build() {
    this.noise(0.32, { type: 'lowpass', freq: 550, gain: 0.34 });
    this.tone(150, 0.2, { type: 'triangle', gain: 0.22, slideTo: 90 });
    this.tone(392, 0.16, { type: 'triangle', gain: 0.09, delay: 0.12 });
    this.tone(523, 0.22, { type: 'triangle', gain: 0.09, delay: 0.2 });
  }
  train() {
    this.tone(196, 0.28, { type: 'sawtooth', gain: 0.05, slideTo: 262, attack: 0.05 });
    this.tone(392, 0.3, { type: 'triangle', gain: 0.07, delay: 0.12 });
    this.tone(523, 0.34, { type: 'sine', gain: 0.08, delay: 0.24 });
  }
  arrow() { this.noise(0.14, { type: 'bandpass', freq: 1900, q: 1.4, gain: 0.07 }); }
  hit() {
    const now = performance.now(); if (now - this.lastHit < 70) return; this.lastHit = now;
    this.noise(0.09, { type: 'lowpass', freq: 420, gain: 0.11 });
    this.tone(95, 0.09, { type: 'triangle', gain: 0.09, slideTo: 62 });
  }
  totemHit() { this.noise(0.18, { type: 'lowpass', freq: 300, gain: 0.25 }); this.tone(82, 0.22, { type: 'triangle', gain: 0.22, slideTo: 48 }); }
  fall() {
    this.noise(0.9, { type: 'lowpass', freq: 240, gain: 0.42 });
    this.tone(74, 0.8, { type: 'sawtooth', gain: 0.16, slideTo: 34 });
    this.tone(147, 0.6, { type: 'triangle', gain: 0.1, slideTo: 74, delay: 0.15 });
  }
  raidHorn() {
    this.tone(130, 0.5, { type: 'sawtooth', gain: 0.07, attack: 0.1, slideTo: 165 });
    this.tone(196, 0.55, { type: 'sawtooth', gain: 0.045, attack: 0.12, slideTo: 146, delay: 0.12 });
  }
  victory() {
    [392, 523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.9, { type: 'triangle', gain: 0.12, delay: i * 0.13, attack: 0.02 }));
    this.noise(0.8, { type: 'lowpass', freq: 800, gain: 0.15 });
  }
  defeat() {
    [330, 294, 247, 165].forEach((f, i) => this.tone(f, 1.0, { type: 'triangle', gain: 0.11, delay: i * 0.2, attack: 0.03 }));
    this.tone(55, 1.2, { type: 'sawtooth', gain: 0.12, slideTo: 38 });
  }
  startMusic() {
    if (!this.ready || this.timer) return;
    const bpm = 103, stepDur = 60 / bpm / 2;
    const kick = [0, 3, 6, 8, 11, 14];
    const low = [0, 6, 8, 14], high = [2, 5, 10, 13];
    const scaleA = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 349.23];
    const melody = [4, -1, 5, 4, -1, 2, -1, 3, 4, -1, 6, -1, 5, 3, 2, -1];
    this.timer = setInterval(() => {
      if (!this.ready || this.muted || this.ctx.state !== 'running') { this.step = (this.step + 1) % 16; return; }
      if (document.hidden) return;
      const s = this.step, t = this.ctx.currentTime;
      if (kick.includes(s)) {
        const strong = s === 0 || s === 8;
        this.tone(strong ? 92 : 112, 0.24, { type: 'sine', gain: strong ? 0.5 : 0.3, slideTo: 46, dest: this.music, attack: 0.004 });
        this.noise(0.09, { type: 'lowpass', freq: 300, gain: strong ? 0.24 : 0.13, dest: this.music });
      }
      if (low.includes(s)) this.tone(s % 8 === 0 ? 73.4 : 98, 0.3, { type: 'triangle', gain: 0.17, slideTo: 55, dest: this.music });
      if (high.includes(s)) this.noise(0.05, { type: 'highpass', freq: 3600, gain: 0.055, dest: this.music });
      if ((s === 4 || s === 12) && this.intensity > 0) this.noise(0.04, { type: 'bandpass', freq: 1600, gain: 0.045, dest: this.music });
      const m = melody[s];
      if (m >= 0 && s % 2 === 0) {
        const f = scaleA[(m + (Math.floor(this.step / 16) % 3 === 2 ? 2 : 0)) % scaleA.length];
        this.tone(f, 0.7, { type: 'sine', gain: 0.075, dest: this.music, attack: 0.06 });
        this.tone(f * 2, 0.45, { type: 'triangle', gain: 0.022, dest: this.music, attack: 0.05 });
      }
      this.step = (this.step + 1) % 16;
    }, stepDur * 1000);
  }
}
