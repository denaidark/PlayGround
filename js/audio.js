// Tiny procedural sound engine — every effect is synthesised with WebAudio, no assets needed.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.noiseBuf = null;
    this.lastPlayed = new Map();
  }

  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.32;
      this.master.connect(this.ctx.destination);
      // 1 second of white noise for percussion / wind-like effects
      const len = this.ctx.sampleRate;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this._startAmbience();
    } catch (e) { this.ctx = null; }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master) this.master.gain.setTargetAtTime(muted ? 0 : 0.32, this.ctx.currentTime, 0.05);
  }

  _startAmbience() {
    // Soft wind bed: filtered noise looping quietly.
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf; src.loop = true;
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 320; f.Q.value = 0.5;
      const g = this.ctx.createGain(); g.gain.value = 0.075;
      const lfo = this.ctx.createOscillator(); lfo.frequency.value = 0.09;
      const lfoGain = this.ctx.createGain(); lfoGain.gain.value = 0.035;
      lfo.connect(lfoGain); lfoGain.connect(g.gain);
      src.connect(f); f.connect(g); g.connect(this.master);
      src.start(); lfo.start();
    } catch (e) { /* ambience optional */ }
  }

  _throttle(name, ms) {
    const now = performance.now();
    const last = this.lastPlayed.get(name) || 0;
    if (now - last < ms) return false;
    this.lastPlayed.set(name, now);
    return true;
  }

  tone({ freq = 440, freqEnd = null, dur = 0.15, type = 'sine', vol = 0.3, delay = 0, attack = 0.008 }) {
    if (!this.ctx || this.muted) return;
    try {
      const t = this.ctx.currentTime + delay;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + dur + 0.03);
    } catch (e) {}
  }

  noise({ dur = 0.15, vol = 0.25, freq = 1200, q = 0.8, type = 'bandpass', delay = 0, freqEnd = null }) {
    if (!this.ctx || this.muted) return;
    try {
      const t = this.ctx.currentTime + delay;
      const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
      const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
      if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(this.master);
      src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.03);
    } catch (e) {}
  }

  play(name) {
    if (!this.ctx || this.muted) return;
    switch (name) {
      case 'click':
        this.tone({ freq: 620, freqEnd: 480, dur: 0.06, type: 'triangle', vol: 0.18 });
        break;
      case 'select':
        if (!this._throttle(name, 60)) return;
        this.tone({ freq: 520, freqEnd: 780, dur: 0.1, type: 'triangle', vol: 0.22 });
        this.tone({ freq: 1040, dur: 0.08, type: 'sine', vol: 0.1, delay: 0.05 });
        break;
      case 'move':
        if (!this._throttle(name, 80)) return;
        this.tone({ freq: 360, freqEnd: 520, dur: 0.11, type: 'sine', vol: 0.18 });
        break;
      case 'attackOrder':
        if (!this._throttle(name, 80)) return;
        this.tone({ freq: 300, freqEnd: 170, dur: 0.18, type: 'sawtooth', vol: 0.14 });
        this.noise({ dur: 0.12, vol: 0.12, freq: 2400, q: 1.5 });
        break;
      case 'sword':
        if (!this._throttle(name, 70)) return;
        this.noise({ dur: 0.16, vol: 0.2, freq: 2600, q: 1.8, freqEnd: 900 });
        this.tone({ freq: 280 + Math.random() * 80, freqEnd: 140, dur: 0.11, type: 'triangle', vol: 0.16 });
        break;
      case 'heavy':
        if (!this._throttle(name, 90)) return;
        this.noise({ dur: 0.2, vol: 0.26, freq: 1400, q: 1.2, freqEnd: 500 });
        this.tone({ freq: 160, freqEnd: 70, dur: 0.16, type: 'triangle', vol: 0.24 });
        break;
      case 'bow':
        if (!this._throttle(name, 60)) return;
        this.tone({ freq: 880, freqEnd: 240, dur: 0.12, type: 'triangle', vol: 0.16 });
        this.noise({ dur: 0.08, vol: 0.1, freq: 4200, q: 1 });
        break;
      case 'axe':
        if (!this._throttle(name, 70)) return;
        this.noise({ dur: 0.18, vol: 0.16, freq: 900, q: 0.7, freqEnd: 2200 });
        this.tone({ freq: 220, freqEnd: 130, dur: 0.1, type: 'triangle', vol: 0.12 });
        break;
      case 'hit':
        if (!this._throttle(name, 60)) return;
        this.noise({ dur: 0.1, vol: 0.16, freq: 500, q: 0.9, freqEnd: 200 });
        break;
      case 'death':
        if (!this._throttle(name, 120)) return;
        this.tone({ freq: 220, freqEnd: 70, dur: 0.4, type: 'sawtooth', vol: 0.13 });
        this.noise({ dur: 0.35, vol: 0.16, freq: 500, q: 0.6, freqEnd: 160 });
        break;
      case 'coin':
        if (!this._throttle(name, 110)) return;
        this.tone({ freq: 1320, dur: 0.09, type: 'sine', vol: 0.14 });
        this.tone({ freq: 1760, dur: 0.16, type: 'sine', vol: 0.13, delay: 0.065 });
        break;
      case 'chop':
        if (!this._throttle(name, 130)) return;
        this.noise({ dur: 0.09, vol: 0.2, freq: 700, q: 2, freqEnd: 340 });
        this.tone({ freq: 190, freqEnd: 110, dur: 0.07, type: 'triangle', vol: 0.15 });
        break;
      case 'lumber':
        if (!this._throttle(name, 110)) return;
        this.tone({ freq: 300, freqEnd: 420, dur: 0.1, type: 'triangle', vol: 0.14 });
        break;
      case 'hammer':
        if (!this._throttle(name, 160)) return;
        this.tone({ freq: 1400 + Math.random() * 200, dur: 0.05, type: 'triangle', vol: 0.09 });
        this.noise({ dur: 0.04, vol: 0.08, freq: 3200, q: 2 });
        break;
      case 'built':
        this.tone({ freq: 392, dur: 0.16, type: 'triangle', vol: 0.2 });
        this.tone({ freq: 523, dur: 0.16, type: 'triangle', vol: 0.2, delay: 0.12 });
        this.tone({ freq: 659, dur: 0.3, type: 'triangle', vol: 0.22, delay: 0.24 });
        break;
      case 'trained':
        this.tone({ freq: 523, dur: 0.12, type: 'triangle', vol: 0.17 });
        this.tone({ freq: 784, dur: 0.22, type: 'triangle', vol: 0.18, delay: 0.1 });
        break;
      case 'horn':
        try {
          const t = this.ctx.currentTime;
          for (const [f, v, d] of [[146, 0.26, 0], [220, 0.2, 0.02]]) {
            const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 0.94, t + d);
            o.frequency.linearRampToValueAtTime(f, t + d + 0.25);
            o.frequency.linearRampToValueAtTime(f * 0.92, t + d + 1.4);
            const flt = this.ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 700;
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(v, t + d + 0.22);
            g.gain.setValueAtTime(v, t + d + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 1.5);
            o.connect(flt); flt.connect(g); g.connect(this.master); o.start(t + d); o.stop(t + d + 1.6);
          }
        } catch (e) {}
        break;
      case 'error':
        if (!this._throttle(name, 180)) return;
        this.tone({ freq: 190, freqEnd: 140, dur: 0.16, type: 'square', vol: 0.09 });
        this.tone({ freq: 150, freqEnd: 110, dur: 0.2, type: 'square', vol: 0.09, delay: 0.1 });
        break;
      case 'victory':
        [523, 659, 784, 1047, 1319].forEach((f, i) => {
          this.tone({ freq: f, dur: 0.35, type: 'triangle', vol: 0.22, delay: i * 0.14 });
          this.tone({ freq: f / 2, dur: 0.4, type: 'sawtooth', vol: 0.06, delay: i * 0.14 });
        });
        break;
      case 'defeat':
        [392, 330, 262, 196].forEach((f, i) => {
          this.tone({ freq: f, dur: 0.5, type: 'triangle', vol: 0.2, delay: i * 0.22 });
          this.tone({ freq: f / 2, dur: 0.55, type: 'sawtooth', vol: 0.07, delay: i * 0.22 });
        });
        break;
      case 'heroDown':
        this.tone({ freq: 330, freqEnd: 110, dur: 0.6, type: 'triangle', vol: 0.22 });
        this.tone({ freq: 247, freqEnd: 82, dur: 0.7, type: 'sine', vol: 0.18, delay: 0.12 });
        break;
      case 'heroUp':
        [392, 523, 659, 880].forEach((f, i) => this.tone({ freq: f, dur: 0.25, type: 'triangle', vol: 0.2, delay: i * 0.1 }));
        break;
    }
  }
}
