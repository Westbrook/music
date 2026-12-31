export type WorkCategory = 'all' | 'albums' | 'solo' | 'ensembles' | 'live';

export type MuteId = 'open-bell' | 'harmon' | 'plunger' | 'cd-r' | 'chicago-stinger';
export type PedalId = 'bypass' | 'boss-me-50' | 'particle-1';

export interface MuteSpec {
  readonly id: MuteId;
  readonly label: string;
  readonly shortLabel: string;
  readonly badge: string;
  readonly tagline: string;
  readonly eqHint: string;
}

export interface PedalSpec {
  readonly id: PedalId;
  readonly label: string;
  readonly shortLabel: string;
  readonly badge: string;
  readonly tagline: string;
  readonly overdrive: boolean;
}

export interface HardwareGroup {
  readonly id: string;
  readonly category: string;
  readonly code: string;
  readonly items: readonly { readonly name: string; readonly note: string }[];
}

export interface AudioClipRef {
  readonly id: string;
  readonly title: string;
  readonly ensemble: string;
  readonly date: string;
  readonly venue: string;
  readonly src: string;
}

export interface ExternalLinkRef {
  readonly label: string;
  readonly href: string;
}

export interface WorkArtwork {
  readonly src: string;
  readonly alt: string;
  readonly tone?: 'color' | 'mono' | 'cyan';
}

export interface BandcampEmbedRef {
  readonly albumId: string;
  readonly title: string;
  readonly href: string;
}

export interface MusicalWork {
  readonly id: string;
  readonly catalogNo: string;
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
  readonly artwork?: WorkArtwork;
  readonly bandcamp?: BandcampEmbedRef;
  readonly links: readonly ExternalLinkRef[];
  readonly audioClips?: readonly AudioClipRef[];
}

export interface UpcomingShow {
  readonly id: string;
  readonly date: string;
  readonly time: string;
  readonly project: string;
  readonly venue: string;
  readonly location: string;
  readonly href: string;
  readonly note?: string;
}

export const ARTIST_BIO_FULL =
  'Westbrook Johnson deconstructs the sound of the trombone using an array of traditional and improvised mutes or guitar effects pedals. He takes the sound apart, tone by tone, revealing its rawest elements before piecing it back together, whether through his own compositions, which sit at the intersection of written and improvised music, or as a member of improvising ensembles led by artists such as Patrick Brennan and the late Karl Berger. Originally from Texas, Westbrook made his way to Brooklyn in 2006, by way of Vermont and Bennington College. Since then, he has continued to explore the boundaries of sonic creation through the trombone and the role of technology in shaping unique, unrepeatable musical experiences.';

export const BIO_SIGNAL_BLOCKS = [
  {
    label: 'Route',
    value: 'San Antonio, TX → Bennington College, VT (’06) → Brooklyn, NY (2006–present)',
  },
  {
    label: 'Horn & Mouthpiece',
    value: 'King 2B Trombone · Giddings Chubasco Small Bore with Dragon’s Breath',
  },
  {
    label: 'Lineage & Studies',
    value:
      'Trombone with Brian Drye & Josh Roseman · Composition with Kitty Brazelton & Allen Shawn · Performance theory with Milford Graves & Bruce Williamson',
  },
  {
    label: 'Ensembles',
    value:
      'The Karl Walters Jr Trio · The Three Roads Band · Patrick Brennan’s transparency kestra & SOUNDWRDS · Karl Berger’s CMS Improvisers Orchestra · The Big Fatt',
  },
] as const;

export const HARDWARE_RIG: readonly HardwareGroup[] = [
  {
    id: 'horn-mouthpiece',
    category: 'Horn & Mouthpiece',
    code: 'IN · 01',
    items: [
      {
        name: 'King 2B',
        note: 'Classic small-bore jazz tenor — agile, quick-speaking, built to slice or whisper.',
      },
      {
        name: 'Giddings Chubasco Small Bore with Dragon’s Breath',
        note: 'Stainless steel precision with extra bite and crisp articulation at the rim.',
      },
    ],
  },
  {
    id: 'mutes',
    category: 'Traditional & Improvised Mutes',
    code: 'BELL · 02',
    items: [
      { name: 'Harmon', note: 'Metallic, close-mic’d buzz that exposes every upper partial.' },
      { name: 'Plunger', note: 'Vocal wah inflection and “firmament separation.”' },
      {
        name: 'CD-R',
        note: 'Improvised optical disc mute — glassy, fluttering reflections off the bell.',
      },
      {
        name: 'Chicago Stinger',
        note: 'Tight, punchy focus with a sharp, cutting edge.',
      },
    ],
  },
  {
    id: 'pedals',
    category: 'Guitar Effects Pedals',
    code: 'FX · 03',
    items: [
      {
        name: 'Boss ME-50',
        note: 'Multi-effects workhorse for overdrive, modulation, and tactile on-the-fly shaping.',
      },
      {
        name: 'Red Panda Particle 1',
        note: 'Granular delay & pitch-shifting micro-chopper for unrepeatable sonic fractures.',
      },
    ],
  },
];

export const MUTE_SPECS: readonly MuteSpec[] = [
  {
    id: 'open-bell',
    label: 'Open Bell',
    shortLabel: 'Open Bell',
    badge: 'KING 2B · RAW',
    tagline: 'Unfiltered King 2B brass — warm, direct, straight off the slide.',
    eqHint: 'Full harmonic spectrum · 82 Hz – 6 kHz',
  },
  {
    id: 'harmon',
    label: 'Harmon',
    shortLabel: 'Harmon',
    badge: 'HARMON MUTE',
    tagline: 'Metallic, intimate whisper — every breath and overtone laid bare.',
    eqHint: 'Nasal bandpass · 1.45 kHz + 2.8 kHz shimmer',
  },
  {
    id: 'plunger',
    label: 'Plunger',
    shortLabel: 'Plunger',
    badge: 'PLUNGER WAH',
    tagline: 'Talking brass & firmament separation — speech-like sweep in motion.',
    eqHint: 'Vocal formant sweep · 380 Hz ↔ 1.6 kHz',
  },
  {
    id: 'cd-r',
    label: 'CD-R',
    shortLabel: 'CD-R',
    badge: 'IMPROVISED DISC',
    tagline: 'Optical disc at the bell — glassy comb-filter flutter and metallic halo.',
    eqHint: 'Short reflection comb · 2.2 kHz – 4.4 kHz',
  },
  {
    id: 'chicago-stinger',
    label: 'Chicago Stinger',
    shortLabel: 'Chicago Stinger',
    badge: 'STINGER',
    tagline: 'Focused, biting brass core — tight projection with crisp snap.',
    eqHint: 'Punchy presence peak · 1.95 kHz',
  },
];

export const PEDAL_SPECS: readonly PedalSpec[] = [
  {
    id: 'bypass',
    label: 'Dry (No Pedal)',
    shortLabel: 'Dry',
    badge: 'ACOUSTIC',
    tagline: 'Pure acoustic horn and mute — straight to the room.',
    overdrive: false,
  },
  {
    id: 'boss-me-50',
    label: 'Boss ME-50',
    shortLabel: 'Boss ME-50',
    badge: 'ME-50 OVERDRIVE',
    tagline: 'Saturated brass grit folded into warm slapback echo.',
    overdrive: true,
  },
  {
    id: 'particle-1',
    label: 'Red Panda Particle 1',
    shortLabel: 'Particle 1',
    badge: 'GRANULAR DELAY',
    tagline: 'Sliced into micro-grains, pitch-nudged, and scattered back in time.',
    overdrive: true,
  },
];

const SHFL_BASE = 'https://kwjtrio.com/music/Live%20at%20Super%20Happy%20Fun%20Land';

export const UPCOMING_SHOWS: readonly UpcomingShow[] = [
  {
    id: 'soundwrds-2027-02-16',
    date: 'Feb 16, 2027',
    time: '8:00 PM',
    project: 'SOUNDWRDS',
    venue: 'DADA',
    location: 'Ridgewood, Queens',
    href: 'https://www.dadabar.nyc/',
    note: 'Patrick Brennan & Arteidolia Press',
  },
  {
    id: 'soundwrds-2027-03-16',
    date: 'Mar 16, 2027',
    time: '8:00 PM',
    project: 'SOUNDWRDS',
    venue: 'DADA',
    location: 'Ridgewood, Queens',
    href: 'https://www.dadabar.nyc/',
    note: 'Patrick Brennan & Arteidolia Press',
  },
  {
    id: 'soundwrds-2027-04-27',
    date: 'Apr 27, 2027',
    time: '8:00 PM',
    project: 'SOUNDWRDS',
    venue: 'DADA',
    location: 'Ridgewood, Queens',
    href: 'https://www.dadabar.nyc/',
    note: 'Patrick Brennan & Arteidolia Press',
  },
  {
    id: 'soundwrds-2027-05-11',
    date: 'May 11, 2027',
    time: '8:00 PM',
    project: 'SOUNDWRDS',
    venue: 'DADA',
    location: 'Ridgewood, Queens',
    href: 'https://www.dadabar.nyc/',
    note: 'Patrick Brennan & Arteidolia Press',
  },
];

// Ordered chronologically (newest to oldest)
export const MUSICAL_WORKS: readonly MusicalWork[] = [
  {
    id: 'soundwrds-2026',
    catalogNo: '12',
    title: 'SOUNDWRDS',
    ensemble: 'Patrick Brennan & Arteidolia Press',
    role: 'Trombone',
    year: '2026–2027',
    categories: ['ensembles', 'live'],
    formatLabel: 'Ensemble Performance',
    summary:
      'Ensemble interfacing voice, musical sound, political essay, and poetry — performing “The Thing They Cannot Imagine is Us” and Randee Silv’s wordslab “Disarray.”',
    linerNotes:
      'Presented by Arteidolia Press at DADA in Ridgewood, Queens (June 2 & November 10, 2026; February 16, March 16, April 27, & May 11, 2027 at 8pm), weaving trombone with voice, electronics, bassoon, guitar, and percussion.',
    personnel:
      'Westbrook Johnson (trombone) · Patrick Brennan (composition, conducting, sax, voice) · On Ka’a Davis (guitar) · Claire de Brunner (bassoon, voice) · Susan Hwang (voice) · Dafna Naphtali (voice, electronics) · Michael T.A. Thompson (percussion)',
    links: [
      { label: 'SOUNDWRDS at Arteidolia', href: 'https://www.arteidolia.com/soundwrds/' },
      { label: 'DADA (dadabar.nyc)', href: 'https://www.dadabar.nyc/' },
    ],
  },
  {
    id: 'transparency-kestra',
    catalogNo: '11',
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
    artwork: {
      src: 'https://www.transparencykestra.org/wp-content/uploads/2025/08/ketsrawebhome3on8-7-25.jpg',
      alt: 'Patrick Brennan’s transparency kestra performing live in New York City',
      tone: 'cyan',
    },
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
        id: 'kestra-pyramid-2026',
        title: 'pyramid (live excerpt)',
        ensemble: 'transparency kestra',
        date: 'Mar 2, 2026',
        venue: 'Downtown Music Gallery, NYC',
        src: 'https://www.transparencykestra.org/wp-content/uploads/2026/03/pyramidkestra3-2-26-excerpt.mp3',
      },
      {
        id: 'kestra-permeations-2025',
        title: 'permeations gumvindaboloo (intro, w/ Bob Holman)',
        ensemble: 'transparency kestra',
        date: 'Nov 18, 2025',
        venue: 'Transparency Series at Intercomm, NYC',
        src: 'https://www.transparencykestra.org/wp-content/uploads/2025/12/Kestra11-18-25-no1-short-clip.mp3',
      },
      {
        id: 'kestra-refraccion-2023',
        title: 'refracción 1 (Porteño Refractions w/ Ariel Pirotti)',
        ensemble: 'transparency kestra',
        date: 'Apr 28, 2023',
        venue: 'El Taller Latino Americano, NYC',
        src: 'https://www.transparencykestra.org/wp-content/uploads/2023/10/refraction%201.mp3',
      },
    ],
  },
  {
    id: 'cms-improvisers-orchestra',
    catalogNo: '10',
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
    artwork: {
      src: 'https://i0.wp.com/creativemusic.org/wp-content/uploads/2016/02/kbconduct.jpg?fit=500%2C333&ssl=1',
      alt: 'Karl Berger conducting the Creative Music Studio Improvisers Orchestra',
      tone: 'mono',
    },
    links: [
      {
        label: 'Creative Music Studio Improvisers Orchestra',
        href: 'https://creativemusic.org/programs/improvisers-orchestra/',
      },
    ],
  },
  {
    id: 'three-roads-nyswu-ibeam-2010',
    catalogNo: '09',
    title: 'NYSWU Ibeam Trombone Festival 2010',
    ensemble: 'The Three Roads Band',
    role: 'Trombone · Composition',
    year: '2010',
    categories: ['live', 'ensembles'],
    formatLabel: 'Live Festival Recording',
    summary:
      'Live quartet performance by The Three Roads Band at the 2010 NYSWU Ibeam Trombone Festival in Brooklyn, presenting Westbrook’s compositions at the intersection of written structure and group improvisation.',
    linerNotes:
      'Recorded live at Ibeam Brooklyn for the 2010 NYSWU Trombone Festival, bringing together Westbrook Johnson’s trombone and compositions with John Welsh, Alex Vallejo, and Jesse Bartlett-Webber.',
    personnel:
      'Westbrook Johnson (trombone, composition) · John Welsh (guitar) · Alex Vallejo (bass) · Jesse Bartlett-Webber (drums)',
    links: [
      {
        label: 'Listen on Bandcamp',
        href: 'https://thekarlwaltersjrtrio.bandcamp.com/album/nyswu-ibeam-trombone-festival-2010',
      },
    ],
  },
  {
    id: 'kwj-can-we-go-back',
    catalogNo: '08',
    title: 'Can We Go Back Where We Began?',
    ensemble: 'The Karl Walters Jr Trio',
    role: 'Leader · Composer · Trombone, Melodica, Electronics',
    year: 'Oct 2009',
    categories: ['albums', 'ensembles'],
    formatLabel: 'Studio Album',
    summary:
      'Debut studio album of original compositions balancing indie-jazz honesty with wide-open improvisation. Featured on NPR affiliate WGLT’s Jazz Next Podcast and The Independent Music Awards Spotlight.',
    linerNotes:
      'Recorded at The Buddy Project Studio with engineer Zach McNees and mastered by Ricardo Gutierrez. WGLT’s Jon Norton called the trio an artist “you need to know about” who have “crafted a sound all [their] own.”',
    personnel:
      'Westbrook Johnson (trombone, melodica, electronics) · Keegan Schelling (bass) · Matthew Ferry (drums, percussion, laptop)',
    artwork: {
      src: 'https://kwjtrio.com/canwegobackwherewebegan.jpg',
      alt: 'Album cover for The Karl Walters Jr Trio — Can We Go Back Where We Began?',
      tone: 'color',
    },
    bandcamp: {
      albumId: '2497348196',
      title: 'Can We Go Back Where We Began? by The Karl Walters Jr Trio',
      href: 'https://music.kwjtrio.com/album/can-we-go-back-where-we-began',
    },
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
    catalogNo: '07',
    title: 'Belly Full of Brains',
    ensemble: 'The Big Fatt',
    role: 'Trombone',
    year: 'Sep 2009',
    categories: ['albums', 'ensembles'],
    formatLabel: 'Album',
    summary:
      'Horn-driven collaborative release with Jesse Alejandro and The Big Fatt — raw groove, brass grit, and Brooklyn ensemble interplay.',
    linerNotes:
      'Westbrook’s trombone work alongside Jesse Alejandro and The Big Fatt, bringing muted textures and bold brass voicings to the band’s eclectic Brooklyn sound.',
    artwork: {
      src: 'https://f4.bcbits.com/img/a3860718405_10.jpg',
      alt: 'Album cover for The Big Fatt — Belly Full of Brains',
      tone: 'color',
    },
    bandcamp: {
      albumId: '2312099851',
      title: 'Belly Full of Brains by The Big Fatt',
      href: 'https://thebigfatt.bandcamp.com/album/belly-full-of-brains',
    },
    tracks: [
      'Subway Man',
      'Birthday Wishes and Goodbye Kisses',
      'Ivy’s Lullaby',
      'Pretty Promises (#74-104)',
      'Got Nothin',
      'Baby Bird',
      '11 Non Believers',
      'One Plus One',
      'Chicken Crazy',
      'Wiretap That Ass',
      'Baby Goodbye',
      'To Love a Killer',
    ],
    links: [
      {
        label: 'Listen on Bandcamp',
        href: 'https://thebigfatt.bandcamp.com/album/belly-full-of-brains',
      },
    ],
  },
  {
    id: 'solo-trombone-2009',
    catalogNo: '06',
    title: 'Solo Trombone — July 21, 2009',
    ensemble: 'Westbrook Johnson (Solo)',
    role: 'Solo Trombone · Melodica · Composer',
    year: 'Jul 2009',
    categories: ['solo', 'live'],
    formatLabel: 'Solo Live Recording',
    summary:
      'Debut solo trombone performance at Freddy’s Backroom in Brooklyn, featuring free improvisation, Trio standards, and the premiere preview of “Three Roads Diverged.”',
    linerNotes:
      'Recorded live at Freddy’s Backroom, Brooklyn, NY. Highlights the premiere of “Three Roads Diverged,” conceptualized using Westbrook’s custom notation system that places equal weight on composition and improvisation in every note.',
    artwork: {
      src: 'https://kwjtrio.com/wj_400.jpg',
      alt: 'Portrait of trombonist Westbrook Johnson',
      tone: 'mono',
    },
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
    links: [
      { label: 'Full Show ZIP (kwjtrio.com)', href: 'https://kwjtrio.com/SoloTrombone.zip' },
      { label: 'Archive & Notes (kwjtrio.com)', href: 'https://kwjtrio.com/' },
    ],
  },
  {
    id: 'kwj-live-freddys-backroom',
    catalogNo: '05',
    title: 'Live at Freddy’s Backroom',
    ensemble: 'The Karl Walters Jr Trio',
    role: 'Leader · Composer · Trombone',
    year: '2009',
    categories: ['live', 'ensembles'],
    formatLabel: 'Bandcamp Live Release',
    summary:
      'Brooklyn club set captured live at Freddy’s Backroom, featured on music.kwjtrio.com — stretching the Trio’s compositions into freewheeling room interplay.',
    linerNotes:
      'Recorded live at Freddy’s Backroom in Brooklyn, NY and released via The Karl Walters Jr Trio’s Bandcamp catalog (music.kwjtrio.com).',
    bandcamp: {
      albumId: '1331161635',
      title: 'Live at Freddy’s Backroom by The Karl Walters Jr Trio',
      href: 'https://music.kwjtrio.com/album/live-at-freddys-backroom',
    },
    links: [
      {
        label: 'Stream on music.kwjtrio.com',
        href: 'https://music.kwjtrio.com/album/live-at-freddys-backroom',
      },
    ],
  },
  {
    id: 'kwj-live-trash-bar',
    catalogNo: '04',
    title: 'Live at the Trash Bar (7-11-08)',
    ensemble: 'The Karl Walters Jr Trio',
    role: 'Leader · Composer · Trombone',
    year: 'Jul 2008',
    categories: ['live', 'ensembles'],
    formatLabel: 'Bandcamp Live Release',
    summary:
      'High-energy Williamsburg live set from July 11, 2008 at the Trash Bar, featured on music.kwjtrio.com.',
    linerNotes:
      'Recorded live at the Trash Bar in Williamsburg, Brooklyn on July 11, 2008 — part of The Karl Walters Jr Trio’s Bandcamp live series.',
    bandcamp: {
      albumId: '1857676475',
      title: 'Live at the Trash Bar (7-11-08) by The Karl Walters Jr Trio',
      href: 'https://music.kwjtrio.com/album/live-at-the-trash-bar-7-11-08',
    },
    links: [
      {
        label: 'Stream on music.kwjtrio.com',
        href: 'https://music.kwjtrio.com/album/live-at-the-trash-bar-7-11-08',
      },
    ],
  },
  {
    id: 'kwj-live-parkside-lounge',
    catalogNo: '03',
    title: 'Live at the Parkside Lounge',
    ensemble: 'The Karl Walters Jr Trio',
    role: 'Leader · Composer · Trombone',
    year: '2008',
    categories: ['live', 'ensembles'],
    formatLabel: 'Bandcamp Live Release',
    summary:
      'Lower East Side live recording from the Parkside Lounge, featured on music.kwjtrio.com.',
    linerNotes:
      'Captured live at the Parkside Lounge in Manhattan, showcasing the Trio’s tight compositional twists and spontaneous ensemble detours.',
    bandcamp: {
      albumId: '804011742',
      title: 'Live at the Parkside Lounge by The Karl Walters Jr Trio',
      href: 'https://music.kwjtrio.com/album/live-at-the-parkside-lounge',
    },
    links: [
      {
        label: 'Stream on music.kwjtrio.com',
        href: 'https://music.kwjtrio.com/album/live-at-the-parkside-lounge',
      },
    ],
  },
  {
    id: 'kwj-super-happy-fun-land',
    catalogNo: '02',
    title: 'Live at Super Happy Fun Land (2-16-07)',
    ensemble: 'The Karl Walters Jr Trio',
    role: 'Leader · Composer · Trombone',
    year: 'Feb 2007',
    categories: ['live', 'ensembles'],
    formatLabel: 'Live Archive',
    summary:
      'Early 11-track live set capturing the Trio’s raw energy and evolving original repertoire shortly after Westbrook’s move to Brooklyn — playable directly track by track.',
    linerNotes:
      'An archival February 16, 2007 live recording featuring early versions of Can We Go Back Where We Began? pieces alongside unreleased originals, streamed directly from the kwjtrio.com archive.',
    audioClips: [
      {
        id: 'shfl-01',
        title: '01 · Fluxura',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/01%20Fluxura.mp3`,
      },
      {
        id: 'shfl-02',
        title: '02 · Believe',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/02%20Believe.mp3`,
      },
      {
        id: 'shfl-03',
        title: '03 · Thoughts on the End of Winter',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/03%20Thoughts%20on%20the%20End%20of%20Winter.mp3`,
      },
      {
        id: 'shfl-04',
        title: '04 · Man in the Raindrop',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/04%20Man%20in%20the%20Raindrop.mp3`,
      },
      {
        id: 'shfl-05',
        title: '05 · Precipice of a Moment',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/05%20Precipice%20of%20a%20Moment.mp3`,
      },
      {
        id: 'shfl-06',
        title: '06 · Forget About',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/06%20Forget%20About.mp3`,
      },
      {
        id: 'shfl-07',
        title: '07 · Cait’s Park',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/07%20Cait's%20Park.mp3`,
      },
      {
        id: 'shfl-08',
        title: '08 · Physical Science / Off Balance',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/08%20Physical%20Science_Off%20Balance.mp3`,
      },
      {
        id: 'shfl-09',
        title: '09 · In Search of Something New',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/09%20In%20Search%20of%20Something%20New.mp3`,
      },
      {
        id: 'shfl-10',
        title: '10 · Someday I’ll Travel',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/10%20Someday%20I'll%20Travel.mp3`,
      },
      {
        id: 'shfl-11',
        title: '11 · Late at Night I Lay Awake',
        ensemble: 'The Karl Walters Jr Trio',
        date: 'Feb 16, 2007',
        venue: 'Super Happy Fun Land',
        src: `${SHFL_BASE}/11%20Late%20at%20Night%20I%20Lay%20Awake.mp3`,
      },
    ],
    links: [{ label: 'Live Archive (kwjtrio.com)', href: 'https://kwjtrio.com/' }],
  },
  {
    id: 'dance-and-bennington',
    catalogNo: '01',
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

export const ALL_LIVE_CLIPS: readonly AudioClipRef[] = MUSICAL_WORKS.flatMap(
  (work) => work.audioClips ?? [],
);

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
