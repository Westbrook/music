import type { MuteId, PedalId } from '../data/catalog.js';

const POSITION_FREQUENCIES = [233.08, 220.0, 207.65, 196.0, 185.0, 174.61, 164.81] as const;

function makeDistortionCurve(amount: number): Float32Array<ArrayBuffer> {
  const samples = 512;
  const curve = new Float32Array(new ArrayBuffer(samples * 4));
  const deg = Math.PI / 180;
  for (let i = 0; i < samples; i += 1) {
    const x = (i * 2) / samples - 1;
    curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
  }
  return curve;
}

/**
 * Browser-only opt-in Web Audio King 2B trombone + mute + pedal DSP synthesizer.
 * Safe to import during SSR: never touches window/AudioContext at module load.
 */
export class TromboneSynth {
  private ctx: AudioContext | null = null;
  private activeStopTimer: number | null = null;
  private activeNodes: AudioNode[] = [];
  private activeOsc1: OscillatorNode | null = null;
  private activeOsc2: OscillatorNode | null = null;
  private activeAnalyser: AnalyserNode | null = null;
  private sustaining = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public stop(): void {
    if (this.activeStopTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.activeStopTimer);
      this.activeStopTimer = null;
    }
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes.
      }
    }
    this.activeNodes = [];
    this.activeOsc1 = null;
    this.activeOsc2 = null;
    this.activeAnalyser = null;
    this.sustaining = false;
  }

  public getTimeDomainData(target: Uint8Array<ArrayBuffer>): boolean {
    if (!this.activeAnalyser) return false;
    this.activeAnalyser.getByteTimeDomainData(target);
    return true;
  }

  public setSlidePosition(slidePosition: number): void {
    if (!this.sustaining || !this.ctx || !this.activeOsc1 || !this.activeOsc2) return;
    const idx = Math.min(7, Math.max(1, Math.round(slidePosition))) - 1;
    const targetFreq = POSITION_FREQUENCIES[idx];
    const now = this.ctx.currentTime;
    try {
      this.activeOsc1.frequency.cancelScheduledValues(now);
      this.activeOsc1.frequency.setValueAtTime(this.activeOsc1.frequency.value, now);
      this.activeOsc1.frequency.exponentialRampToValueAtTime(targetFreq, now + 0.065);

      this.activeOsc2.frequency.cancelScheduledValues(now);
      this.activeOsc2.frequency.setValueAtTime(this.activeOsc2.frequency.value, now);
      this.activeOsc2.frequency.exponentialRampToValueAtTime(targetFreq * 2, now + 0.065);
    } catch {
      // Ignore scheduling race if oscillator stopped concurrently.
    }
  }

  public playTestTone(
    mute: MuteId,
    pedal: PedalId,
    slidePosition: number,
    onDone?: () => void,
  ): boolean {
    return this.startTone(mute, pedal, slidePosition, false, onDone);
  }

  public startSustainedTone(
    mute: MuteId,
    pedal: PedalId,
    slidePosition: number,
  ): boolean {
    return this.startTone(mute, pedal, slidePosition, true);
  }

  private startTone(
    mute: MuteId,
    pedal: PedalId,
    slidePosition: number,
    sustain: boolean,
    onDone?: () => void,
  ): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.stop();

    const now = ctx.currentTime;
    const duration = pedal === 'bypass' ? 0.95 : 1.45;
    const idx = Math.min(7, Math.max(1, Math.round(slidePosition))) - 1;
    const baseFreq = POSITION_FREQUENCIES[idx];

    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(baseFreq * 0.96, now);
    osc1.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.08);
    if (!sustain) {
      osc1.frequency.setValueAtTime(baseFreq, now + 0.55);
      osc1.frequency.exponentialRampToValueAtTime(baseFreq * 1.122, now + 0.78);
    }

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(baseFreq * 2, now);
    if (!sustain) {
      osc2.frequency.setValueAtTime(baseFreq * 2, now + 0.55);
      osc2.frequency.exponentialRampToValueAtTime(baseFreq * 2 * 1.122, now + 0.78);
    }

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.35, now);

    const brassFilter = ctx.createBiquadFilter();
    brassFilter.type = 'lowpass';
    brassFilter.frequency.setValueAtTime(340, now);
    brassFilter.frequency.exponentialRampToValueAtTime(1500, now + 0.14);
    if (!sustain) {
      brassFilter.frequency.exponentialRampToValueAtTime(980, now + duration);
    } else {
      brassFilter.frequency.exponentialRampToValueAtTime(1150, now + 0.35);
    }
    brassFilter.Q.setValueAtTime(2.2, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.06);
    if (!sustain) {
      env.gain.setValueAtTime(0.22, now + 0.65);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    }

    osc1.connect(brassFilter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(brassFilter);
    brassFilter.connect(env);

    const nodes: AudioNode[] = [osc1, osc2, osc2Gain, brassFilter, env];
    let tail: AudioNode = env;

    // Stage 1: Mute acoustics
    if (mute === 'harmon') {
      const nasal = ctx.createBiquadFilter();
      nasal.type = 'bandpass';
      nasal.frequency.setValueAtTime(1450, now);
      nasal.Q.setValueAtTime(4.2, now);

      const shimmer = ctx.createBiquadFilter();
      shimmer.type = 'peaking';
      shimmer.frequency.setValueAtTime(2800, now);
      shimmer.gain.setValueAtTime(9, now);

      tail.connect(nasal);
      nasal.connect(shimmer);
      tail = shimmer;
      nodes.push(nasal, shimmer);
    } else if (mute === 'plunger') {
      const wah = ctx.createBiquadFilter();
      wah.type = 'bandpass';
      wah.Q.setValueAtTime(3.2, now);
      if (sustain) {
        wah.frequency.setValueAtTime(900, now);
        const wahLfo = ctx.createOscillator();
        wahLfo.type = 'sine';
        wahLfo.frequency.setValueAtTime(1.4, now);
        const wahDepth = ctx.createGain();
        wahDepth.gain.setValueAtTime(480, now);
        wahLfo.connect(wahDepth);
        wahDepth.connect(wah.frequency);
        wahLfo.start(now);
        nodes.push(wahLfo, wahDepth);
      } else {
        wah.frequency.setValueAtTime(380, now);
        wah.frequency.exponentialRampToValueAtTime(1550, now + 0.24);
        wah.frequency.exponentialRampToValueAtTime(420, now + 0.52);
        wah.frequency.exponentialRampToValueAtTime(1400, now + 0.78);
      }

      tail.connect(wah);
      tail = wah;
      nodes.push(wah);
    } else if (mute === 'cd-r') {
      const combDelay = ctx.createDelay(0.05);
      combDelay.delayTime.setValueAtTime(0.0045, now);
      const combGain = ctx.createGain();
      combGain.gain.setValueAtTime(0.65, now);
      const highShelf = ctx.createBiquadFilter();
      highShelf.type = 'highpass';
      highShelf.frequency.setValueAtTime(750, now);
      const combMix = ctx.createGain();
      combMix.gain.setValueAtTime(0.85, now);

      tail.connect(highShelf);
      highShelf.connect(combMix);
      highShelf.connect(combDelay);
      combDelay.connect(combGain);
      combGain.connect(combMix);
      tail = combMix;
      nodes.push(combDelay, combGain, highShelf, combMix);
    } else if (mute === 'chicago-stinger') {
      const bite = ctx.createBiquadFilter();
      bite.type = 'peaking';
      bite.frequency.setValueAtTime(1950, now);
      bite.Q.setValueAtTime(3.0, now);
      bite.gain.setValueAtTime(10, now);

      const tightLow = ctx.createBiquadFilter();
      tightLow.type = 'highpass';
      tightLow.frequency.setValueAtTime(240, now);

      tail.connect(tightLow);
      tightLow.connect(bite);
      tail = bite;
      nodes.push(tightLow, bite);
    }

    // Stage 2: Guitar pedals
    if (pedal === 'boss-me-50') {
      const shaper = ctx.createWaveShaper();
      shaper.curve = makeDistortionCurve(70);
      shaper.oversample = '2x';

      const postTone = ctx.createBiquadFilter();
      postTone.type = 'lowpass';
      postTone.frequency.setValueAtTime(2400, now);

      const delay = ctx.createDelay(0.6);
      delay.delayTime.setValueAtTime(0.24, now);
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.32, now);
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.45, now);
      const mix = ctx.createGain();
      mix.gain.setValueAtTime(0.75, now);

      tail.connect(shaper);
      shaper.connect(postTone);
      postTone.connect(mix);
      postTone.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      wet.connect(mix);

      tail = mix;
      nodes.push(shaper, postTone, delay, feedback, wet, mix);
    } else if (pedal === 'particle-1') {
      const chopGain = ctx.createGain();
      const lfo = ctx.createOscillator();
      lfo.type = 'square';
      lfo.frequency.setValueAtTime(11.5, now);
      const lfoDepth = ctx.createGain();
      lfoDepth.gain.setValueAtTime(0.45, now);
      chopGain.gain.setValueAtTime(0.55, now);
      lfo.connect(lfoDepth);
      lfoDepth.connect(chopGain.gain);

      const delay = ctx.createDelay(0.8);
      delay.delayTime.setValueAtTime(0.145, now);
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.52, now);
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.6, now);
      const mix = ctx.createGain();
      mix.gain.setValueAtTime(0.8, now);

      tail.connect(chopGain);
      chopGain.connect(mix);
      chopGain.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      wet.connect(mix);

      lfo.start(now);
      if (!sustain) {
        lfo.stop(now + duration + 0.05);
      }
      tail = mix;
      nodes.push(chopGain, lfo, lfoDepth, delay, feedback, wet, mix);
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.85, now);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.72;
    tail.connect(master);
    master.connect(analyser);
    analyser.connect(ctx.destination);
    nodes.push(master, analyser);
    this.activeAnalyser = analyser;

    osc1.start(now);
    osc2.start(now);
    if (!sustain) {
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    }

    this.activeNodes = nodes;
    this.activeOsc1 = osc1;
    this.activeOsc2 = osc2;
    this.sustaining = sustain;

    if (!sustain && typeof window !== 'undefined') {
      this.activeStopTimer = window.setTimeout(() => {
        this.stop();
        onDone?.();
      }, (duration + 0.15) * 1000);
    }

    return true;
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
