import {
  colorFromHex,
  createThemePair,
  emitThemePairCSS,
  resolveTheme,
  type TokenDocument,
} from '@en-reve/tokens';

const DISPLAY_STACK = ['Space Grotesk', 'Helvetica Neue', 'Arial', 'system-ui', 'sans-serif'];
const BODY_STACK = ['Instrument Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'];
const MONO_STACK = ['JetBrains Mono', 'IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'];

function colorToken(hex: string) {
  return { $type: 'color', $value: colorFromHex(hex) };
}

function fontFamilyToken(stack: readonly string[]) {
  return { $type: 'fontFamily', $value: [...stack] };
}

function dimensionToken(value: number, unit: 'rem' | 'px' = 'rem') {
  return { $type: 'dimension', $value: { value, unit } };
}

const SHARED_BLUE_NOTE_GEOMETRY: TokenDocument = {
  font: {
    body: { family: fontFamilyToken(BODY_STACK) },
    ui: { family: fontFamilyToken(BODY_STACK) },
    data: { family: fontFamilyToken(MONO_STACK) },
    metadata: { family: fontFamilyToken(MONO_STACK) },
    code: { family: fontFamilyToken(MONO_STACK) },
    'heading-small': {
      family: fontFamilyToken(DISPLAY_STACK),
      weight: { $type: 'fontWeight', $value: 700 },
    },
    'heading-medium': {
      family: fontFamilyToken(DISPLAY_STACK),
      weight: { $type: 'fontWeight', $value: 700 },
    },
    'heading-large': {
      family: fontFamilyToken(DISPLAY_STACK),
      weight: { $type: 'fontWeight', $value: 700 },
    },
  },
  // Crisp modernist LP sleeve corners
  radius: {
    control: dimensionToken(0.25, 'rem'),
    container: dimensionToken(0.375, 'rem'),
    dialog: dimensionToken(0.5, 'rem'),
  },
  component: {
    button: {
      radius: dimensionToken(0.25, 'rem'),
    },
  },
};

const BLUE_NOTE_LIGHT_SOURCE: TokenDocument = {
  ...SHARED_BLUE_NOTE_GEOMETRY,
  palette: {
    canvas: colorToken('#F4EFE4'),
    surface: colorToken('#FBF8F1'),
    'surface-subtle': colorToken('#E7E0D1'),
    'surface-raised': colorToken('#FFFFFF'),
    text: colorToken('#101318'),
    'text-muted': colorToken('#4A5260'),
    line: colorToken('#CFC7B8'),
    boundary: colorToken('#6E7786'),
    accent: colorToken('#1455B0'),
    'on-action': colorToken('#FFFFFF'),
    'foreground-light': colorToken('#FFFFFF'),
    'foreground-dark': colorToken('#101318'),
    selected: colorToken('#DCE8FA'),
    focus: colorToken('#1455B0'),
    'danger-text': colorToken('#C2351A'),
    'warning-text': colorToken('#8F4E00'),
    'success-text': colorToken('#156A4A'),
  },
};

const BLUE_NOTE_DARK_SOURCE: TokenDocument = {
  ...SHARED_BLUE_NOTE_GEOMETRY,
  palette: {
    canvas: colorToken('#0D1118'),
    surface: colorToken('#141B26'),
    'surface-subtle': colorToken('#1C2534'),
    'surface-raised': colorToken('#1F2A3B'),
    text: colorToken('#F4EFE4'),
    'text-muted': colorToken('#A7B2C4'),
    line: colorToken('#2D394C'),
    boundary: colorToken('#6A7992'),
    accent: colorToken('#69ACFF'),
    'on-action': colorToken('#08162B'),
    'foreground-light': colorToken('#FFFFFF'),
    'foreground-dark': colorToken('#08162B'),
    selected: colorToken('#1B3152'),
    focus: colorToken('#7FB9FF'),
    'danger-text': colorToken('#FF8368'),
    'warning-text': colorToken('#FFD17A'),
    'success-text': colorToken('#62DDA8'),
  },
};

const OVERDRIVE_LIGHT_SOURCE: TokenDocument = {
  ...BLUE_NOTE_LIGHT_SOURCE,
  palette: {
    ...(BLUE_NOTE_LIGHT_SOURCE.palette as Record<string, unknown>),
    canvas: colorToken('#F8ECE7'),
    surface: colorToken('#FFF7F4'),
    'surface-subtle': colorToken('#F0DAD1'),
    accent: colorToken('#C2351A'),
    selected: colorToken('#F9DDD4'),
    focus: colorToken('#C2351A'),
  },
};

const OVERDRIVE_DARK_SOURCE: TokenDocument = {
  ...BLUE_NOTE_DARK_SOURCE,
  palette: {
    ...(BLUE_NOTE_DARK_SOURCE.palette as Record<string, unknown>),
    canvas: colorToken('#17100E'),
    surface: colorToken('#221714'),
    'surface-subtle': colorToken('#2E1E1A'),
    accent: colorToken('#FF7B5C'),
    'on-action': colorToken('#1A0C08'),
    'foreground-dark': colorToken('#1A0C08'),
    selected: colorToken('#3E2017'),
    focus: colorToken('#FF9378'),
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

export const blueNoteOverdrivePair = createThemePair({
  name: 'blue-note-overdrive',
  light: resolveTheme({
    name: 'blue-note-overdrive-light',
    mode: 'light',
    density: 'comfortable',
    source: OVERDRIVE_LIGHT_SOURCE,
  }),
  dark: resolveTheme({
    name: 'blue-note-overdrive-dark',
    mode: 'dark',
    density: 'comfortable',
    source: OVERDRIVE_DARK_SOURCE,
  }),
});

export function emitPortfolioThemesCSS(): string {
  const banner = [
    '/*',
    ' * Generated from packages/theme/src/blue-note-sleeve.ts via @en-reve/tokens.',
    ' * Do not edit directly; run `npm run build:theme`.',
    ' */',
  ].join('\n');

  return `${banner}\n\n${emitThemePairCSS(blueNoteSleevePair)}\n\n${emitThemePairCSS(blueNoteOverdrivePair)}\n`;
}
