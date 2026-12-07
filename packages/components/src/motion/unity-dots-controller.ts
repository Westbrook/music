export interface BoundsRect {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

export interface DotBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

/**
 * Resolve elastic collision between a circle (center x, y, radius r) and an axis-aligned obstacle rect.
 * Returns true if a collision occurred and mutates the dot's position and velocity in place.
 */
export function resolveCircleRectCollision(dot: DotBody, rect: BoundsRect): boolean {
  const closestX = Math.max(rect.left, Math.min(dot.x, rect.right));
  const closestY = Math.max(rect.top, Math.min(dot.y, rect.bottom));
  const dx = dot.x - closestX;
  const dy = dot.y - closestY;
  const distSq = dx * dx + dy * dy;

  if (distSq >= dot.r * dot.r) {
    return false;
  }

  if (distSq > 0.0001) {
    const dist = Math.sqrt(distSq);
    const nx = dx / dist;
    const ny = dy / dist;
    const overlap = dot.r - dist;
    dot.x += nx * overlap;
    dot.y += ny * overlap;

    const vn = dot.vx * nx + dot.vy * ny;
    if (vn < 0) {
      dot.vx -= 2 * vn * nx;
      dot.vy -= 2 * vn * ny;
    }
    return true;
  }

  // Center is inside rect: push out along the shortest axis
  const penLeft = Math.abs(dot.x - rect.left);
  const penRight = Math.abs(rect.right - dot.x);
  const penTop = Math.abs(dot.y - rect.top);
  const penBottom = Math.abs(rect.bottom - dot.y);
  const minPen = Math.min(penLeft, penRight, penTop, penBottom);

  if (minPen === penLeft) {
    dot.x = rect.left - dot.r;
    dot.vx = -Math.abs(dot.vx);
  } else if (minPen === penRight) {
    dot.x = rect.right + dot.r;
    dot.vx = Math.abs(dot.vx);
  } else if (minPen === penTop) {
    dot.y = rect.top - dot.r;
    dot.vy = -Math.abs(dot.vy);
  } else {
    dot.y = rect.bottom + dot.r;
    dot.vy = Math.abs(dot.vy);
  }
  return true;
}

function circleOverlapsRect(x: number, y: number, r: number, rect: BoundsRect): boolean {
  const closestX = Math.max(rect.left, Math.min(x, rect.right));
  const closestY = Math.max(rect.top, Math.min(y, rect.bottom));
  const dx = x - closestX;
  const dy = y - closestY;
  return dx * dx + dy * dy < r * r;
}

/**
 * Find an open whitespace point inside container (width x height) that avoids all obstacle rects.
 * Prefers the upper-right whitespace pocket first, falling back to any open grid sample.
 */
export function findOpenSpawnPosition(
  width: number,
  height: number,
  r: number,
  obstacles: readonly BoundsRect[],
  existing: readonly DotBody[],
  seedIndex: number,
): { x: number; y: number } {
  const pad = r + 4;
  const usableW = Math.max(1, width - pad * 2);
  const usableH = Math.max(1, height - pad * 2);

  // Sample a deterministic grid biased from right-to-left, top-to-bottom (Reid Miles whitespace)
  const cols = 10;
  const rows = 6;
  const candidates: Array<{ x: number; y: number; score: number }> = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = cols - 1; col >= 0; col -= 1) {
      const x = pad + (usableW * (col + 0.5)) / cols;
      const y = pad + (usableH * (row + 0.5)) / rows;
      const hitsObstacle = obstacles.some((rect) => circleOverlapsRect(x, y, r + 2, rect));
      if (hitsObstacle) continue;

      const hitsDot = existing.some((other) => {
        const dx = x - other.x;
        const dy = y - other.y;
        const minDist = r + other.r + 4;
        return dx * dx + dy * dy < minDist * minDist;
      });
      if (hitsDot) continue;

      // Prefer right side and slightly varied vertical positions per dot index
      const targetRow = (seedIndex * 1.4) % rows;
      const score = col * 2 - Math.abs(row - targetRow);
      candidates.push({ x, y, score });
    }
  }

  if (candidates.length > 0) {
    candidates.sort((a, b) => b.score - a.score);
    const pick = candidates[Math.min(seedIndex, candidates.length - 1)];
    return { x: pick.x, y: pick.y };
  }

  // Fallback if viewport is ultra-tight: tuck into upper-right corner
  return {
    x: Math.max(pad, width - pad - seedIndex * (r * 0.6)),
    y: Math.min(height - pad, pad + seedIndex * (r * 0.5)),
  };
}

const INITIAL_VELOCITIES: ReadonlyArray<readonly [number, number]> = [
  [44, 31],
  [-38, 42],
  [35, -39],
  [-46, -28],
];

/**
 * Browser-only, SSR-safe 2D elastic bounce controller for the four Blue Note Unity dots.
 * Measures `.poster-upper` and its typography/stamp obstacles via ResizeObserver so the
 * dots continuously bounce strictly within the available responsive whitespace.
 */
export class UnityDotsController {
  private container: HTMLElement | null = null;
  private dots: HTMLElement[] = [];
  private obstacles: HTMLElement[] = [];
  private bodies: DotBody[] = [];
  private obstacleRects: BoundsRect[] = [];
  private width = 0;
  private height = 0;
  private rafId: number | null = null;
  private lastTimestamp = 0;
  private resizeObserver: ResizeObserver | null = null;
  private motionQuery: MediaQueryList | null = null;
  private motionListener: (() => void) | null = null;
  private visibilityListener: (() => void) | null = null;
  private paused = false;
  private playingBoost = false;
  private reducedMotion = false;

  public attach(
    container: HTMLElement,
    dots: HTMLElement[],
    obstacles: HTMLElement[],
  ): void {
    if (typeof window === 'undefined') return;
    this.detach();
    this.container = container;
    this.dots = dots;
    this.obstacles = obstacles;

    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.motionQuery.matches;
    this.motionListener = () => {
      this.reducedMotion = Boolean(this.motionQuery?.matches);
      if (this.reducedMotion) {
        this.stopLoop();
      } else if (!this.paused) {
        this.startLoop();
      }
    };
    this.motionQuery.addEventListener('change', this.motionListener);

    this.visibilityListener = () => {
      if (document.visibilityState === 'hidden') {
        this.stopLoop();
      } else if (!this.paused && !this.reducedMotion) {
        this.lastTimestamp = 0;
        this.startLoop();
      }
    };
    document.addEventListener('visibilitychange', this.visibilityListener);

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.measure(false);
      });
      this.resizeObserver.observe(container);
      for (const el of obstacles) {
        this.resizeObserver.observe(el);
      }
    }

    this.measure(true);
    if (!this.reducedMotion && !this.paused) {
      this.startLoop();
    }
  }

  public setPlaying(playing: boolean): void {
    this.playingBoost = playing;
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    if (paused) {
      this.stopLoop();
    } else if (!this.reducedMotion) {
      this.lastTimestamp = 0;
      this.startLoop();
    }
  }

  public measure(resetPositions: boolean): void {
    if (!this.container || this.dots.length === 0) return;
    const containerRect = this.container.getBoundingClientRect();
    if (containerRect.width <= 0 || containerRect.height <= 0) return;

    this.width = containerRect.width;
    this.height = containerRect.height;

    const margin = 0;
    this.obstacleRects = this.obstacles
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width > 0 && r.height > 0)
      .map((r) => ({
        left: r.left - containerRect.left - margin,
        top: r.top - containerRect.top - margin,
        right: r.right - containerRect.left + margin,
        bottom: r.bottom - containerRect.top + margin,
      }));

    const dotRadius = Math.max(8, (this.dots[0].getBoundingClientRect().width || 24) / 2);

    if (resetPositions || this.bodies.length !== this.dots.length) {
      const nextBodies: DotBody[] = [];
      for (let i = 0; i < this.dots.length; i += 1) {
        const spawn = findOpenSpawnPosition(
          this.width,
          this.height,
          dotRadius,
          this.obstacleRects,
          nextBodies,
          i,
        );
        const [vx, vy] = INITIAL_VELOCITIES[i % INITIAL_VELOCITIES.length];
        nextBodies.push({ x: spawn.x, y: spawn.y, vx, vy, r: dotRadius });
      }
      this.bodies = nextBodies;
    } else {
      // Keep existing dots inside the new bounds and clear of resized obstacles
      for (let i = 0; i < this.bodies.length; i += 1) {
        const body = this.bodies[i];
        body.r = dotRadius;
        body.x = Math.max(body.r, Math.min(this.width - body.r, body.x));
        body.y = Math.max(body.r, Math.min(this.height - body.r, body.y));
        for (const rect of this.obstacleRects) {
          resolveCircleRectCollision(body, rect);
        }
      }
    }

    this.paint();
  }

  private startLoop(): void {
    if (this.rafId !== null || typeof window === 'undefined') return;
    this.lastTimestamp = 0;
    const tick = (timestamp: number) => {
      if (this.paused || this.reducedMotion) {
        this.rafId = null;
        return;
      }
      if (this.lastTimestamp === 0) {
        this.lastTimestamp = timestamp;
      }
      const dt = Math.min(0.04, Math.max(0.001, (timestamp - this.lastTimestamp) / 1000));
      this.lastTimestamp = timestamp;
      this.step(dt);
      this.paint();
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private step(dt: number): void {
    const speedScale = this.playingBoost ? 1.55 : 1;

    for (const body of this.bodies) {
      body.x += body.vx * dt * speedScale;
      body.y += body.vy * dt * speedScale;

      // Bounce off container walls
      if (body.x - body.r < 0) {
        body.x = body.r;
        body.vx = Math.abs(body.vx);
      } else if (body.x + body.r > this.width) {
        body.x = this.width - body.r;
        body.vx = -Math.abs(body.vx);
      }

      if (body.y - body.r < 0) {
        body.y = body.r;
        body.vy = Math.abs(body.vy);
      } else if (body.y + body.r > this.height) {
        body.y = this.height - body.r;
        body.vy = -Math.abs(body.vy);
      }

      // Bounce off typography & stamp obstacles
      for (const rect of this.obstacleRects) {
        resolveCircleRectCollision(body, rect);
      }
    }

    // Elastic circle-circle bounces between the 4 dots
    for (let i = 0; i < this.bodies.length; i += 1) {
      for (let j = i + 1; j < this.bodies.length; j += 1) {
        const a = this.bodies[i];
        const b = this.bodies[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distSq = dx * dx + dy * dy;
        const minDist = a.r + b.r;
        if (distSq > 0.0001 && distSq < minDist * minDist) {
          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = (minDist - dist) / 2;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;

          const rvx = b.vx - a.vx;
          const rvy = b.vy - a.vy;
          const vn = rvx * nx + rvy * ny;
          if (vn < 0) {
            a.vx += vn * nx;
            a.vy += vn * ny;
            b.vx -= vn * nx;
            b.vy -= vn * ny;
          }
        }
      }
    }
  }

  private paint(): void {
    for (let i = 0; i < this.dots.length; i += 1) {
      const body = this.bodies[i];
      if (!body) continue;
      const x = body.x - body.r;
      const y = body.y - body.r;
      this.dots[i].style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
  }

  public detach(): void {
    this.stopLoop();
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    if (this.motionQuery && this.motionListener) {
      this.motionQuery.removeEventListener('change', this.motionListener);
      this.motionListener = null;
      this.motionQuery = null;
    }
    if (this.visibilityListener && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.visibilityListener);
      this.visibilityListener = null;
    }
    this.container = null;
    this.dots = [];
    this.obstacles = [];
  }
}
