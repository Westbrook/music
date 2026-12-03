import {
  colorFromHex,
  createThemePair,
  emitThemePairCSS,
  resolveTheme,
  type TokenDocument,
} from '@en-reve/tokens';

const DISPLAY_CONDENSED = [
  'Barlow Condensed',
  'Arial Narrow',
  'Helvetica Neue',
  'system-ui',
  'sans-serif',
];
const BODY_STACK = ['Instrument Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'];
const MONO_STACK = ['JetBrains Mono', 'IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'];

function colorToken(hex: string) {
  return { $type: 'color', $value: colorFromHex(hex) };
}

function fontFamilyToken(stack: readonly string[]) {
  return { $type: 'fontFamily', $value: [...stack] };
}

function dimensionToken(value: number, unit: 'rem' | 'px' = 'px') {
  return { $type: 'dimension', $value: { value, unit } };
}

const SHARED_REID_MILES_GEOMETRY: TokenDocument = {
  font: {
    body: { family: fontFamilyToken(BODY_STACK) },
    ui: { family: fontFamilyToken(BODY_STACK) },
    data: { family: fontFamilyToken(MONO_STACK) },
    metadata: { family: fontFamilyToken(MONO_STACK) },
    code: { family: fontFamilyToken(MONO_STACK) },
    'heading-small': {
      family: fontFamilyToken(DISPLAY_CONDENSED),
      weight: { $type: 'fontWeight', $value: 700 },
    },
    'heading-medium': {
      family: fontFamilyToken(DISPLAY_CONDENSED),
      weight: { $type: 'fontWeight', $value: 800 },
    },
    'heading-large': {
      family: fontFamilyToken(DISPLAY_CONDENSED),
      weight: { $type: 'fontWeight', $value: 800 },
    },
  },
  // Razor-sharp Swiss / Blue Note 12" LP print geometry
  radius: {
    control: dimensionToken(0, 'px'),
    container: dimensionToken(0, 'px'),
    dialog: dimensionToken(2, 'px'),
  },
  component: {
    button: {
      radius: dimensionToken(0, 'px'),
    },
  },
};

// Daylight LP Stock: Warm archival ivory paper + press black + Reid Miles vermilion red
const BLUE_NOTE_LIGHT_SOURCE: TokenDocument = {
  ...SHARED_REID_MILES_GEOMETRY,
  palette: {
    canvas: colorToken('#F7F3EA'),
    surface: colorToken('#FCF9F3'),
    'surface-subtle': colorToken('#EDE7DA'),
    'surface-raised': colorToken('#FFFFFF'),
    text: colorToken('#111214'),
    'text-muted': colorToken('#4D5057'),
    line: colorToken('#111214'),
    boundary: colorToken('#4D5057'),
    accent: colorToken('#BC2209'),
    'on-action': colorToken('#FFFFFF'),
    'foreground-light': colorToken('#FFFFFF'),
    'foreground-dark': colorToken('#111214'),
    selected: colorToken('#F9DDD7'),
    focus: colorToken('#BC2209'),
    'danger-text': colorToken('#B52008'),
    'warning-text': colorToken('#8F4A00'),
    'success-text': colorToken('#126947'),
  },
};

// Midnight Press: Deep ink black + warm ivory paper type + electric vermilion
const BLUE_NOTE_DARK_SOURCE: TokenDocument = {
  ...SHARED_REID_MILES_GEOMETRY,
  palette: {
    canvas: colorToken('#0E0F12'),
    surface: colorToken('#15171C'),
    'surface-subtle': colorToken('#1E2128'),
    'surface-raised': colorToken('#22262E'),
    text: colorToken('#F5F1E8'),
    'text-muted': colorToken('#AEAAA0'),
    line: colorToken('#3A3D45'),
    boundary: colorToken('#787B84'),
    accent: colorToken('#FF6347'),
    'on-action': colorToken('#120907'),
    'foreground-light': colorToken('#FFFFFF'),
    'foreground-dark': colorToken('#120907'),
    selected: colorToken('#381A15'),
    focus: colorToken('#FF7A61'),
    'danger-text': colorToken('#FF856E'),
    'warning-text': colorToken('#FFD17A'),
    'success-text': colorToken('#62DDA8'),
  },
};

// Scoped 'Out to Lunch!' Cyan-Blue theme when guitar pedals are engaged
const CYAN_LIGHT_SOURCE: TokenDocument = {
  ...BLUE_NOTE_LIGHT_SOURCE,
  palette: {
    ...(BLUE_NOTE_LIGHT_SOURCE.palette as Record<string, unknown>),
    canvas: colorToken('#EBF5FA'),
    surface: colorToken('#F4FAFD'),
    'surface-subtle': colorToken('#D7ECF7'),
    accent: colorToken('#006B9F'),
    selected: colorToken('#CBE8F7'),
    focus: colorToken('#006B9F'),
  },
};

const CYAN_DARK_SOURCE: TokenDocument = {
  ...BLUE_NOTE_DARK_SOURCE,
  palette: {
    ...(BLUE_NOTE_DARK_SOURCE.palette as Record<string, unknown>),
    canvas: colorToken('#0A141A'),
    surface: colorToken('#0F1E27'),
    'surface-subtle': colorToken('#162B38'),
    accent: colorToken('#54C4F8'),
    'on-action': colorToken('#06151E'),
    'foreground-dark': colorToken('#06151E'),
    selected: colorToken('#143548'),
    focus: colorToken('#78D1FA'),
  },
};

export const blueNoteSleevePair = createThemePair({
  name: 'blue-note-sleeve',
  light: resolveTheme({
    name: 'blue-note-sleeve-light',
    mode: 'light',
    density: 'comfortable',
    source: BLUE_NOTE_LIGHT_SOURCE,
  }),
  dark: resolveTheme({
    name: 'blue-note-sleeve-dark',
    mode: 'dark',
    density: 'comfortable',
    source: BLUE_NOTE_DARK_SOURCE,
  }),
});

export const blueNoteCyanPair = createThemePair({
  name: 'blue-note-cyan',
  light: resolveTheme({
    name: 'blue-note-cyan-light',
    mode: 'light',
    density: 'comfortable',
    source: CYAN_LIGHT_SOURCE,
  }),
  dark: resolveTheme({
    name: 'blue-note-cyan-dark',
    mode: 'dark',
    density: 'comfortable',
    source: CYAN_DARK_SOURCE,
  }),
});

export function emitPortfolioThemesCSS(): string {
  const banner = [
    '/*',
    ' * Generated from packages/theme/src/blue-note-sleeve.ts via @en-reve/tokens.',
    ' * Inspired by Reid Miles Blue Note sleeves (Out to Lunch!, Cafe Bohemia, Unity, Destination... Out!).',
    ' * Do not edit directly; run `npm run build:theme`.',
    ' */',
  ].join('\n');

  return `${banner}\n\n${emitThemePairCSS(blueNoteSleevePair)}\n\n${emitThemePairCSS(blueNoteCyanPair)}\n`;
}
