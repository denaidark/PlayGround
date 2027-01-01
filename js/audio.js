// Lightweight procedural WebAudio soundscape. No audio files required.
export class Sound {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.sfx = null;
    this.music = null;
    this.muted = false;
    this.lastPlayed = {};
    this.ambientStarted = false;
    try { this.muted = localStorage.getItem('sc3d_muted') === '1'; } catch { /* ignore */ }
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      this.master.connect(this.ctx.destination);
      this.sfx = this.ctx.createGain();
      this.sfx.gain.value = 0.9;
      this.sfx.connect(this.master);
      this.music = this.ctx.createGain();
      this.music.gain.value = 0.5;
      this.music.connect(this.master);
      // shared white noise buffer
      const len = this.ctx.sampleRate * 1.2;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.startAmbient();
    } catch { this.ctx = null; }
  }

  setMuted(m) {
    this.muted = m;
    try { localStorage.setItem('sc3d_muted', m ? '1' : '0'); } catch { /* ignore */ }
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.05);
  }

  startAmbient() {
    if (this.ambientStarted || !this.ctx) return;
    this.ambientStarted = true;
    const c = this.ctx;
    const g = c.createGain();
    g.gain.value = 0.034;
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.Q.value = 2.2;
    g.connect(filter).connect(this.music);
    const freqs = [55, 82.4, 110.2, 164.6];
    freqs.forEach((f, i) => {
      const o = c.createOscillator();
      o.type = i % 2 ? 'sawtooth' : 'triangle';
      o.frequency.value = f;
      const og = c.createGain();
      og.gain.value = i === 0 ? 0.3 : 0.08 / (i * 0.6 + 1);
      const lfo = c.createOscillator();
      lfo.frequency.value = 0.035 + i * 0.017;
      const lg = c.createGain();
      lg.gain.value = 0.035 / (i + 1);
      lfo.connect(lg).connect(og.gain);
      o.connect(og).connect(g);
      o.start(); lfo.start();
    });
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.05;
    const lg = c.createGain();
    lg.gain.value = 90;
    lfo.connect(lg).connect(filter.frequency);
    lfo.start();
    // quiet wind bed
    const n = c.createBufferSource();
    n.buffer = this.noiseBuf; n.loop = true;
    const nf = c.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 420; nf.Q.value = 0.7;
    const ng = c.createGain(); ng.gain.value = 0.018;
    const wl = c.createOscillator(); wl.frequency.value = 0.08;
    const wlg = c.createGain(); wlg.gain.value = 0.012;
    wl.connect(wlg).connect(ng.gain); wl.start();
    n.connect(nf).connect(ng).connect(this.music);
    n.start();
  }

  _tone({ f = 440, f2 = null, type = 'sine', dur = 0.12, vol = 0.15, attack = 0.004, when = 0, bus = null, detune = 0 }) {
    const c = this.ctx, t = c.currentTime + when;
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2 !== null) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    if (detune) o.detune.value = detune;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus || this.sfx);
    o.start(t); o.stop(t + dur + 0.03);
  }

  _noise({ dur = 0.12, vol = 0.15, type = 'lowpass', f = 1000, f2 = null, q = 0.8, when = 0, attack = 0.003, bus = null }) {
    const c = this.ctx, t = c.currentTime + when;
    const s = c.createBufferSource();
    s.buffer = this.noiseBuf;
    s.playbackRate.value = 0.8 + Math.random() * 0.4;
    const fl = c.createBiquadFilter();
    fl.type = type; fl.Q.value = q;
    fl.frequency.setValueAtTime(f, t);
    if (f2 !== null) fl.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl).connect(g).connect(bus || this.sfx);
    s.start(t); s.stop(t + dur + 0.05);
  }

  play(name, throttle = 0, volume = 1) {
    if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
    const now = performance.now();
    if (throttle && this.lastPlayed[name] && now - this.lastPlayed[name] < throttle) return;
    this.lastPlayed[name] = now;
    const v = volume;
    switch (name) {
      case 'click': this._tone({ f: 780, f2: 520, type: 'square', dur: 0.045, vol: 0.06 * v }); break;
      case 'ui': this._tone({ f: 420, f2: 760, type: 'triangle', dur: 0.09, vol: 0.09 * v }); break;
      case 'select': this._tone({ f: 620, f2: 840, type: 'triangle', dur: 0.07, vol: 0.1 * v }); break;
      case 'ack': {
        const p = 0.85 + Math.random() * 0.3;
        this._tone({ f: 480 * p, type: 'square', dur: 0.055, vol: 0.055 * v });
        this._tone({ f: 720 * p, type: 'square', dur: 0.075, vol: 0.05 * v, when: 0.06 });
        this._noise({ dur: 0.12, vol: 0.03 * v, type: 'bandpass', f: 2000 });
        break;
      }
      case 'radio': {
        this._noise({ dur: 0.06, vol: 0.06 * v, type: 'bandpass', f: 2400, q: 2 });
        this._tone({ f: 900, f2: 1200, type: 'sine', dur: 0.07, vol: 0.06 * v, when: 0.05 });
        break;
      }
      case 'move': this._tone({ f: 360, f2: 520, type: 'triangle', dur: 0.08, vol: 0.08 * v }); break;
      case 'attack': this._tone({ f: 300, f2: 160, type: 'sawtooth', dur: 0.14, vol: 0.09 * v }); this._noise({ dur: 0.1, vol: 0.06 * v, type: 'bandpass', f: 900 }); break;
      case 'laser': // marine rifle
        this._noise({ dur: 0.075, vol: 0.13 * v, type: 'bandpass', f: 1900 + Math.random() * 600, q: 0.7 });
        this._tone({ f: 220 + Math.random() * 40, f2: 70, type: 'square', dur: 0.06, vol: 0.08 * v });
        break;
      case 'grenade':
        this._tone({ f: 170, f2: 55, type: 'square', dur: 0.16, vol: 0.13 * v });
        this._noise({ dur: 0.14, vol: 0.12 * v, type: 'lowpass', f: 800, f2: 200 });
        break;
      case 'cannon':
        this._tone({ f: 120, f2: 32, type: 'triangle', dur: 0.4, vol: 0.32 * v });
        this._noise({ dur: 0.3, vol: 0.25 * v, type: 'lowpass', f: 900, f2: 90 });
        break;
      case 'explosion':
        this._noise({ dur: 0.5, vol: 0.28 * v, type: 'lowpass', f: 1000, f2: 70, q: 0.6 });
        this._tone({ f: 90, f2: 24, type: 'sine', dur: 0.45, vol: 0.3 * v });
        break;
      case 'bigExplosion':
        this._noise({ dur: 1.1, vol: 0.4 * v, type: 'lowpass', f: 1300, f2: 45, q: 0.5 });
        this._tone({ f: 80, f2: 18, type: 'sine', dur: 0.9, vol: 0.5 * v });
        this._tone({ f: 150, f2: 35, type: 'sawtooth', dur: 0.5, vol: 0.14 * v, when: 0.06 });
        break;
      case 'trade': // turret / missile pod
        this._noise({ dur: 0.12, vol: 0.1 * v, type: 'highpass', f: 900 });
        this._tone({ f: 520, f2: 140, type: 'sawtooth', dur: 0.16, vol: 0.08 * v });
        break;
      case 'spine':
        this._noise({ dur: 0.1, vol: 0.1 * v, type: 'bandpass', f: 1400, f2: 600, q: 1.6 });
        break;
      case 'spore':
        this._tone({ f: 900, f2: 240, type: 'sine', dur: 0.16, vol: 0.1 * v });
        break;
      case 'melee':
        this._noise({ dur: 0.07, vol: 0.1 * v, type: 'bandpass', f: 420 + Math.random() * 300, q: 1.2 });
        break;
      case 'cleave':
        this._noise({ dur: 0.13, vol: 0.16 * v, type: 'lowpass', f: 700, f2: 180 });
        this._tone({ f: 110, f2: 50, type: 'sawtooth', dur: 0.14, vol: 0.12 * v });
        break;
      case 'zerg':
        this._tone({ f: 180 + Math.random() * 60, f2: 70, type: 'sawtooth', dur: 0.28, vol: 0.08 * v });
        this._noise({ dur: 0.22, vol: 0.05 * v, type: 'bandpass', f: 640, f2: 260, q: 2 });
        break;
      case 'build':
        this._tone({ f: 1250 + Math.random() * 300, f2: 720, type: 'square', dur: 0.035, vol: 0.045 * v });
        this._noise({ dur: 0.045, vol: 0.06 * v, type: 'highpass', f: 2400 });
        break;
      case 'complete': {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this._tone({ f, type: 'triangle', dur: 0.22, vol: 0.12 * v, when: i * 0.075 }));
        break;
      }
      case 'completeLow': {
        [261.6, 329.6, 392].forEach((f, i) => this._tone({ f, type: 'triangle', dur: 0.24, vol: 0.11 * v, when: i * 0.08 }));
        break;
      }
      case 'error':
        this._tone({ f: 150, f2: 110, type: 'square', dur: 0.14, vol: 0.08 * v });
        this._tone({ f: 150, f2: 110, type: 'square', dur: 0.14, vol: 0.08 * v, when: 0.12 });
        break;
      case 'alert':
        this._tone({ f: 880, type: 'square', dur: 0.11, vol: 0.08 * v });
        this._tone({ f: 660, type: 'square', dur: 0.12, vol: 0.08 * v, when: 0.14 });
        break;
      case 'alarm':
        for (let i = 0; i < 3; i++) {
          this._tone({ f: 740, f2: 520, type: 'sawtooth', dur: 0.18, vol: 0.09 * v, when: i * 0.24 });
        }
        break;
      case 'horn':
        this._tone({ f: 98, f2: 72, type: 'sawtooth', dur: 1.5, vol: 0.17 * v, attack: 0.18 });
        this._tone({ f: 146, f2: 110, type: 'sawtooth', dur: 1.3, vol: 0.09 * v, attack: 0.2, detune: 8 });
        this._noise({ dur: 1.4, vol: 0.08 * v, type: 'lowpass', f: 380, attack: 0.25 });
        break;
      case 'harvest':
        this._tone({ f: 1150 + Math.random() * 200, f2: 1600, type: 'sine', dur: 0.05, vol: 0.03 * v });
        break;
      case 'deposit':
        this._tone({ f: 880, type: 'triangle', dur: 0.08, vol: 0.06 * v });
        this._tone({ f: 1320, type: 'triangle', dur: 0.11, vol: 0.06 * v, when: 0.07 });
        break;
      case 'spawn':
        this._tone({ f: 300, f2: 700, type: 'triangle', dur: 0.2, vol: 0.08 * v });
        this._noise({ dur: 0.2, vol: 0.05 * v, type: 'bandpass', f: 1200, f2: 2600 });
        break;
      case 'wave':
        this._tone({ f: 180, f2: 420, type: 'sawtooth', dur: 0.5, vol: 0.1 * v, when: 0.1 });
        break;
      case 'victory': {
        const seq = [[392, 0], [523.25, 0.16], [659.25, 0.32], [783.99, 0.48], [1046.5, 0.68], [783.99, 0.9], [1046.5, 1.02]];
        seq.forEach(([f, w]) => {
          this._tone({ f, type: 'triangle', dur: 0.5, vol: 0.16 * v, when: w });
          this._tone({ f: f / 2, type: 'sawtooth', dur: 0.45, vol: 0.05 * v, when: w });
        });
        break;
      }
      case 'defeat': {
        const seq = [[329.6, 0], [293.7, 0.3], [246.9, 0.6], [196, 0.9], [146.8, 1.25]];
        seq.forEach(([f, w]) => this._tone({ f, f2: f * 0.94, type: 'sawtooth', dur: 0.65, vol: 0.12 * v, when: w }));
        break;
      }
      default: break;
    }
  }
}
