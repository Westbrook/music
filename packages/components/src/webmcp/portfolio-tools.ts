import {
  MUSICAL_WORKS,
  UPCOMING_SHOWS,
  type MusicalWork,
  type UpcomingShow,
  type WorkCategory,
} from '../data/catalog.js';

interface WebMcpToolDefinition {
  readonly name: string;
  readonly description: string;
  readonly inputSchema: Record<string, unknown>;
  readonly annotations?: {
    readonly readOnlyHint?: boolean;
  };
  readonly execute: (input?: Record<string, unknown>) => unknown;
}

interface WebMcpContext {
  registerTool: (
    tool: WebMcpToolDefinition,
    options?: { readonly signal?: AbortSignal },
  ) => unknown;
}

interface BandSummary {
  readonly name: string;
  readonly roles: readonly string[];
  readonly years: readonly string[];
  readonly releaseCount: number;
  readonly releases: readonly string[];
}

const VALID_CATEGORIES = new Set<WorkCategory>(['all', 'albums', 'solo', 'ensembles', 'live']);

function getModelContext(): WebMcpContext | null {
  if (typeof document !== 'undefined') {
    const docCtx = (document as Document & { modelContext?: WebMcpContext }).modelContext;
    if (docCtx && typeof docCtx.registerTool === 'function') {
      return docCtx;
    }
  }
  if (typeof navigator !== 'undefined') {
    const navCtx = (navigator as Navigator & { modelContext?: WebMcpContext }).modelContext;
    if (navCtx && typeof navCtx.registerTool === 'function') {
      return navCtx;
    }
  }
  return null;
}

function normalizeQuery(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function serializeWork(work: MusicalWork) {
  return {
    id: work.id,
    catalogNo: work.catalogNo,
    title: work.title,
    ensemble: work.ensemble,
    role: work.role,
    year: work.year,
    categories: work.categories,
    formatLabel: work.formatLabel,
    summary: work.summary,
    linerNotes: work.linerNotes,
    personnel: work.personnel ?? null,
    tracks: work.tracks ?? [],
    links: work.links,
  };
}

function serializeEvent(show: UpcomingShow) {
  return {
    id: show.id,
    date: show.date,
    time: show.time,
    project: show.project,
    venue: show.venue,
    location: show.location,
    href: show.href,
    note: show.note ?? null,
  };
}

export function queryReleases(input: Record<string, unknown> = {}) {
  const rawCategory = typeof input.category === 'string' ? input.category : 'all';
  const category: WorkCategory = VALID_CATEGORIES.has(rawCategory as WorkCategory)
    ? (rawCategory as WorkCategory)
    : 'all';
  const q = normalizeQuery(input.query);

  const works = MUSICAL_WORKS.filter((work) => {
    if (category !== 'all' && !work.categories.includes(category)) {
      return false;
    }
    if (!q) {
      return true;
    }
    return [work.title, work.ensemble, work.role, work.year, work.summary, work.linerNotes]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  return {
    count: works.length,
    releases: works.map(serializeWork),
  };
}

export function queryBands(input: Record<string, unknown> = {}): {
  readonly count: number;
  readonly bands: readonly BandSummary[];
} {
  const q = normalizeQuery(input.query);
  const byBand = new Map<
    string,
    { roles: Set<string>; years: Set<string>; releases: string[] }
  >();

  for (const work of MUSICAL_WORKS) {
    let entry = byBand.get(work.ensemble);
    if (!entry) {
      entry = { roles: new Set(), years: new Set(), releases: [] };
      byBand.set(work.ensemble, entry);
    }
    entry.roles.add(work.role);
    entry.years.add(work.year);
    entry.releases.push(work.title);
  }

  const bands: BandSummary[] = [];
  for (const [name, entry] of byBand.entries()) {
    const summary: BandSummary = {
      name,
      roles: [...entry.roles],
      years: [...entry.years],
      releaseCount: entry.releases.length,
      releases: entry.releases,
    };
    if (
      !q ||
      [summary.name, ...summary.roles, ...summary.releases].join(' ').toLowerCase().includes(q)
    ) {
      bands.push(summary);
    }
  }

  return { count: bands.length, bands };
}

export function queryEvents(input: Record<string, unknown> = {}) {
  const q = normalizeQuery(input.query);
  const events = UPCOMING_SHOWS.filter((show) => {
    if (!q) {
      return true;
    }
    return [show.date, show.time, show.project, show.venue, show.location, show.note ?? '']
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  return {
    count: events.length,
    events: events.map(serializeEvent),
  };
}

export function getPortfolioWebMcpTools(): readonly WebMcpToolDefinition[] {
  return [
    {
      name: 'list_releases',
      description:
        'List Westbrook Johnson musical releases, albums, solo recordings, and archived live works, optionally filtered by category or search query.',
      inputSchema: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['all', 'albums', 'solo', 'ensembles', 'live'],
            description: 'Optional category filter.',
          },
          query: {
            type: 'string',
            description: 'Optional case-insensitive search text across title, ensemble, year, or notes.',
          },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (input) => queryReleases(input),
    },
    {
      name: 'list_bands',
      description:
        'List bands, ensembles, and projects Westbrook Johnson has performed or recorded with, including roles, years, and release counts.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Optional case-insensitive search text across band name, role, or release titles.',
          },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (input) => queryBands(input),
    },
    {
      name: 'list_events',
      description:
        'List upcoming live performances and events, including date, time, project, venue, location, and venue link.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Optional case-insensitive search text across date, project, venue, or location.',
          },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (input) => queryEvents(input),
    },
  ];
}

/**
 * Registers read-only WebMCP tools on document.modelContext (falling back to
 * deprecated navigator.modelContext for earlier previews). Returns a cleanup
 * function that aborts registration when the host element disconnects.
 */
export function registerPortfolioWebMcpTools(): () => void {
  const ctx = getModelContext();
  if (!ctx) {
    return () => {};
  }

  const controller = new AbortController();
  for (const tool of getPortfolioWebMcpTools()) {
    try {
      ctx.registerTool(tool, { signal: controller.signal });
    } catch {
      // Ignore duplicate registration or preview-API shape mismatches.
    }
  }

  return () => controller.abort();
}
