/*
 * v1.25 page-transition lazy chunk: only imported while a transition curtain is on screen
 * (never on a plain page load).
 * - fx(): night-sky canvas — ~110 twinkling stars plus orderly meteors (55 stars and ≤4
 *   meteors on small screens/coarse pointers). Every meteor travels the same direction
 *   (32° upper-right → lower-left) at similar speed, on fixed lanes in the upper-right region,
 *   spawned on a steady ~0.65 s rhythm. Trails are layered with additive blending: a wide
 *   blue-violet halo, a tapered white → sky → blue → violet main tail, a white-hot inner core,
 *   fixed-seed embers drifting behind the tail, and a glowing head (faint outer glow + radial
 *   bloom + solid white core). Gradients are created per meteor and reused every frame; the
 *   rAF loop is stopped by the returned cleanup when the transition ends.
 * - stream(): fetch the target HTML and report real received bytes / total bytes.
 */

const TAU = Math.PI * 2;
const EST = 16384; // page-size estimate only when Content-Length is unavailable

const ANG = (32 * Math.PI) / 180;
const COS = Math.cos(ANG);
const SIN = Math.sin(ANG);
const DX = -COS;
const DY = SIN;
const ROT = Math.atan2(DY, DX);

// Entry lanes in the upper-right region (top edge, then right edge), cycled in this order.
const LANES: ReadonlyArray<readonly [number, number]> = [
  [0.56, -0.02],
  [0.77, -0.02],
  [1.02, 0.3],
  [0.67, -0.02],
  [0.88, -0.02],
  [1.02, 0.14],
];
const EMBER_COLORS = [
  'rgba(255,255,255,0.95)',
  'rgba(191,219,254,0.9)',
  'rgba(196,181,253,0.88)',
  'rgba(147,197,253,0.9)',
];

interface Ember {
  u: number; // position along the tail (about 0 head → 1 tip, a little beyond)
  o: number; // lateral offset -1..1
  r: number; // radius
  p: number; // fixed phase seed
  d: number; // backward drift px/s
  c: string; // colour
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  max: number;
  tw: number; // main tail width at the head
  hw: number; // halo width at the head
  cw: number; // inner core width at the head
  bloomR: number;
  coreR: number;
  tg: CanvasGradient;
  hg: CanvasGradient;
  cg: CanvasGradient;
  bg: CanvasGradient;
  gg: CanvasGradient;
  embers: Ember[];
}

// Tapered cone in local space: full width at the head (0, 0), narrowing to a point at (-len, 0).
function cone(c: CanvasRenderingContext2D, len: number, wd: number): void {
  c.beginPath();
  c.moveTo(0, -wd / 2);
  c.quadraticCurveTo(-len * 0.42, -wd * 0.3, -len, 0);
  c.quadraticCurveTo(-len * 0.42, wd * 0.3, 0, wd / 2);
  c.closePath();
  c.fill();
}

export function fx(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const small = matchMedia('(max-width: 639px), (pointer: coarse)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const starCount = small ? 55 : 110;
  const maxMeteors = small ? 4 : 8;
  let w = innerWidth;
  let h = innerHeight;
  const resize = (): void => {
    w = innerWidth;
    h = innerHeight;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
  };
  resize();
  addEventListener('resize', resize);

  const palette = ['#ffffff', '#bfdbfe', '#c4b5fd'];
  const stars = Array.from({ length: starCount }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.5 + Math.random() * 1.1,
    a: 0.3 + Math.random() * 0.55,
    p: Math.random() * TAU,
    s: 1 + Math.random() * 1.4,
    col: palette[i % 5 === 3 ? 1 : i % 7 === 5 ? 2 : 0],
  }));

  const meteors: Meteor[] = [];
  let lane = 0;
  const spawn = (advance: number): void => {
    if (meteors.length >= maxMeteors) return;
    const [lx, ly] = LANES[lane++ % LANES.length];
    const speed = 290 + Math.random() * 40;
    const len = small ? 130 + Math.random() * 87 : 185 + Math.random() * 125;
    const tw = 4.4 + Math.random() * 1.4;
    const hw = tw * 2.6;
    const cw = tw * 0.46;
    const bloomR = 16 + Math.random() * 10;
    const coreR = 2.4 + Math.random();

    const tg = ctx.createLinearGradient(0, 0, -len, 0);
    tg.addColorStop(0, 'rgba(255,255,255,1)');
    tg.addColorStop(0.08, 'rgba(224,242,254,0.98)');
    tg.addColorStop(0.26, 'rgba(147,197,253,0.92)');
    tg.addColorStop(0.46, 'rgba(96,165,250,0.78)');
    tg.addColorStop(0.7, 'rgba(167,139,250,0.52)');
    tg.addColorStop(0.88, 'rgba(192,132,252,0.24)');
    tg.addColorStop(1, 'rgba(192,132,252,0)');

    const hg = ctx.createLinearGradient(0, 0, -len, 0);
    hg.addColorStop(0, 'rgba(147,197,253,0.28)');
    hg.addColorStop(0.3, 'rgba(139,92,246,0.2)');
    hg.addColorStop(0.65, 'rgba(124,58,237,0.09)');
    hg.addColorStop(1, 'rgba(124,58,237,0)');

    const cg = ctx.createLinearGradient(0, 0, -len * 0.32, 0);
    cg.addColorStop(0, 'rgba(255,255,255,1)');
    cg.addColorStop(0.45, 'rgba(224,242,254,0.9)');
    cg.addColorStop(1, 'rgba(191,219,254,0)');

    const bg = ctx.createRadialGradient(0, 0, 0, 0, 0, bloomR);
    bg.addColorStop(0, 'rgba(255,255,255,0.95)');
    bg.addColorStop(0.3, 'rgba(191,219,254,0.62)');
    bg.addColorStop(0.65, 'rgba(147,197,253,0.22)');
    bg.addColorStop(1, 'rgba(147,197,253,0)');

    const gg = ctx.createRadialGradient(0, 0, 0, 0, 0, bloomR * 1.7);
    gg.addColorStop(0, 'rgba(125,211,252,0.2)');
    gg.addColorStop(0.5, 'rgba(139,92,246,0.07)');
    gg.addColorStop(1, 'rgba(139,92,246,0)');

    const n = 6 + ((Math.random() * 5) | 0);
    const embers: Ember[] = [];
    for (let j = 0; j < n; j++) {
      embers.push({
        u: 0.12 + Math.random() * 1.05,
        o: Math.random() * 2 - 1,
        r: 0.9 + Math.random() * 0.8,
        p: Math.random() * TAU,
        d: 6 + Math.random() * 16,
        c: EMBER_COLORS[j % EMBER_COLORS.length],
      });
    }
    const life = small ? 2.2 + Math.random() * 0.3 : 2.2 + Math.random() * 0.6;
    meteors.push({
      x: lx * w + DX * advance,
      y: ly * h + DY * advance,
      vx: DX * speed,
      vy: DY * speed,
      len,
      life,
      max: life,
      tw,
      hw,
      cw,
      bloomR,
      coreR,
      tg,
      hg,
      cg,
      bg,
      gg,
      embers,
    });
  };

  let raf = 0;
  let last = performance.now();
  const t0 = last;
  // Steady cadence: 0.65 s ± 0.07 s desktop, 0.68 s ± 0.05 s small (caps at 4 in flight).
  const gap = (): number =>
    small ? 0.68 + (Math.random() * 0.1 - 0.05) : 0.65 + (Math.random() * 0.14 - 0.07);
  let nextSpawn = gap();
  const frame = (now: number): void => {
    const t = (now - t0) / 1000;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      ctx.globalAlpha = s.a * (0.6 + 0.4 * Math.sin(t * s.s + s.p));
      ctx.fillStyle = s.col;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (t >= nextSpawn) {
      spawn(0);
      nextSpawn = t + gap();
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.life -= dt;
      if (m.life <= 0 || m.x + m.len * COS < 0 || m.y - m.len * SIN > h) {
        meteors.splice(i, 1);
        continue;
      }
      const fade = Math.min(1, m.life / 0.55);
      const age = m.max - m.life;
      const spread = 0.3 + 0.7 * Math.min(1, age / 1.6);
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(ROT);
      ctx.globalAlpha = fade;
      // A — outer soft halo, B — main tapered tail, C — white-hot inner core.
      ctx.fillStyle = m.hg;
      cone(ctx, m.len, m.hw);
      ctx.fillStyle = m.tg;
      cone(ctx, m.len, m.tw);
      ctx.fillStyle = m.cg;
      cone(ctx, m.len * 0.32, m.cw);
      // D — embers drifting behind the tail (fixed per-meteor seeds).
      for (const e of m.embers) {
        ctx.globalAlpha =
          fade * (1 - e.u * 0.4) * (0.62 + 0.3 * Math.sin(t * 3.1 + e.p * 2.3));
        ctx.fillStyle = e.c;
        ctx.beginPath();
        ctx.arc(
          -e.u * m.len - age * e.d + Math.sin(t * 1.7 + e.p) * 2,
          e.o * (2 + e.u * 8) * spread + Math.sin(t * 2.3 + e.p * 1.9) * 1.5,
          e.r,
          0,
          TAU,
        );
        ctx.fill();
      }
      // E — head: faint outer glow, radial bloom, solid white core.
      ctx.globalAlpha = fade;
      ctx.fillStyle = m.gg;
      ctx.beginPath();
      ctx.arc(0, 0, m.bloomR * 1.7, 0, TAU);
      ctx.fill();
      ctx.fillStyle = m.bg;
      ctx.beginPath();
      ctx.arc(0, 0, m.bloomR, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(0, 0, m.coreR, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    raf = requestAnimationFrame(frame);
  };
  spawn(w * 0.05);
  spawn(w * 0.13);
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('resize', resize);
  };
}

// Stream the target HTML and report real received bytes / total bytes.
export async function stream(href: string, onProgress: (p: number) => void): Promise<void> {
  const ctl = new AbortController();
  const abort = window.setTimeout(() => ctl.abort(), 12000);
  try {
    const res = await fetch(href, {
      credentials: 'same-origin',
      headers: { Accept: 'text/html' },
      signal: ctl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const enc = res.headers.get('content-encoding');
    const rawLen = Number(res.headers.get('content-length')) || 0;
    // Content-Length is only exact when the body is not transfer-compressed; when it describes a
    // gzip body (or is missing on chunked responses) use a meaningful estimate and say so.
    const exact = !enc && rawLen > 0;
    const guess = !exact && rawLen > 0 ? rawLen * 3.2 : EST;
    if (!res.body) {
      await res.text();
      onProgress(1);
      return;
    }
    const reader = res.body.getReader();
    let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      got += value.byteLength;
      onProgress(exact ? Math.min(0.99, got / rawLen) : Math.min(0.95, got / guess));
    }
    onProgress(1);
  } finally {
    clearTimeout(abort);
  }
}
