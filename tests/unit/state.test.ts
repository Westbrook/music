import { describe, expect, it } from 'vitest';
import { createAudioManager } from '../../packages/components/src/audio/audio-manager.js';
import {
  ALL_LIVE_CLIPS,
  HARDWARE_RIG,
  MUSICAL_WORKS,
} from '../../packages/components/src/data/catalog.js';
import { createPortfolioStore } from '../../packages/components/src/state/portfolio-state.js';

describe('Portfolio signal state & central audio manager', () => {
  it('derives overdrive theme name when a guitar pedal is engaged', () => {
    const store = createPortfolioStore();
    expect(store.themeName.get()).toBe('blue-note-sleeve');

    store.muteId.set('cd-r');
    expect(store.currentMute.get().label).toBe('CD-R');
    expect(store.themeName.get()).toBe('blue-note-sleeve');

    store.pedalId.set('particle-1');
    expect(store.currentPedal.get().label).toBe('Red Panda Particle 1');
    expect(store.themeName.get()).toBe('blue-note-cyan');

    store.pedalId.set('bypass');
    expect(store.themeName.get()).toBe('blue-note-sleeve');
  });

  it('includes all documented hardware items in the rig catalog', () => {
    const allNames = HARDWARE_RIG.flatMap((g) => g.items.map((i) => i.name));
    expect(allNames).toContain('King 2B');
    expect(allNames).toContain('Giddings Chubasco Small Bore with Dragon’s Breath');
    expect(allNames).toContain('Harmon');
    expect(allNames).toContain('Plunger');
    expect(allNames).toContain('CD-R');
    expect(allNames).toContain('Chicago Stinger');
    expect(allNames).toContain('Boss ME-50');
    expect(allNames).toContain('Red Panda Particle 1');
  });

  it('filters musical works by category', () => {
    const store = createPortfolioStore();
    expect(store.filteredWorks.get().length).toBe(MUSICAL_WORKS.length);

    store.activeCategory.set('albums');
    const albums = store.filteredWorks.get();
    expect(albums.length).toBeGreaterThan(0);
    expect(albums.every((w) => w.categories.includes('albums'))).toBe(true);
  });

  it('tracks a single active audio track in CentralAudioManager', async () => {
    const manager = createAudioManager();
    expect(manager.snapshot.get().activeTrack).toBeNull();

    await manager.playClip(ALL_LIVE_CLIPS[0]);
    expect(manager.snapshot.get().activeTrack?.id).toBe(ALL_LIVE_CLIPS[0].id);

    await manager.playClip(ALL_LIVE_CLIPS[1]);
    expect(manager.snapshot.get().activeTrack?.id).toBe(ALL_LIVE_CLIPS[1].id);

    manager.playSynth('chicago-stinger', 'boss-me-50', 3, 'Chicago Stinger → Boss ME-50');
    expect(manager.snapshot.get().activeTrack?.kind).toBe('synth');

    manager.stop();
    expect(manager.snapshot.get().isPlaying).toBe(false);
  });

  it('isolates state across store instances for SSR safety', () => {
    const a = createPortfolioStore();
    const b = createPortfolioStore();
    a.muteId.set('plunger');
    expect(b.muteId.get()).toBe('open-bell');
  });

  it('maps slide positions 1 through 7 from Bb3 down to E3', () => {
    const store = createPortfolioStore();
    expect(store.slideNoteLabel.get()).toBe('1st · B♭3 (233.1 Hz)');
    store.slidePosition.set(7);
    expect(store.slideNoteLabel.get()).toBe('7th · E3 (164.8 Hz)');
  });

  it('spawns Unity dots in open whitespace and bounces them off typography obstacles', async () => {
    const { findOpenSpawnPosition, resolveCircleRectCollision } = await import(
      '../../packages/components/src/motion/unity-dots-controller.js'
    );
    const obstacle = { left: 0, top: 0, right: 320, bottom: 200 };
    const spawn = findOpenSpawnPosition(640, 220, 16, [obstacle], [], 0);
    expect(spawn.x).toBeGreaterThan(obstacle.right);

    const dot = { x: 330, y: 100, vx: -40, vy: 10, r: 16 };
    const hit = resolveCircleRectCollision(dot, obstacle);
    expect(hit).toBe(true);
    expect(dot.x).toBeGreaterThanOrEqual(obstacle.right + dot.r - 0.01);
    expect(dot.vx).toBeGreaterThan(0);
  });
});
