// Tiny procedural audio engine: motor, tyres, nitro, UI blips and a synthwave loop.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export class SoundSystem {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicWanted = false;
    this.musicStep = 0;
    this.nextStepTime = 0;
    this.stepDur = 0.142;
  }

  init() {
    if (this.ctx) { this.ctx.resume?.().catch(() => {}); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = this.ctx = new AC();
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.9;
      this.master.connect(ctx.destination);

      // ---- engine ---------------------------------------------------------
      this.engGain = ctx.createGain(); this.engGain.gain.value = 0.0;
      this.engFilter = ctx.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.frequency.value = 600; this.engFilter.Q.value = 1.2;
      this.engFilter.connect(this.engGain); this.engGain.connect(this.master);
      this.engOsc1 = ctx.createOscillator(); this.engOsc1.type = 'sawtooth'; this.engOsc1.frequency.value = 60;
      this.engOsc2 = ctx.createOscillator(); this.engOsc2.type = 'square'; this.engOsc2.frequency.value = 30;
      const g2 = ctx.createGain(); g2.gain.value = 0.35;
      this.engOsc1.connect(this.engFilter); this.engOsc2.connect(g2); g2.connect(this.engFilter);
      this.engOsc1.start(); this.engOsc2.start();

      // ---- noise sources ---------------------------------------------------
      const len = ctx.sampleRate * 2;
      this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const noise = () => { const n = ctx.createBufferSource(); n.buffer = this.noiseBuf; n.loop = true; n.start(); return n; };

      this.skidGain = ctx.createGain(); this.skidGain.gain.value = 0;
      const skidF = ctx.createBiquadFilter(); skidF.type = 'bandpass'; skidF.frequency.value = 2100; skidF.Q.value = 3.5;
      noise().connect(skidF); skidF.connect(this.skidGain); this.skidGain.connect(this.master);
      this.skidFilter = skidF;

      this.boostGain = ctx.createGain(); this.boostGain.gain.value = 0;
      const boostF = ctx.createBiquadFilter(); boostF.type = 'bandpass'; boostF.frequency.value = 1100; boostF.Q.value = 0.6;
      noise().connect(boostF); boostF.connect(this.boostGain); this.boostGain.connect(this.master);
      this.boostFilter = boostF;

      // crowd / wind bed
      this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
      const windF = ctx.createBiquadFilter(); windF.type = 'lowpass'; windF.frequency.value = 420;
      noise().connect(windF); windF.connect(this.windGain); this.windGain.connect(this.master);

      // ---- music bus -------------------------------------------------------
      this.musicBus = ctx.createGain(); this.musicBus.gain.value = 0.0;
      const comp = ctx.createDynamicsCompressor?.(); // gentle glue if available
      if (comp) { this.musicBus.connect(comp); comp.connect(this.master); } else this.musicBus.connect(this.master);
    } catch (e) { this.ctx = null; }
  }

  setMuted(m) {
    this.muted = m;
    if (!this.ctx) return;
    this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.03);
  }

  setPaused(paused) {
    if (!this.ctx) return;
    if (paused) this.ctx.suspend().catch(() => {}); else this.ctx.resume().catch(() => {});
  }

  setMusic(on) {
    this.musicWanted = on;
    if (!this.ctx) return;
    if (on) {
      this.nextStepTime = this.ctx.currentTime + 0.05;
      this.musicBus.gain.setTargetAtTime(0.55, this.ctx.currentTime, 0.4);
    } else {
      this.musicBus.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.25);
    }
  }

  // called every frame while engine sound is relevant
  updateEngine({ speed = 0, throttle = 0, boost = false, drifting = false, offroad = false, active = true }) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const sp = Math.min(Math.abs(speed), 80);
    // fake gears for a raspy rev cycle
    const gears = [0, 13, 27, 42, 58, 80];
    let g = 0;
    for (let i = 0; i < gears.length - 1; i++) if (sp >= gears[i]) g = i;
    const lo = gears[g], hi = gears[Math.min(g + 1, gears.length - 1)];
    const rev = clamp((sp - lo) / Math.max(1, hi - lo), 0, 1);
    const rpm = 0.25 + rev * 0.75;
    const base = 48 + rpm * 118 + g * 5 + (boost ? 16 : 0);
    this.engOsc1.frequency.setTargetAtTime(base, t, 0.035);
    this.engOsc2.frequency.setTargetAtTime(base * 0.5, t, 0.035);
    this.engFilter.frequency.setTargetAtTime(480 + rpm * 1300 + throttle * 380 + (boost ? 500 : 0), t, 0.05);
    const targetVol = active ? (0.028 + throttle * 0.032 + rpm * 0.02 + (boost ? 0.02 : 0)) : 0.0;
    this.engGain.gain.setTargetAtTime(targetVol, t, 0.06);
    this.skidGain.gain.setTargetAtTime(active && drifting ? 0.08 : active && offroad ? 0.035 : 0.0, t, 0.06);
    this.skidFilter.frequency.setTargetAtTime(offroad ? 950 : 2100, t, 0.1);
    this.boostGain.gain.setTargetAtTime(active && boost ? 0.13 : 0.0, t, 0.06);
    this.boostFilter.frequency.setTargetAtTime(boost ? 1500 : 900, t, 0.1);
    this.windGain.gain.setTargetAtTime(active ? Math.min(0.1, sp * 0.0017) : 0, t, 0.15);
  }

  silenceDrive() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.engGain.gain.setTargetAtTime(0, t, 0.08);
    this.skidGain.gain.setTargetAtTime(0, t, 0.05);
    this.boostGain.gain.setTargetAtTime(0, t, 0.04);
    this.windGain.gain.setTargetAtTime(0, t, 0.1);
  }

  tone(freq, dur, { type = 'square', vol = 0.08, when = 0, endFreq = null, bus = this.master } = {}) {
    if (!this.ctx || !bus) return;
    const ctx = this.ctx, t = ctx.currentTime + when;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(bus);
    osc.start(t); osc.stop(t + dur + 0.03);
  }

  beep(kind = 'count') {
    if (!this.ctx) return;
    if (kind === 'count') this.tone(520, 0.16, { type: 'square', vol: 0.075 });
    else if (kind === 'go') { this.tone(880, 0.48, { type: 'square', vol: 0.085 }); this.tone(1320, 0.48, { type: 'triangle', vol: 0.05 }); }
    else if (kind === 'finish') { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.55, { type: 'triangle', vol: 0.08, when: i * 0.11 })); }
    else if (kind === 'click') this.tone(720, 0.06, { type: 'triangle', vol: 0.04 });
    else if (kind === 'lap') { this.tone(987.77, 0.12, { type: 'triangle', vol: 0.06 }); this.tone(1318.5, 0.2, { type: 'triangle', vol: 0.06, when: 0.1 }); }
  }

  collision(strength = 1) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(120, t + 0.22);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.22 * strength, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t); src.stop(t + 0.26);
    this.tone(95, 0.2, { type: 'sine', vol: 0.18 * strength, endFreq: 42 });
  }

  // ---- music -------------------------------------------------------------
  scheduleMusic() {
    if (!this.ctx || !this.musicWanted) return;
    const ctx = this.ctx;
    if (ctx.state !== 'running') return;
    if (this.nextStepTime < ctx.currentTime - 0.3) this.nextStepTime = ctx.currentTime + 0.05;
    const chords = [
      { root: 55.0, pad: [220.0, 261.63, 329.63], arp: [440.0, 523.25, 659.25, 880.0] },   // Am
      { root: 43.65, pad: [174.61, 220.0, 261.63], arp: [349.23, 440.0, 523.25, 698.46] }, // F
      { root: 65.41, pad: [261.63, 329.63, 392.0], arp: [523.25, 659.25, 783.99, 1046.5] },// C
      { root: 49.0, pad: [196.0, 246.94, 293.66], arp: [392.0, 493.88, 587.33, 783.99] },  // G
    ];
    const arpPat = [0, 1, 2, 1, 0, 2, 3, 2, 0, 1, 2, 1, 3, 2, 1, 2];
    let guard = 0;
    while (this.nextStepTime < ctx.currentTime + 0.18 && guard++ < 6) {
      const t = this.nextStepTime;
      const step = this.musicStep;
      const bar = Math.floor(step / 16) % 4;
      const beat = step % 16;
      const ch = chords[bar];
      const bus = this.musicBus;
      // kick
      if (beat === 0 || beat === 8 || beat === 11) {
        const k = ctx.createOscillator(), kg = ctx.createGain();
        k.type = 'sine'; k.frequency.setValueAtTime(120, t); k.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        kg.gain.setValueAtTime(0.42, t); kg.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        k.connect(kg); kg.connect(bus); k.start(t); k.stop(t + 0.24);
      }
      // bass (eighths)
      if (beat % 2 === 0) {
        const osc = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        osc.type = 'sawtooth'; osc.frequency.y = 0; osc.frequency.setValueAtTime(ch.root, t);
        f.type = 'lowpass'; f.frequency.value = 320; f.Q.value = 2;
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.16, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.21);
        osc.connect(f); f.connect(g); g.connect(bus); osc.start(t); osc.stop(t + 0.24);
      }
      // arpeggio
      {
        const freq = ch.arp[arpPat[beat]];
        const osc = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        osc.type = 'triangle'; osc.frequency.setValueAtTime(freq, t);
        f.type = 'lowpass'; f.frequency.setValueAtTime(2200 + Math.sin(step * 0.3) * 700, t);
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(beat % 4 === 0 ? 0.075 : 0.05, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        osc.connect(f); f.connect(g); g.connect(bus); osc.start(t); osc.stop(t + 0.18);
      }
      // pad at start of each bar
      if (beat === 0) {
        for (const freq of ch.pad) {
          for (const det of [-4, 4]) {
            const osc = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
            osc.type = 'sawtooth'; osc.frequency.setValueAtTime(freq, t); osc.detune.value = det;
            f.type = 'lowpass'; f.frequency.value = 720; f.Q.value = 0.8;
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.018, t + 0.35);
            g.gain.setValueAtTime(0.018, t + this.stepDur * 16 - 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + this.stepDur * 16 + 0.35);
            osc.connect(f); f.connect(g); g.connect(bus); osc.start(t); osc.stop(t + this.stepDur * 16 + 0.4);
          }
        }
      }
      // hat
      if (beat % 2 === 1) {
        const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6500;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.028, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        src.connect(f); f.connect(g); g.connect(bus); src.start(t, Math.random() * 1.5, 0.06);
      }
      this.nextStepTime += this.stepDur;
      this.musicStep++;
    }
  }
}
