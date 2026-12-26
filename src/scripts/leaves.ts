// Port of prototype/proto-script.js. Do not change any numeric constant.
import { icons } from '../data/icons';

interface Leaf {
  x: number; y: number; vx: number; vy: number;
  /** terminal velocity, px/s */
  v: number;
  /** sway phase */
  p: number;
  /** rotation, rad */
  r: number;
  /** scale */
  s: number;
  /** fill colour */
  c: string;
  /** settled */
  st: boolean;
  /** seconds during which the leaf cannot settle */
  free: number;
  /** settle order */
  n: number;
}
interface Line { l: number; r: number; y: number }
type Point = [x: number, y: number, time: number];
interface XY { clientX: number; clientY: number }

const G = 600;
const COLORS = ['#478559', '#7db582', '#a3c9a8', '#8a9a3b', '#2f6b45'];
const LEAF_CENTER = 8;
const LEAF_SCALE = 2.2;
const leafPath = new Path2D(icons.leaf.paths[0].d);

function start(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('#leaves');
  const power = document.querySelector<HTMLButtonElement>('#leaves-toggle');
  const heading = document.querySelector<HTMLHeadingElement>('h1');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !power || !heading || !ctx) return;

  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = Math.random;

  let pageHeight = 0;
  let lines: Line[] = [];
  let held: Leaf | null = null;
  let mx = 0;
  let my = 0;
  let play = !still;
  let eat = false;
  let trail: Point[] = [];
  let order = 0;
  let last = 0;

  const side = (): number => {
    const w = (innerWidth - 1120) / 2;
    if (w < 60) return R() * innerWidth;
    const x = R() * (w + 20);
    return R() < 0.5 ? x : innerWidth - x;
  };
  const make = (y: number): Leaf => ({
    x: side(), y, vx: 0, vy: 0,
    v: 55 + R() * 45, p: R() * 7, r: R() * 6, s: 0.7 + R() * 0.5,
    c: COLORS[Math.floor(R() * 5)] as string,
    st: false, free: 0, n: 0,
  });

  const size = (): void => {
    const d = devicePixelRatio || 1;
    canvas.width = innerWidth * d;
    canvas.height = innerHeight * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    pageHeight = document.body.scrollHeight;
    const range = document.createRange();
    range.selectNodeContents(heading);
    lines = Array.from(range.getClientRects()).map((q) => ({
      l: q.left, r: q.right, y: q.top + scrollY + q.height * 0.18,
    }));
  };
  addEventListener('resize', size);
  void document.fonts.ready.then(size);
  size();

  const leaves = Array.from({ length: innerWidth < 640 ? 12 : 36 }, (_, i) => {
    const l = make(R() * pageHeight);
    const first = lines[0];
    if (i < 8 && first) {
      l.x = first.l + R() * (first.r - first.l);
      l.y = R() * 150;
    }
    return l;
  });

  const syncPower = (): void => power.setAttribute('aria-pressed', String(play));
  syncPower();
  power.addEventListener('click', () => {
    play = !play;
    held = null;
    root.classList.remove('leaf-grab', 'leaf-grabbing');
    syncPower();
  });

  const hit = (e: XY): Leaf | undefined =>
    play && !document.querySelector('dialog[open]')
      ? leaves.find((l) => Math.hypot(l.x - e.clientX, l.y - scrollY - e.clientY) < 11 * l.s + 3)
      : undefined;

  addEventListener('pointerdown', (e) => {
    const l = hit(e);
    eat = !!l;
    if (!l) return;
    e.preventDefault();
    held = l;
    trail = [];
    l.st = false;
    mx = e.clientX;
    my = e.clientY;
    root.classList.add('leaf-grabbing');
  }, true);
  addEventListener('click', (e) => {
    // e.detail === 0 means keyboard activation: never swallow it
    if (eat && e.detail !== 0) {
      e.preventDefault();
      e.stopPropagation();
    }
    eat = false;
  }, true);
  addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    if (touch && hit(touch)) e.preventDefault();
  }, { passive: false });
  addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    root.classList.toggle('leaf-grab', !held && !!hit(e));
  });

  const clamp900 = (v: number): number => Math.max(-900, Math.min(900, v));
  const drop = (): void => {
    if (held) {
      const now = performance.now();
      const p = trail.find((q) => now - q[2] < 90);
      if (p) {
        const d = Math.max(0.016, (now - p[2]) / 1000);
        held.vx = clamp900((mx - p[0]) / d);
        held.vy = clamp900((my - p[1]) / d);
      } else {
        held.vx = held.vy = 0;
      }
      held.free = 0.4;
      held = null;
    }
    root.classList.remove('leaf-grabbing');
  };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);

  const settle = (l: Leaf): void => {
    l.st = true;
    l.vx = l.vy = 0;
    l.n = ++order;
  };

  function update(now: number, dt: number): void {
    if (held) {
      trail.push([mx, my, now]);
      if (trail.length > 12) trail.shift();
    }
    for (const l of leaves) {
      if (l === held) {
        l.x = mx;
        l.y = my + scrollY;
        const q = trail[Math.max(0, trail.length - 4)];
        const speed = q ? Math.hypot(mx - q[0], my - q[1]) : 0;
        if (speed > 10) {
          for (const o of leaves) {
            if (o !== l && o.st && Math.hypot(o.x - l.x, o.y - l.y) < 24) {
              o.st = false;
              o.free = 3;
              o.vx = (o.x < innerWidth / 2 ? -1 : 1) * (320 + R() * 180);
              o.vy = -120;
            }
          }
        }
      } else if (!l.st) {
        const py = l.y;
        l.p += dt * 2;
        l.free -= dt;
        const k = l.vy < 0 ? 0.002 : G / (l.v * l.v);
        l.vy += (G - k * l.vy * Math.abs(l.vy)) * dt;
        l.vy = Math.min(l.vy, 900);
        l.vx *= Math.exp(-1.1 * dt);
        l.x += (l.vx + Math.sin(l.p) * 35) * dt;
        l.y += l.vy * dt;
        l.r += (Math.cos(l.p) * 1.6 + l.vx * 0.01) * dt;
        if (l.x < 8 || l.x > innerWidth - 8) {
          l.x = Math.max(8, Math.min(innerWidth - 8, l.x));
          l.vx *= -0.5;
        }
        if (
          l.free <= 0 && l.vy > 0 &&
          leaves.filter((o) => o.st).length < 22 &&
          lines.some((n) => l.x > n.l && l.x < n.r && py < n.y && l.y >= n.y)
        ) settle(l);
        if (l.y > pageHeight) Object.assign(l, make(-20));
      }
    }
    for (const l of leaves) {
      if (l.st || l === held || l.free > 0 || l.vy <= 0) continue;
      for (const o of leaves) {
        if (o === l || o === held) continue;
        const dx = l.x - o.x;
        const dy = l.y - o.y;
        if (Math.abs(dx) > 10 || Math.abs(dy) > 8) continue;
        if (o.st) {
          settle(l);
          break;
        }
        l.vx += dx * 0.6;
        o.vx -= dx * 0.6;
      }
    }
  }

  function draw(g: CanvasRenderingContext2D): void {
    const sorted = [...leaves].sort((a, b) => (a.st ? a.n : 1e9) - (b.st ? b.n : 1e9));
    for (const l of sorted) {
      const y = l.y - scrollY;
      if (y < -30 || y > innerHeight + 30) continue;
      g.save();
      g.translate(l.x, y);
      g.rotate(l.r);
      g.scale(l.s, l.s);
      g.scale(LEAF_SCALE, LEAF_SCALE);
      g.translate(-LEAF_CENTER, -LEAF_CENTER);
      g.fillStyle = l.c;
      g.globalAlpha = 0.9;
      g.fill(leafPath);
      g.restore();
    }
  }

  const tick = (now: number): void => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    if (play) {
      update(now, dt);
      draw(ctx);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

if (document.readyState === 'complete') start();
else addEventListener('load', start, { once: true });
export {};
