import { Signal } from 'signal-polyfill';
import {
  MUSICAL_WORKS,
  SIGNAL_MODES,
  type MusicalWork,
  type SignalMode,
  type SignalModeId,
  type WorkCategory,
} from '../data/catalog.js';

export type AppearanceMode = 'auto' | 'light' | 'dark';
export type BioViewMode = 'full' | 'deconstructed';

export interface PortfolioStore {
  readonly signalMode: Signal.State<SignalModeId>;
  readonly slidePosition: Signal.State<number>;
  readonly activeCategory: Signal.State<WorkCategory>;
  readonly bioView: Signal.State<BioViewMode>;
  readonly appearance: Signal.State<AppearanceMode>;
  readonly selectedWorkId: Signal.State<string | null>;
  readonly contactOpen: Signal.State<boolean>;
  readonly currentSignal: Signal.Computed<SignalMode>;
  readonly themeName: Signal.Computed<'brass-stompbox' | 'stompbox-overdrive'>;
  readonly filteredWorks: Signal.Computed<readonly MusicalWork[]>;
  readonly selectedWork: Signal.Computed<MusicalWork | null>;
  readonly slideNoteLabel: Signal.Computed<string>;
}

const SLIDE_POSITIONS = [
  '1st · B♭2 (116.5 Hz)',
  '2nd · A2 (110.0 Hz)',
  '3rd · A♭2 (103.8 Hz)',
  '4th · G2 (98.0 Hz)',
  '5th · G♭2 (92.5 Hz)',
  '6th · F2 (87.3 Hz)',
  '7th · E2 (82.4 Hz)',
] as const;

export function createPortfolioStore(): PortfolioStore {
  const signalMode = new Signal.State<SignalModeId>('open-bell');
  const slidePosition = new Signal.State<number>(1);
  const activeCategory = new Signal.State<WorkCategory>('all');
  const bioView = new Signal.State<BioViewMode>('full');
  const appearance = new Signal.State<AppearanceMode>('auto');
  const selectedWorkId = new Signal.State<string | null>(null);
  const contactOpen = new Signal.State<boolean>(false);

  const currentSignal = new Signal.Computed<SignalMode>(() => {
    const id = signalMode.get();
    return SIGNAL_MODES.find((mode) => mode.id === id) ?? SIGNAL_MODES[0];
  });

  const themeName = new Signal.Computed<'brass-stompbox' | 'stompbox-overdrive'>(() =>
    currentSignal.get().overdrive ? 'stompbox-overdrive' : 'brass-stompbox',
  );

  const filteredWorks = new Signal.Computed<readonly MusicalWork[]>(() => {
    const category = activeCategory.get();
    if (category === 'all') {
      return MUSICAL_WORKS;
    }
    return MUSICAL_WORKS.filter((work) => work.categories.includes(category));
  });

  const selectedWork = new Signal.Computed<MusicalWork | null>(() => {
    const id = selectedWorkId.get();
    if (!id) return null;
    return MUSICAL_WORKS.find((work) => work.id === id) ?? null;
  });

  const slideNoteLabel = new Signal.Computed<string>(() => {
    const pos = Math.min(7, Math.max(1, Math.round(slidePosition.get())));
    return SLIDE_POSITIONS[pos - 1];
  });

  return {
    signalMode,
    slidePosition,
    activeCategory,
    bioView,
    appearance,
    selectedWorkId,
    contactOpen,
    currentSignal,
    themeName,
    filteredWorks,
    selectedWork,
    slideNoteLabel,
  };
}
