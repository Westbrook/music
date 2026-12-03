import type { SignalModeId } from '../data/catalog.js';

const POSITION_FREQUENCIES = [116.54, 110.0, 103.83, 98.0, 92.5, 87.31, 82.41] as const;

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
 * Browser-only opt-in Web Audio trombone & mute/pedal synthesizer.
 * Safe to import during SSR: never touches window/AudioContext at module load.
 */
export class TromboneSynth {
  private ctx: AudioContext | null = null;
  private activeStopTimer: number | null = null;
  private activeNodes: AudioNode[] = [];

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
  }

  public playTestTone(
    mode: SignalModeId,
    slidePosition: number,
    onDone?: () => void,
  ): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.stop();

    const now = ctx.currentTime;
    const duration = mode === 'fuzz-delay' ? 1.35 : 0.95;
    const idx = Math.min(7, Math.max(1, Math.round(slidePosition))) - 1;
    const baseFreq = POSITION_FREQUENCIES[idx];

    // Brass source: rich sawtooth + upper brass harmonic triangle
    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(baseFreq * 0.96, now);
    osc1.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.08);
    // Playful trombone slide scoop at the tail
    osc1.frequency.setValueAtTime(baseFreq, now + 0.55);
    osc1.frequency.exponentialRampToValueAtTime(baseFreq * 1.122, now + 0.78);

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(baseFreq * 2, now);
    osc2.frequency.setValueAtTime(baseFreq * 2, now + 0.55);
    osc2.frequency.exponentialRampToValueAtTime(baseFreq * 2 * 1.122, now + 0.78);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.35, now);

    // Brass lip-envelope & warmth filter
    const brassFilter = ctx.createBiquadFilter();
    brassFilter.type = 'lowpass';
    brassFilter.frequency.setValueAtTime(340, now);
    brassFilter.frequency.exponentialRampToValueAtTime(1450, now + 0.14);
    brassFilter.frequency.exponentialRampToValueAtTime(980, now + duration);
    brassFilter.Q.setValueAtTime(2.2, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.26, now + 0.06);
    env.gain.setValueAtTime(0.22, now + 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(brassFilter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(brassFilter);
    brassFilter.connect(env);

    const nodes: AudioNode[] = [osc1, osc2, osc2Gain, brassFilter, env];
    let tail: AudioNode = env;

    if (mode === 'harmon') {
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
    } else if (mode === 'plunger') {
      const wah = ctx.createBiquadFilter();
      wah.type = 'bandpass';
      wah.Q.setValueAtTime(3.2, now);
      wah.frequency.setValueAtTime(380, now);
      wah.frequency.exponentialRampToValueAtTime(1550, now + 0.24);
      wah.frequency.exponentialRampToValueAtTime(420, now + 0.52);
      wah.frequency.exponentialRampToValueAtTime(1400, now + 0.78);

      tail.connect(wah);
      tail = wah;
      nodes.push(wah);
    } else if (mode === 'fuzz-delay') {
      const shaper = ctx.createWaveShaper();
      shaper.curve = makeDistortionCurve(85);
      shaper.oversample = '2x';

      const postTone = ctx.createBiquadFilter();
      postTone.type = 'lowpass';
      postTone.frequency.setValueAtTime(2400, now);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.5, now);

      const delay = ctx.createDelay(0.6);
      delay.delayTime.setValueAtTime(0.26, now);

      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.36, now);

      const mix = ctx.createGain();
      mix.gain.setValueAtTime(0.7, now);

      tail.connect(shaper);
      shaper.connect(postTone);
      postTone.connect(mix);
      postTone.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wetGain);
      wetGain.connect(mix);

      tail = mix;
      nodes.push(shaper, postTone, wetGain, delay, feedback, mix);
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.85, now);
    tail.connect(master);
    master.connect(ctx.destination);
    nodes.push(master);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);

    this.activeNodes = nodes;

    if (typeof window !== 'undefined') {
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
