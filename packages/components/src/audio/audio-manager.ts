import { Signal } from 'signal-polyfill';
import type { AudioClipRef, MuteId, PedalId } from '../data/catalog.js';
import { TromboneSynth } from './trombone-synth.js';

export interface ActiveTrack {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly kind: 'clip' | 'synth';
  readonly src?: string;
}

export interface AudioSnapshot {
  readonly activeTrack: ActiveTrack | null;
  readonly isPlaying: boolean;
  readonly synthSustained: boolean;
  readonly currentTime: number;
  readonly duration: number;
  readonly error: string;
}

interface SynthParams {
  mute: MuteId;
  pedal: PedalId;
  slidePosition: number;
  subtitle: string;
  sustained: boolean;
}

type Listener = () => void;

/**
 * Central, SSR-safe audio coordinator ensuring only one audio source
 * (live recording clip OR Web Audio synth test tone) plays at a time.
 */
export class CentralAudioManager {
  public readonly activeTrack = new Signal.State<ActiveTrack | null>(null);
  public readonly isPlaying = new Signal.State<boolean>(false);
  public readonly synthSustained = new Signal.State<boolean>(false);
  public readonly currentTime = new Signal.State<number>(0);
  public readonly duration = new Signal.State<number>(0);
  public readonly error = new Signal.State<string>('');

  public readonly snapshot = new Signal.Computed<AudioSnapshot>(() => ({
    activeTrack: this.activeTrack.get(),
    isPlaying: this.isPlaying.get(),
    synthSustained: this.synthSustained.get(),
    currentTime: this.currentTime.get(),
    duration: this.duration.get(),
    error: this.error.get(),
  }));

  private audioEl: HTMLAudioElement | null = null;
  private synth: TromboneSynth | null = null;
  private lastSynthParams: SynthParams | null = null;
  private readonly listeners = new Set<Listener>();

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }

  private ensureAudioEl(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!this.audioEl) {
      const el = new Audio();
      el.preload = 'metadata';
      el.addEventListener('timeupdate', () => {
        this.currentTime.set(el.currentTime || 0);
        this.notify();
      });
      el.addEventListener('loadedmetadata', () => {
        this.duration.set(Number.isFinite(el.duration) ? el.duration : 0);
        this.notify();
      });
      el.addEventListener('ended', () => {
        this.isPlaying.set(false);
        this.currentTime.set(0);
        this.notify();
      });
      el.addEventListener('pause', () => {
        if (this.activeTrack.get()?.kind === 'clip') {
          this.isPlaying.set(false);
          this.notify();
        }
      });
      el.addEventListener('play', () => {
        if (this.activeTrack.get()?.kind === 'clip') {
          this.isPlaying.set(true);
          this.error.set('');
          this.notify();
        }
      });
      el.addEventListener('error', () => {
        if (this.activeTrack.get()?.kind === 'clip') {
          this.isPlaying.set(false);
          this.error.set('Audio stream unavailable in this browser — use the MP3 link.');
          this.notify();
        }
      });
      this.audioEl = el;
    }
    return this.audioEl;
  }

  private pauseClipOnly(): void {
    if (this.audioEl && !this.audioEl.paused) {
      this.audioEl.pause();
    }
  }

  private stopSynthOnly(): void {
    this.synth?.stop();
  }

  public async playClip(clip: AudioClipRef): Promise<void> {
    this.error.set('');
    const current = this.activeTrack.get();

    // Toggle pause/resume if clicking the already-active clip
    if (current?.id === clip.id && current.kind === 'clip') {
      const el = this.ensureAudioEl();
      if (!el) return;
      if (this.isPlaying.get()) {
        el.pause();
        this.isPlaying.set(false);
        this.notify();
      } else {
        this.stopSynthOnly();
        try {
          await el.play();
          this.isPlaying.set(true);
        } catch {
          this.isPlaying.set(false);
          this.error.set('Playback blocked — use the direct MP3 link.');
        }
        this.notify();
      }
      return;
    }

    // Stop any previous audio (synth or previous clip)
    this.stopSynthOnly();
    this.pauseClipOnly();

    this.activeTrack.set({
      id: clip.id,
      title: clip.title,
      subtitle: `${clip.ensemble} · ${clip.date} · ${clip.venue}`,
      kind: 'clip',
      src: clip.src,
    });
    this.currentTime.set(0);
    this.duration.set(0);
    this.notify();

    const el = this.ensureAudioEl();
    if (!el) return;

    el.src = clip.src;
    el.currentTime = 0;
    try {
      await el.play();
      this.isPlaying.set(true);
    } catch {
      this.isPlaying.set(false);
      this.error.set('Playback blocked or unavailable — use the direct MP3 link.');
    }
    this.notify();
  }

  public playSynth(
    mute: MuteId,
    pedal: PedalId,
    slidePosition: number,
    subtitle: string,
  ): boolean {
    const current = this.activeTrack.get();
    if (current?.kind === 'synth' && this.isPlaying.get() && !this.synthSustained.get()) {
      this.stop();
      return false;
    }

    // Pause any previously playing recording clip!
    this.pauseClipOnly();
    this.error.set('');

    if (!this.synth) {
      this.synth = new TromboneSynth();
    }

    this.lastSynthParams = { mute, pedal, slidePosition, subtitle, sustained: false };
    this.synthSustained.set(false);
    this.activeTrack.set({
      id: `synth-${mute}-${pedal}-${slidePosition}`,
      title: 'King 2B Test Tone',
      subtitle,
      kind: 'synth',
    });
    this.currentTime.set(0);
    this.duration.set(0);

    const started = this.synth.playTestTone(mute, pedal, slidePosition, () => {
      if (this.activeTrack.get()?.kind === 'synth' && !this.synthSustained.get()) {
        this.isPlaying.set(false);
        this.notify();
      }
    });
    this.isPlaying.set(started);
    this.notify();
    return started;
  }

  public toggleHoldSynth(
    mute: MuteId,
    pedal: PedalId,
    slidePosition: number,
    subtitle: string,
  ): boolean {
    const current = this.activeTrack.get();
    if (current?.kind === 'synth' && this.isPlaying.get() && this.synthSustained.get()) {
      this.stop();
      return false;
    }

    this.pauseClipOnly();
    this.error.set('');

    if (!this.synth) {
      this.synth = new TromboneSynth();
    }

    this.lastSynthParams = { mute, pedal, slidePosition, subtitle, sustained: true };
    this.activeTrack.set({
      id: `synth-hold-${mute}-${pedal}-${slidePosition}`,
      title: 'King 2B Held Tone',
      subtitle,
      kind: 'synth',
    });
    this.currentTime.set(0);
    this.duration.set(0);

    const started = this.synth.startSustainedTone(mute, pedal, slidePosition);
    this.synthSustained.set(started);
    this.isPlaying.set(started);
    this.notify();
    return started;
  }

  public updateSynthSlide(slidePosition: number, subtitle: string): void {
    if (!this.synthSustained.get() || !this.isPlaying.get()) return;
    this.synth?.setSlidePosition(slidePosition);
    if (this.lastSynthParams) {
      this.lastSynthParams = { ...this.lastSynthParams, slidePosition, subtitle };
    }
    const current = this.activeTrack.get();
    if (current?.kind === 'synth') {
      this.activeTrack.set({ ...current, subtitle });
      this.notify();
    }
  }

  public refreshHeldSynth(
    mute: MuteId,
    pedal: PedalId,
    slidePosition: number,
    subtitle: string,
  ): void {
    if (!this.synthSustained.get() || !this.isPlaying.get()) return;
    if (!this.synth) {
      this.synth = new TromboneSynth();
    }
    this.lastSynthParams = { mute, pedal, slidePosition, subtitle, sustained: true };
    this.activeTrack.set({
      id: `synth-hold-${mute}-${pedal}-${slidePosition}`,
      title: 'King 2B Held Tone',
      subtitle,
      kind: 'synth',
    });
    const started = this.synth.startSustainedTone(mute, pedal, slidePosition);
    this.synthSustained.set(started);
    this.isPlaying.set(started);
    this.notify();
  }

  public async togglePlayPause(): Promise<void> {
    const current = this.activeTrack.get();
    if (!current) return;
    if (current.kind === 'synth') {
      if (this.isPlaying.get()) {
        this.stop();
      } else if (this.lastSynthParams) {
        const { mute, pedal, slidePosition, subtitle, sustained } = this.lastSynthParams;
        if (sustained) {
          this.toggleHoldSynth(mute, pedal, slidePosition, subtitle);
        } else {
          this.playSynth(mute, pedal, slidePosition, subtitle);
        }
      }
      return;
    }
    const el = this.ensureAudioEl();
    if (!el) return;
    if (this.isPlaying.get()) {
      el.pause();
      this.isPlaying.set(false);
    } else {
      this.stopSynthOnly();
      try {
        await el.play();
        this.isPlaying.set(true);
      } catch {
        this.isPlaying.set(false);
        this.error.set('Playback blocked — use the direct MP3 link.');
      }
    }
    this.notify();
  }

  public seek(seconds: number): void {
    const current = this.activeTrack.get();
    if (!current || current.kind !== 'clip' || !this.audioEl) return;
    const dur = this.duration.get();
    const clamped = Math.max(0, dur > 0 ? Math.min(dur, seconds) : seconds);
    this.audioEl.currentTime = clamped;
    this.currentTime.set(clamped);
    this.notify();
  }

  public stop(): void {
    this.stopSynthOnly();
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
    }
    this.synthSustained.set(false);
    this.isPlaying.set(false);
    this.currentTime.set(0);
    this.notify();
  }

  public readSynthWaveform(target: Uint8Array<ArrayBuffer>): boolean {
    if (!this.isPlaying.get() || this.activeTrack.get()?.kind !== 'synth') return false;
    return this.synth?.getTimeDomainData(target) ?? false;
  }

  public dispose(): void {
    this.stop();
    this.synth?.dispose();
    this.synth = null;
  }
}

export function createAudioManager(): CentralAudioManager {
  return new CentralAudioManager();
}
