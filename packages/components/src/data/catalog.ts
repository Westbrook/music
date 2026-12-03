export type WorkCategory = 'all' | 'albums' | 'solo' | 'ensembles' | 'live';

export type SignalModeId = 'open-bell' | 'harmon' | 'plunger' | 'fuzz-delay';

export interface SignalMode {
  readonly id: SignalModeId;
  readonly label: string;
  readonly shortLabel: string;
  readonly badge: string;
  readonly tagline: string;
  readonly lore: string;
  readonly eqHint: string;
  readonly overdrive: boolean;
}

export interface AudioClipRef {
  readonly title: string;
  readonly date: string;
  readonly venue: string;
  readonly src: string;
}

export interface ExternalLinkRef {
  readonly label: string;
  readonly href: string;
}

export interface MusicalWork {
  readonly id: string;
  readonly title: string;
  readonly ensemble: string;
  readonly role: string;
  readonly year: string;
  readonly categories: readonly Exclude<WorkCategory, 'all'>[];
  readonly formatLabel: string;
  readonly summary: string;
  readonly linerNotes: string;
  readonly tracks?: readonly string[];
  readonly personnel?: string;
  readonly links: readonly ExternalLinkRef[];
  readonly audioClips?: readonly AudioClipRef[];
}

export const ARTIST_BIO_FULL =
  'Westbrook Johnson deconstructs the sound of the trombone using an array of traditional and improvised mutes or guitar effects pedals. He takes the sound apart, tone by tone, revealing its rawest elements before piecing it back together, whether through his own compositions, which sit at the intersection of written and improvised music, or as a member of improvising ensembles led by artists such as Patrick Brennan and the late Karl Berger. Originally from Texas, Westbrook made his way to Brooklyn in 2006, by way of Vermont and Bennington College. Since then, he has continued to explore the boundaries of sonic creation through the trombone and the role of technology in shaping unique, unrepeatable musical experiences.';

export const BIO_SIGNAL_BLOCKS = [
  {
    label: 'Route',
    value: 'San Antonio, TX → Bennington College, VT (’06) → Brooklyn, NY (2006–present)',
  },
  {
    label: 'Rig',
    value: 'Trombone · Traditional & Improvised Mutes · Melodica · Guitar Effects Pedals',
  },
  {
    label: 'Lineage & Studies',
    value:
      'Trombone with Brian Drye & Josh Roseman · Composition with Kitty Brazelton & Allen Shawn · Performance theory with Milford Graves & Bruce Williamson',
  },
  {
    label: 'Ensembles',
    value:
      'The Karl Walters Jr Trio · Patrick Brennan’s transparency kestra & SOUNDWRDS · Karl Berger’s CMS Improvisers Orchestra · The Big Fatt',
  },
] as const;

export const SIGNAL_MODES: readonly SignalMode[] = [
  {
    id: 'open-bell',
    label: 'Open Bell',
    shortLabel: 'Open Bell',
    badge: 'RAW BRASS',
    tagline: 'Unfiltered brass overtones — warm, direct, straight from the slide.',
    lore: 'No mute, no pedal: just air column, lip buzz, and seven slide positions.',
    eqHint: 'Full-range harmonic spectrum · 82 Hz – 6 kHz',
    overdrive: false,
  },
  {
    id: 'harmon',
    label: 'Harmon Mute',
    shortLabel: 'Harmon',
    badge: 'METALLIC BANDPASS',
    tagline: 'Narrowed to a metallic whisper — every breath and articulation exposed.',
    lore: 'Stem out, mic close: taking the brass tone apart to inspect its upper partials.',
    eqHint: 'Resonant nasal peak · 1.45 kHz + 2.8 kHz shimmer',
    overdrive: false,
  },
  {
    id: 'plunger',
    label: 'Plunger',
    shortLabel: 'Plunger',
    badge: 'VOCAL WAH',
    tagline: 'Talking brass & firmament separation — speech-like inflection in motion.',
    lore: 'As KWJ Trio liner notes put it: “trombone / firmament separation.”',
    eqHint: 'Sweeping formant filter · 380 Hz ↔ 1.6 kHz',
    overdrive: false,
  },
  {
    id: 'fuzz-delay',
    label: 'Fuzz + Delay',
    shortLabel: 'Fuzz + Delay',
    badge: 'STOMPBOX OVERDRIVE',
    tagline: 'Guitar pedals meet brass — saturated harmonics folded back in time.',
    lore: 'Unrepeatable signal chains: trombone routed through clipping diodes and 260ms slapback echoes.',
    eqHint: 'Asymmetric overdrive · 260 ms feedback delay',
    overdrive: true,
  },
];

export const MUSICAL_WORKS: readonly MusicalWork[] = [
  {
    id: 'kwj-can-we-go-back',
    title: 'Can We Go Back Where We Began?',
    ensemble: 'The Karl Walters Jr Trio',
    role: 'Leader · Composer · Trombone, Melodica, Electronics',
    year: '2009',
    categories: ['albums', 'ensembles'],
    formatLabel: 'Studio Album',
    summary:
      'Debut studio album of original compositions balancing indie-jazz honesty with wide-open improvisation. Featured on NPR affiliate WGLT’s Jazz Next Podcast and The Independent Music Awards Spotlight.',
    linerNotes:
      'Recorded at The Buddy Project Studio with engineer Zach McNees and mastered by Ricardo Gutierrez. WGLT’s Jon Norton called the trio an artist “you need to know about” who have “crafted a sound all [their] own.”',
    personnel:
      'Westbrook Johnson (trombone, melodica, electronics) · Keegan Schelling (bass) · Matthew Ferry (drums, percussion, laptop)',
    tracks: [
      'Fluxura',
      'Believe',
      'Cait’s Park - Urisaglo',
      'Precipice of a Moment',
      'Eternal Wait for What’s Next',
      'Forget About',
      'Wait Till You See',
      'Thoughts On the End of Winter',
      'Someday I’ll Travel',
    ],
    links: [
      { label: 'Stream / Download (music.kwjtrio.com)', href: 'https://music.kwjtrio.com' },
      { label: 'KWJ Trio Archive (kwjtrio.com)', href: 'https://kwjtrio.com/' },
    ],
  },
  {
    id: 'big-fatt-belly-full-of-brains',
    title: 'Belly Full of Brains',
    ensemble: 'The Big Fatt',
    role: 'Trombone',
    year: 'Bandcamp',
    categories: ['albums', 'ensembles'],
    formatLabel: 'Album',
    summary:
      'Horn-driven collaborative release with Jesse Alejandro and The Big Fatt — raw groove, brass grit, and Brooklyn ensemble interplay.',
    linerNotes:
      'Westbrook’s trombone work alongside Jesse Alejandro and The Big Fatt, bringing muted textures and bold brass voicings to the band’s eclectic Brooklyn sound.',
    links: [
      {
        label: 'Listen on Bandcamp',
        href: 'https://thebigfatt.bandcamp.com/album/belly-full-of-brains',
      },
    ],
  },
  {
    id: 'solo-trombone-2009',
    title: 'Solo Trombone — July 21, 2009',
    ensemble: 'Westbrook Johnson (Solo)',
    role: 'Solo Trombone · Melodica · Composer',
    year: '2009',
    categories: ['solo', 'live'],
    formatLabel: 'Solo Live Recording',
    summary:
      'Debut solo trombone performance at Freddy’s Backroom in Brooklyn, featuring free improvisation, Trio standards, and the premiere preview of “Three Roads Diverged.”',
    linerNotes:
      'Recorded live at Freddy’s Backroom, Brooklyn, NY. Highlights the premiere of “Three Roads Diverged,” conceptualized using Westbrook’s custom notation system that places equal weight on composition and improvisation in every note.',
    tracks: [
      'They Were a Strange People',
      'Three Roads',
      'Melodica in Cm',
      'No Tuplets into Free',
      'Tantrumplets',
      'Urisaglo',
      'Them Notes',
      'In Search of Something New',
    ],
    links: [{ label: 'Archive & Notes (kwjtrio.com)', href: 'https://kwjtrio.com/' }],
  },
  {
    id: 'transparency-kestra',
    title: 'transparency kestra',
    ensemble: 'Patrick Brennan’s transparency kestra',
    role: 'Trombone',
    year: '2017–2026',
    categories: ['ensembles', 'live'],
    formatLabel: 'Live Excerpts & Ensemble',
    summary:
      'Modular, decentralized community improvisers orchestra exploring “consensual self-organization” through overlaid rhythmelodic patterns, improvisation, and conducted signals across NYC.',
    linerNotes:
      'Performed regularly with Patrick Brennan’s transparency kestra at Downtown Music Gallery, Nublu, El Taller Latino Americano, Soup & Sound, Loove Annex, Intercomm, Continuum Culture & Arts, and Ibeam Brooklyn.',
    personnel:
      'Conducted & composed by Patrick Brennan with rotating NYC improvisers including Eli Asher, Claire de Brunner, On Ka’a Davis, Andrew Drury, Haruna Fukazawa, Hilliard Greene, Thomas Heberer, Jason Kao Hwang, Josh Sinton, Michael T.A. Thompson, and poet Bob Holman.',
    links: [
      {
        label: 'Performances & Audio Archive',
        href: 'https://www.transparencykestra.org/performances/',
      },
      {
        label: 'transparency kestra Home',
        href: 'https://www.transparencykestra.org/',
      },
    ],
    audioClips: [
      {
        title: 'pyramid (live excerpt)',
        date: 'Mar 2, 2026',
        venue: 'Downtown Music Gallery, NYC',
        src: 'https://www.transparencykestra.org/wp-content/uploads/2026/03/pyramidkestra3-2-26-excerpt.mp3',
      },
      {
        title: 'permeations gumvindaboloo (intro, w/ Bob Holman)',
        date: 'Nov 18, 2025',
        venue: 'Transparency Series at Intercomm, NYC',
        src: 'https://www.transparencykestra.org/wp-content/uploads/2025/12/Kestra11-18-25-no1-short-clip.mp3',
      },
      {
        title: 'refracción 1 (Porteño Refractions w/ Ariel Pirotti)',
        date: 'Apr 28, 2023',
        venue: 'El Taller Latino Americano, NYC',
        src: 'https://www.transparencykestra.org/wp-content/uploads/2023/10/refraction%201.mp3',
      },
    ],
  },
  {
    id: 'soundwrds-2026',
    title: 'SOUNDWRDS',
    ensemble: 'Patrick Brennan & Arteidolia Press',
    role: 'Trombone',
    year: '2026',
    categories: ['ensembles', 'live'],
    formatLabel: 'Ensemble Performance',
    summary:
      'Ensemble interfacing voice, musical sound, political essay, and poetry — performing “The Thing They Cannot Imagine is Us” and Randee Silv’s wordslab “Disarray.”',
    linerNotes:
      'Presented by Arteidolia Press at DADA in Ridgewood, Queens (June 2 & November 10, 2026), weaving trombone with voice, electronics, bassoon, guitar, and percussion.',
    personnel:
      'Westbrook Johnson (trombone) · Patrick Brennan (composition, conducting, sax, voice) · On Ka’a Davis (guitar) · Claire de Brunner (bassoon, voice) · Susan Hwang (voice) · Dafna Naphtali (voice, electronics) · Michael T.A. Thompson (percussion)',
    links: [{ label: 'SOUNDWRDS at Arteidolia', href: 'https://www.arteidolia.com/soundwrds/' }],
  },
  {
    id: 'cms-improvisers-orchestra',
    title: 'Improvisers Orchestra',
    ensemble: 'Karl Berger’s Creative Music Studio',
    role: 'Trombone',
    year: '2013–2022',
    categories: ['ensembles', 'live'],
    formatLabel: 'Conducted Improvisation',
    summary:
      'Member of the late Karl Berger’s Improvisers Orchestra, performing conducted orchestral improvisations rooted in CMS’s “Music Mind” deep-listening practice.',
    linerNotes:
      'Includes Music Without Borders series performances at El Taller Latino Americano (such as Patrick Brennan’s “rough hue” with the Karl Berger Improvisers Orchestra) and open public rehearsals.',
    links: [
      {
        label: 'Creative Music Studio Improvisers Orchestra',
        href: 'https://creativemusic.org/programs/improvisers-orchestra/',
      },
    ],
  },
  {
    id: 'kwj-super-happy-fun-land',
    title: 'Live at Super Happy Fun Land (2-16-07)',
    ensemble: 'The Karl Walters Jr Trio',
    role: 'Leader · Composer · Trombone',
    year: '2007',
    categories: ['live', 'ensembles'],
    formatLabel: 'Live Archive',
    summary:
      'Early 11-track live set capturing the Trio’s raw energy and evolving original repertoire shortly after Westbrook’s move to Brooklyn.',
    linerNotes:
      'An archival 2007 live recording featuring early versions of Can We Go Back Where We Began? pieces alongside unreleased originals.',
    tracks: [
      'Fluxura',
      'Believe',
      'Thoughts on the End of Winter',
      'Man in the Raindrop',
      'Precipice of a Moment',
      'Forget About',
      'Cait’s Park',
      'Physical Science/Off Balance',
      'In Search of Something New',
      'Someday I’ll Travel',
      'Late at Night I Lay Awake',
    ],
    links: [{ label: 'Live Archive (kwjtrio.com)', href: 'https://kwjtrio.com/' }],
  },
  {
    id: 'dance-and-bennington',
    title: 'Dance Improvisation & Bennington Archives',
    ensemble: 'Ava Heller & Matthew Ferry · Bennington Ensembles',
    role: 'Trombone · Compositional Improvisation',
    year: '2005–2016',
    categories: ['solo', 'ensembles'],
    formatLabel: 'Interdisciplinary & Archival',
    summary:
      'Compositional improvisation for dance and percussion with choreographer Ava Heller and Matthew Ferry, alongside Bennington College archival ensemble recordings including “Cartoon Music.”',
    linerNotes:
      'At Bennington College (class of 2006), Westbrook served as Music SEPC co-organizer and performed trombone on multi-section chamber/jazz works like the 11-section “Cartoon Music” suite before bringing his collaborative practice to Brooklyn’s improvised music and dance communities.',
    links: [{ label: 'KWJ Trio Background', href: 'https://kwjtrio.com/' }],
  },
];

export const MUSIC_EXTERNAL_LINKS: readonly ExternalLinkRef[] = [
  { label: 'music.kwjtrio.com', href: 'https://music.kwjtrio.com' },
  { label: 'kwjtrio.com', href: 'https://kwjtrio.com/' },
  {
    label: 'The Big Fatt — Belly Full of Brains',
    href: 'https://thebigfatt.bandcamp.com/album/belly-full-of-brains',
  },
  { label: 'transparency kestra', href: 'https://www.transparencykestra.org/performances/' },
  { label: 'SOUNDWRDS (Arteidolia)', href: 'https://www.arteidolia.com/soundwrds/' },
  {
    label: 'Creative Music Studio',
    href: 'https://creativemusic.org/programs/improvisers-orchestra/',
  },
];
