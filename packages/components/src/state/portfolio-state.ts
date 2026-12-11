import { Signal } from 'signal-polyfill';
import {
  MUTE_SPECS,
  MUSICAL_WORKS,
  PEDAL_SPECS,
  type MuteId,
  type MuteSpec,
  type MusicalWork,
  type PedalId,
  type PedalSpec,
  type WorkCategory,
} from '../data/catalog.js';

export type AppearanceMode = 'auto' | 'light' | 'dark';
export type BioViewMode = 'full' | 'deconstructed';
export type MoodId = 'vermilion' | 'cyan' | 'cobalt' | 'ochre' | 'emerald' | 'indigo';

export interface MoodOption {
  readonly id: MoodId;
  readonly themeName: string;
  readonly label: string;
  readonly swatchHex: string;
}

export const MOOD_OPTIONS: readonly MoodOption[] = [
  { id: 'vermilion', themeName: 'blue-note-sleeve', label: 'Vermilion', swatchHex: '#BC2209' },
  { id: 'cyan', themeName: 'blue-note-cyan', label: 'Cyan', swatchHex: '#006B9F' },
  { id: 'cobalt', themeName: 'blue-note-cobalt', label: 'Cobalt', swatchHex: '#1E4DB7' },
  { id: 'ochre', themeName: 'blue-note-ochre', label: 'Ochre', swatchHex: '#9A5200' },
  { id: 'emerald', themeName: 'blue-note-emerald', label: 'Emerald', swatchHex: '#0F6B4E' },
  { id: 'indigo', themeName: 'blue-note-indigo', label: 'Indigo', swatchHex: '#243B6B' },
] as const;

export interface PortfolioStore {
  readonly muteId: Signal.State<MuteId>;
  readonly pedalId: Signal.State<PedalId>;
  readonly slidePosition: Signal.State<number>;
  readonly activeCategory: Signal.State<WorkCategory>;
  readonly bioView: Signal.State<BioViewMode>;
  readonly appearance: Signal.State<AppearanceMode>;
  readonly mood: Signal.State<MoodId>;
  readonly selectedWorkId: Signal.State<string | null>;
  readonly contactOpen: Signal.State<boolean>;
  readonly currentMute: Signal.Computed<MuteSpec>;
  readonly currentPedal: Signal.Computed<PedalSpec>;
  readonly moodThemeName: Signal.Computed<string>;
  readonly themeName: Signal.Computed<'blue-note-sleeve' | 'blue-note-cyan'>;
  readonly filteredWorks: Signal.Computed<readonly MusicalWork[]>;
  readonly selectedWork: Signal.Computed<MusicalWork | null>;
  readonly slideNoteLabel: Signal.Computed<string>;
}

const SLIDE_POSITIONS = [
  '1st · B♭3 (233.1 Hz)',
  '2nd · A3 (220.0 Hz)',
  '3rd · A♭3 (207.7 Hz)',
  '4th · G3 (196.0 Hz)',
  '5th · G♭3 (185.0 Hz)',
  '6th · F3 (174.6 Hz)',
  '7th · E3 (164.8 Hz)',
] as const;

export function createPortfolioStore(): PortfolioStore {
  const muteId = new Signal.State<MuteId>('open-bell');
  const pedalId = new Signal.State<PedalId>('bypass');
  const slidePosition = new Signal.State<number>(1);
  const activeCategory = new Signal.State<WorkCategory>('all');
  const bioView = new Signal.State<BioViewMode>('full');
  const appearance = new Signal.State<AppearanceMode>('auto');
  const mood = new Signal.State<MoodId>('vermilion');
  const selectedWorkId = new Signal.State<string | null>(MUSICAL_WORKS[0]?.id ?? null);
  const contactOpen = new Signal.State<boolean>(false);

  const currentMute = new Signal.Computed<MuteSpec>(() => {
    const id = muteId.get();
    return MUTE_SPECS.find((m) => m.id === id) ?? MUTE_SPECS[0];
  });

  const currentPedal = new Signal.Computed<PedalSpec>(() => {
    const id = pedalId.get();
    return PEDAL_SPECS.find((p) => p.id === id) ?? PEDAL_SPECS[0];
  });

  const moodThemeName = new Signal.Computed<string>(() => {
    const id = mood.get();
    return MOOD_OPTIONS.find((m) => m.id === id)?.themeName ?? 'blue-note-sleeve';
  });

  const themeName = new Signal.Computed<'blue-note-sleeve' | 'blue-note-cyan'>(() =>
    currentPedal.get().overdrive ? 'blue-note-cyan' : 'blue-note-sleeve',
  );

  const filteredWorks = new Signal.Computed<readonly MusicalWork[]>(() => {
    const category = activeCategory.get();
    if (category === 'all') {
      return MUSICAL_WORKS;
    }
    return MUSICAL_WORKS.filter((work) => work.categories.includes(category));
  });

  const selectedWork = new Signal.Computed<MusicalWork | null>(() => {
    const works = filteredWorks.get();
    if (works.length === 0) return null;
    const id = selectedWorkId.get();
    return works.find((work) => work.id === id) ?? works[0];
  });

  const slideNoteLabel = new Signal.Computed<string>(() => {
    const pos = Math.min(7, Math.max(1, Math.round(slidePosition.get())));
    return SLIDE_POSITIONS[pos - 1];
  });

  return {
    muteId,
    pedalId,
    slidePosition,
    activeCategory,
    bioView,
    appearance,
    mood,
    selectedWorkId,
    contactOpen,
    currentMute,
    currentPedal,
    moodThemeName,
    themeName,
    filteredWorks,
    selectedWork,
    slideNoteLabel,
  };
}
