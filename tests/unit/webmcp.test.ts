import { describe, expect, it } from 'vitest';
import {
  getPortfolioWebMcpTools,
  queryBands,
  queryEvents,
  queryReleases,
} from '../../packages/components/src/webmcp/portfolio-tools.js';

describe('WebMCP portfolio tools', () => {
  it('exposes read-only list_releases, list_bands, and list_events tools', () => {
    const tools = getPortfolioWebMcpTools();
    expect(tools.map((t) => t.name)).toEqual(['list_releases', 'list_bands', 'list_events']);
    for (const tool of tools) {
      expect(tool.annotations?.readOnlyHint).toBe(true);
      expect(typeof tool.execute).toBe('function');
    }
  });

  it('filters releases by category and query', () => {
    const all = queryReleases();
    expect(all.count).toBeGreaterThan(0);

    const albums = queryReleases({ category: 'albums' });
    expect(albums.count).toBeGreaterThan(0);
    expect(albums.releases.every((r) => r.categories.includes('albums'))).toBe(true);

    const soundwrds = queryReleases({ query: 'soundwrds' });
    expect(soundwrds.count).toBe(1);
    expect(soundwrds.releases[0]?.title).toBe('SOUNDWRDS');
  });

  it('derives band summaries from musical works', () => {
    const all = queryBands();
    expect(all.count).toBeGreaterThan(0);

    const kwj = queryBands({ query: 'Karl Walters' });
    expect(kwj.count).toBe(1);
    expect(kwj.bands[0]?.releaseCount).toBeGreaterThan(1);
  });

  it('returns and filters upcoming events', () => {
    const all = queryEvents();
    expect(all.count).toBe(4);

    const may = queryEvents({ query: 'May 11' });
    expect(may.count).toBe(1);
    expect(may.events[0]?.venue).toBe('DADA');
    expect(may.events[0]?.time).toBe('8:00 PM');
  });
});
