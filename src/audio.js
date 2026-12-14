// Pure Vanilla JS Web Audio API Engine: Turbo Launch Sequence, Live Rev, Turbo Spool & Blow-Off Valve

function makeDistortionCurve(amount) {
  const samples = 1024;
  const curve = new Float32Array(samples);
  const deg = Math.PI / 180;
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
  }
  return curve;
}

class FleetAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.engineGain = null;
    this.engineFilter = null;
    this.oscPrimary = null;
    this.oscHarmonic = null;
    this.oscSub = null;
    this.turboWhineOsc = null;
    this.turboWhineGain = null;
    this.noiseBuffer = null;
    this.running = false;
    this.muted = false;
    this.volume = 0.65;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);

      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  startEngine() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    if (this.running) return true;

    const now = ctx.currentTime;

    this.engineFilter = ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.setValueAtTime(220, now);
    this.engineFilter.Q.setValueAtTime(2.2, now);

    const shaper = ctx.createWaveShaper();
    shaper.curve = makeDistortionCurve(32);

    this.engineGain = ctx.createGain();
    this.engineGain.gain.setValueAtTime(0.001, now);
    this.engineGain.gain.exponentialRampToValueAtTime(0.24, now + 0.25);

    shaper.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.masterGain);

    this.oscPrimary = ctx.createOscillator();
    this.oscPrimary.type = 'sawtooth';
    this.oscPrimary.frequency.setValueAtTime(46, now);
    const primGain = ctx.createGain();
    primGain.gain.value = 0.55;
    this.oscPrimary.connect(primGain).connect(shaper);

    this.oscHarmonic = ctx.createOscillator();
    this.oscHarmonic.type = 'triangle';
    this.oscHarmonic.frequency.setValueAtTime(92, now);
    const harmGain = ctx.createGain();
    harmGain.gain.value = 0.4;
    this.oscHarmonic.connect(harmGain).connect(shaper);

    this.oscSub = ctx.createOscillator();
    this.oscSub.type = 'sine';
    this.oscSub.frequency.setValueAtTime(23, now);
    const subGain = ctx.createGain();
    subGain.gain.value = 0.65;
    this.oscSub.connect(subGain).connect(this.engineFilter);

    this.oscPrimary.start(now);
    this.oscHarmonic.start(now);
    this.oscSub.start(now);

    // Turbo spool whine oscillator
    this.turboWhineGain = ctx.createGain();
    this.turboWhineGain.gain.setValueAtTime(0.0001, now);

    const turboFilter = ctx.createBiquadFilter();
    turboFilter.type = 'bandpass';
    turboFilter.frequency.setValueAtTime(3200, now);
    turboFilter.Q.setValueAtTime(1.8, now);

    this.turboWhineOsc = ctx.createOscillator();
    this.turboWhineOsc.type = 'sine';
    this.turboWhineOsc.frequency.setValueAtTime(1600, now);
    this.turboWhineOsc.connect(turboFilter).connect(this.turboWhineGain).connect(this.masterGain);
    this.turboWhineOsc.start(now);

    this.running = true;
    return true;
  }

  stopEngine() {
    if (!this.running || !this.ctx) return;
    const now = this.ctx.currentTime;
    try {
      this.engineGain?.gain.setTargetAtTime(0.0001, now, 0.06);
      this.turboWhineGain?.gain.setTargetAtTime(0.0001, now, 0.04);
      setTimeout(() => {
        try {
          this.oscPrimary?.stop();
          this.oscHarmonic?.stop();
          this.oscSub?.stop();
          this.turboWhineOsc?.stop();
        } catch {
          // ignore
        }
        this.running = false;
      }, 150);
    } catch {
      this.running = false;
    }
  }

  updateTelemetry({ rpm, redlineRpm, throttle, boostNorm, pitchScale = 1.0 }) {
    if (!this.running || !this.ctx || !this.oscPrimary) return;
    const now = this.ctx.currentTime;
    const rpmNorm = Math.min(1, Math.max(0, rpm / redlineRpm));
    const baseFreq = Math.max(24, (rpm / 60) * 1.9 * pitchScale);

    this.oscPrimary.frequency.setTargetAtTime(baseFreq, now, 0.025);
    this.oscHarmonic.frequency.setTargetAtTime(baseFreq * 2.02, now, 0.025);
    this.oscSub.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.025);

    const cutoff = 180 + rpmNorm * 1300 + throttle * 950 + boostNorm * 550;
    this.engineFilter?.frequency.setTargetAtTime(cutoff, now, 0.03);
    this.engineGain?.gain.setTargetAtTime(0.18 + throttle * 0.16 + rpmNorm * 0.12, now, 0.04);

    if (this.turboWhineOsc && this.turboWhineGain) {
      const turboFreq = 1650 + boostNorm * 4500 + rpmNorm * 500;
      this.turboWhineOsc.frequency.setTargetAtTime(turboFreq, now, 0.04);
      const whineVol = boostNorm > 0.06 ? Math.pow(boostNorm, 1.3) * 0.14 : 0.0001;
      this.turboWhineGain.gain.setTargetAtTime(whineVol, now, 0.04);
    }
  }

  // Dedicated 1.3s Turbo Launch sound sequence when user clicks a car card!
  playTurboLaunch(pitchScale = 1.0) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.noiseBuffer) return;

    const now = ctx.currentTime;

    // 1. Engine rev-up + aggressive pull
    const engOsc = ctx.createOscillator();
    const engSub = ctx.createOscillator();
    const engFilter = ctx.createBiquadFilter();
    const engGain = ctx.createGain();

    engOsc.type = 'sawtooth';
    engSub.type = 'triangle';
    engFilter.type = 'lowpass';
    engFilter.Q.value = 2.6;

    const base = 42 * pitchScale;
    engOsc.frequency.setValueAtTime(base, now);
    engOsc.frequency.exponentialRampToValueAtTime(base * 2.4, now + 0.42); // Spool build
    engOsc.frequency.exponentialRampToValueAtTime(base * 4.2, now + 1.05); // Rocket blast forward!

    engSub.frequency.setValueAtTime(base * 0.5, now);
    engSub.frequency.exponentialRampToValueAtTime(base * 2.1, now + 1.05);

    engFilter.frequency.setValueAtTime(240, now);
    engFilter.frequency.exponentialRampToValueAtTime(2400, now + 0.95);

    engGain.gain.setValueAtTime(0.001, now);
    engGain.gain.linearRampToValueAtTime(0.28, now + 0.12);
    engGain.gain.setValueAtTime(0.32, now + 0.92);
    engGain.gain.exponentialRampToValueAtTime(0.001, now + 1.28);

    engOsc.connect(engFilter);
    engSub.connect(engFilter);
    engFilter.connect(engGain).connect(this.masterGain);

    engOsc.start(now);
    engSub.start(now);
    engOsc.stop(now + 1.3);
    engSub.stop(now + 1.3);

    // 2. Rising Turbocharger Spool Whistle
    const spoolOsc = ctx.createOscillator();
    const spoolGain = ctx.createGain();
    spoolOsc.type = 'sine';
    spoolOsc.frequency.setValueAtTime(1400, now + 0.08);
    spoolOsc.frequency.exponentialRampToValueAtTime(6400, now + 0.98);

    spoolGain.gain.setValueAtTime(0.0001, now + 0.08);
    spoolGain.gain.linearRampToValueAtTime(0.11, now + 0.55);
    spoolGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.08);

    spoolOsc.connect(spoolGain).connect(this.masterGain);
    spoolOsc.start(now + 0.08);
    spoolOsc.stop(now + 1.12);

    // 3. Tire grip chirp & rush as car launches forward at t = 0.45s
    const rushSrc = ctx.createBufferSource();
    rushSrc.buffer = this.noiseBuffer;
    const rushFilter = ctx.createBiquadFilter();
    rushFilter.type = 'bandpass';
    rushFilter.frequency.setValueAtTime(1600, now + 0.44);
    rushFilter.frequency.exponentialRampToValueAtTime(620, now + 1.08);
    rushFilter.Q.value = 1.8;

    const rushGain = ctx.createGain();
    rushGain.gain.setValueAtTime(0.001, now + 0.44);
    rushGain.gain.linearRampToValueAtTime(0.22, now + 0.56);
    rushGain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);

    rushSrc.connect(rushFilter).connect(rushGain).connect(this.masterGain);
    rushSrc.start(now + 0.44);
    rushSrc.stop(now + 1.18);

    // 4. Crisp Blow-Off Valve ("Pssshhh!") right after the car rockets past!
    setTimeout(() => {
      this.triggerBov(0.85);
    }, 960);
  }

  triggerBov(intensity = 0.85) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(4800, now);
    filter.frequency.exponentialRampToValueAtTime(1150, now + 0.36);
    filter.Q.value = 2.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32 * intensity, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    src.connect(filter).connect(gain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.4);
  }

  triggerExhaustPop(intensity = 0.65) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const t = now + i * 0.085;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 280 + Math.random() * 200;
      filter.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.34 * intensity, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
      src.connect(filter).connect(gain).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.095);
    }
  }

  playClick() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.03);
    g.gain.setValueAtTime(0.05, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  // Crisp metallic car door handle unlatch + cabin swing cue
  playDoorLatch() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    [0, 0.075].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(idx === 0 ? 420 : 185, now + offset);
      osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 110 : 62, now + offset + 0.065);
      g.gain.setValueAtTime(idx === 0 ? 0.09 : 0.14, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.07);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.075);
    });
  }

  // Bonnet hood release pop + hydraulic gas-strut lift hiss
  playBonnetOpen() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    // Metallic hood latch pop
    const pop = ctx.createOscillator();
    const popGain = ctx.createGain();
    pop.type = 'triangle';
    pop.frequency.setValueAtTime(290, now);
    pop.frequency.exponentialRampToValueAtTime(78, now + 0.09);
    popGain.gain.setValueAtTime(0.16, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
    pop.connect(popGain).connect(this.masterGain);
    pop.start(now);
    pop.stop(now + 0.1);

    // Hydraulic strut pneumatic rise hiss
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(1400, now + 0.08);
    filt.frequency.exponentialRampToValueAtTime(2600, now + 0.45);
    filt.Q.value = 3.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now + 0.08);
    g.gain.linearRampToValueAtTime(0.09, now + 0.18);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    src.connect(filt).connect(g).connect(this.masterGain);
    src.start(now + 0.08);
    src.stop(now + 0.52);
  }
}

export const audioEngine = new FleetAudioEngine();
