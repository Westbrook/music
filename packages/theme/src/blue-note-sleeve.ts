import {
  colorFromHex,
  createThemePair,
  emitThemePairCSS,
  resolveTheme,
  type TokenDocument,
} from '@en-reve/tokens';

const DISPLAY_CONDENSED = [
  'Barlow Condensed',
  'Barlow Condensed Fallback',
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

export interface BlueNoteMoodSpec {
  readonly id: 'vermilion' | 'cyan' | 'cobalt' | 'ochre' | 'emerald' | 'indigo';
  readonly themeName: string;
  readonly label: string;
  readonly seedHex: string;
}

export const BLUE_NOTE_MOODS: readonly BlueNoteMoodSpec[] = [
  { id: 'vermilion', themeName: 'blue-note-sleeve', label: 'Vermilion', seedHex: '#BC2209' },
  { id: 'cyan', themeName: 'blue-note-cyan', label: 'Cyan', seedHex: '#006B9F' },
  { id: 'cobalt', themeName: 'blue-note-cobalt', label: 'Cobalt', seedHex: '#1E4DB7' },
  { id: 'ochre', themeName: 'blue-note-ochre', label: 'Ochre', seedHex: '#9A5200' },
  { id: 'emerald', themeName: 'blue-note-emerald', label: 'Emerald', seedHex: '#0F6B4E' },
  { id: 'indigo', themeName: 'blue-note-indigo', label: 'Indigo', seedHex: '#243B6B' },
] as const;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = Number.parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / d + 2) / 6;
  else h = ((rn - gn) / d + 4) / 6;
  return [h * 360, s * 100, l * 100];
}

function hslToHex(h: number, s: number, l: number): string {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  if (sn === 0) {
    const v = ln * 255;
    return rgbToHex(v, v, v);
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return rgbToHex(hue2rgb(hn + 1 / 3) * 255, hue2rgb(hn) * 255, hue2rgb(hn - 1 / 3) * 255);
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

/**
 * Derive a complete Daylight + Midnight En Reve theme pair from a single seed hex color.
 * Automatically calibrates accent luminance so both modes pass WCAG AA (>= 4.8:1).
 */
export function createBlueNoteMoodPair(themeName: string, seedHex: string) {
  const [r, g, b] = hexToRgb(seedHex);
  const [h, s, l] = rgbToHsl(r, g, b);

  // Calibrate light accent to guarantee >= 5.0:1 against white and >= 4.8:1 against tinted canvas
  const lightCanvas = hslToHex(h, Math.min(26, s * 0.35), 95.5);
  let lightL = Math.min(l, 42);
  let lightAccent = hslToHex(h, Math.max(58, s), lightL);
  while (
    lightL > 18 &&
    (contrastRatio(lightAccent, '#FFFFFF') < 5.0 || contrastRatio(lightAccent, lightCanvas) < 4.8)
  ) {
    lightL -= 2;
    lightAccent = hslToHex(h, Math.max(62, s), lightL);
  }

  // Calibrate dark accent to guarantee >= 5.5:1 against both dark surface and dark on-action ink
  const darkSurface = hslToHex(h, Math.min(26, s * 0.35), 10);
  const darkOnAction = hslToHex(h, 30, 6);
  let darkL = 66;
  const darkS = Math.min(92, Math.max(72, s));
  let darkAccent = hslToHex(h, darkS, darkL);
  while (
    darkL < 82 &&
    (contrastRatio(darkAccent, darkSurface) < 5.5 || contrastRatio(darkAccent, darkOnAction) < 5.5)
  ) {
    darkL += 2;
    darkAccent = hslToHex(h, darkS, darkL);
  }

  const lightSource: TokenDocument = {
    ...SHARED_REID_MILES_GEOMETRY,
    palette: {
      canvas: colorToken(lightCanvas),
      surface: colorToken(hslToHex(h, Math.min(28, s * 0.35), 97.5)),
      'surface-subtle': colorToken(hslToHex(h, Math.min(26, s * 0.35), 91)),
      'surface-raised': colorToken('#FFFFFF'),
      text: colorToken(hslToHex(h, 14, 8)),
      'text-muted': colorToken(hslToHex(h, 10, 32)),
      line: colorToken(hslToHex(h, 14, 8)),
      boundary: colorToken(hslToHex(h, 10, 32)),
      accent: colorToken(lightAccent),
      'on-action': colorToken('#FFFFFF'),
      'foreground-light': colorToken('#FFFFFF'),
      'foreground-dark': colorToken(hslToHex(h, 14, 8)),
      selected: colorToken(hslToHex(h, Math.min(68, s * 0.8), 91)),
      focus: colorToken(lightAccent),
      'danger-text': colorToken('#B52008'),
      'warning-text': colorToken('#8F4A00'),
      'success-text': colorToken('#126947'),
    },
  };

  const darkSource: TokenDocument = {
    ...SHARED_REID_MILES_GEOMETRY,
    palette: {
      canvas: colorToken(hslToHex(h, Math.min(28, s * 0.35), 6.5)),
      surface: colorToken(darkSurface),
      'surface-subtle': colorToken(hslToHex(h, Math.min(22, s * 0.3), 14.5)),
      'surface-raised': colorToken(hslToHex(h, Math.min(20, s * 0.28), 17.5)),
      text: colorToken(hslToHex(h, 16, 94)),
      'text-muted': colorToken(hslToHex(h, 10, 68)),
      line: colorToken(hslToHex(h, 14, 26)),
      boundary: colorToken(hslToHex(h, 12, 50)),
      accent: colorToken(darkAccent),
      'on-action': colorToken(darkOnAction),
      'foreground-light': colorToken('#FFFFFF'),
      'foreground-dark': colorToken(darkOnAction),
      selected: colorToken(hslToHex(h, Math.min(48, s * 0.6), 19)),
      focus: colorToken(hslToHex(h, Math.min(95, darkS + 4), Math.min(84, darkL + 5))),
      'danger-text': colorToken('#FF856E'),
      'warning-text': colorToken('#FFD17A'),
      'success-text': colorToken('#62DDA8'),
    },
  };

  return createThemePair({
    name: themeName,
    light: resolveTheme({
      name: `${themeName}-light`,
      mode: 'light',
      density: 'comfortable',
      source: lightSource,
    }),
    dark: resolveTheme({
      name: `${themeName}-dark`,
      mode: 'dark',
      density: 'comfortable',
      source: darkSource,
    }),
  });
}

export const blueNoteMoodPairs = BLUE_NOTE_MOODS.map((mood) =>
  createBlueNoteMoodPair(mood.themeName, mood.seedHex),
);

export const blueNoteSleevePair = blueNoteMoodPairs[0];
export const blueNoteCyanPair = blueNoteMoodPairs[1];

export function emitPortfolioThemesCSS(): string {
  const banner = [
    '/*',
    ' * Generated from packages/theme/src/blue-note-sleeve.ts via @en-reve/tokens.',
    ' * Single-color derived Reid Miles Blue Note mood themes.',
    ' * Do not edit directly; run `npm run build:theme`.',
    ' */',
  ].join('\n');

  return `${banner}\n\n${blueNoteMoodPairs.map((pair) => emitThemePairCSS(pair)).join('\n\n')}\n`;
}
