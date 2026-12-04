import {
  colorFromHex,
  createThemePair,
  emitThemePairCSS,
  resolveTheme,
  type TokenDocument,
} from '@en-reve/tokens';

const DISPLAY_STACK = ['Space Grotesk', 'Avenir Next', 'Segoe UI', 'system-ui', 'sans-serif'];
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

const SHARED_TYPOGRAPHY_AND_GEOMETRY: TokenDocument = {
  font: {
    body: { family: fontFamilyToken(BODY_STACK) },
    ui: { family: fontFamilyToken(BODY_STACK) },
    data: { family: fontFamilyToken(MONO_STACK) },
    metadata: { family: fontFamilyToken(MONO_STACK) },
    code: { family: fontFamilyToken(MONO_STACK) },
    'heading-small': {
      family: fontFamilyToken(DISPLAY_STACK),
      weight: { $type: 'fontWeight', $value: 600 },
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
  radius: {
    control: dimensionToken(0.375, 'rem'),
    container: dimensionToken(0.75, 'rem'),
    dialog: dimensionToken(0.875, 'rem'),
  },
  component: {
    button: {
      radius: dimensionToken(0.375, 'rem'),
    },
  },
};

const BRASS_LIGHT_SOURCE: TokenDocument = {
  ...SHARED_TYPOGRAPHY_AND_GEOMETRY,
  palette: {
    canvas: colorToken('#F5EFE4'),
    surface: colorToken('#FCF9F2'),
    'surface-subtle': colorToken('#EAE1D1'),
    'surface-raised': colorToken('#FFFFFF'),
    text: colorToken('#1B1713'),
    'text-muted': colorToken('#595045'),
    line: colorToken('#D7CCB9'),
    boundary: colorToken('#7C705F'),
    accent: colorToken('#8C5308'),
    'on-action': colorToken('#FFFDF8'),
    'foreground-light': colorToken('#FFFDF8'),
    'foreground-dark': colorToken('#1B1713'),
    selected: colorToken('#F2E4C8'),
    focus: colorToken('#8C5308'),
    'danger-text': colorToken('#B42E1B'),
    'warning-text': colorToken('#8A4B05'),
    'success-text': colorToken('#1F6B4E'),
  },
};

const BRASS_DARK_SOURCE: TokenDocument = {
  ...SHARED_TYPOGRAPHY_AND_GEOMETRY,
  palette: {
    canvas: colorToken('#12100E'),
    surface: colorToken('#1B1815'),
    'surface-subtle': colorToken('#25211C'),
    'surface-raised': colorToken('#24201B'),
    text: colorToken('#F5EFE4'),
    'text-muted': colorToken('#B2A798'),
    line: colorToken('#352F28'),
    boundary: colorToken('#74695C'),
    accent: colorToken('#E8AD3E'),
    'on-action': colorToken('#18130B'),
    'foreground-light': colorToken('#FFFDF8'),
    'foreground-dark': colorToken('#18130B'),
    selected: colorToken('#342815'),
    focus: colorToken('#F2BE54'),
    'danger-text': colorToken('#FF8570'),
    'warning-text': colorToken('#FFD08A'),
    'success-text': colorToken('#67DBA9'),
  },
};

const OVERDRIVE_LIGHT_SOURCE: TokenDocument = {
  ...BRASS_LIGHT_SOURCE,
  palette: {
    ...(BRASS_LIGHT_SOURCE.palette as Record<string, unknown>),
    canvas: colorToken('#F9EEE8'),
    surface: colorToken('#FFF8F4'),
    'surface-subtle': colorToken('#F2DCD1'),
    accent: colorToken('#B4341C'),
    selected: colorToken('#F9DFD4'),
    focus: colorToken('#B4341C'),
  },
};

const OVERDRIVE_DARK_SOURCE: TokenDocument = {
  ...BRASS_DARK_SOURCE,
  palette: {
    ...(BRASS_DARK_SOURCE.palette as Record<string, unknown>),
    canvas: colorToken('#17100E'),
    surface: colorToken('#221714'),
    'surface-subtle': colorToken('#2E1F1A'),
    accent: colorToken('#FF7557'),
    'on-action': colorToken('#1A0C08'),
    'foreground-dark': colorToken('#1A0C08'),
    selected: colorToken('#3E2017'),
    focus: colorToken('#FF8E73'),
  },
};

export const brassStompboxPair = createThemePair({
  name: 'brass-stompbox',
  light: resolveTheme({
    name: 'brass-stompbox-light',
    mode: 'light',
    density: 'comfortable',
    source: BRASS_LIGHT_SOURCE,
  }),
  dark: resolveTheme({
    name: 'brass-stompbox-dark',
    mode: 'dark',
    density: 'comfortable',
    source: BRASS_DARK_SOURCE,
  }),
});

export const stompboxOverdrivePair = createThemePair({
  name: 'stompbox-overdrive',
  light: resolveTheme({
    name: 'stompbox-overdrive-light',
    mode: 'light',
    density: 'comfortable',
    source: OVERDRIVE_LIGHT_SOURCE,
  }),
  dark: resolveTheme({
    name: 'stompbox-overdrive-dark',
    mode: 'dark',
    density: 'comfortable',
    source: OVERDRIVE_DARK_SOURCE,
  }),
});

export function emitPortfolioThemesCSS(): string {
  const banner = [
    '/*',
    ' * Generated from packages/theme/src/brass-stompbox.ts via @en-reve/tokens.',
    ' * Do not edit directly; run `npm run build:theme`.',
    ' */',
  ].join('\n');

  const mainTheme = emitThemePairCSS(brassStompboxPair);
  const overdriveTheme = emitThemePairCSS(stompboxOverdrivePair);

  return `${banner}\n\n${mainTheme}\n\n${overdriveTheme}\n`;
}
