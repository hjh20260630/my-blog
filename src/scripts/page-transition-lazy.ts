/*
 * v1.25 page-transition lazy chunk: only imported while a transition curtain is on screen
 * (never on a plain page load).
 * - fx(): starry night-sky canvas — ~110 slowly twinkling stars (55 on small screens / coarse
 *   pointers) over the curtain's deep blue-black gradient (see .pt-curtain in global.css).
 *   The whole sky is a pure function of (seed, t): a seeded mulberry32 PRNG draws every star's
 *   position, size, brightness, phase, twinkle speed and colour, and the alpha of each star is
 *   evaluated analytically from t. A handoff from the old page's cover to the new page's reveal
 *   therefore resumes the very same sky at its elapsed time: the new page starts from
 *   `elapsed + (now − wall)` so the stars continue twinkling instead of resetting.
 *   The rAF loop is stopped by the returned handle when the transition ends.
 * - stream(): fetch the target HTML and report real received bytes / total bytes.
 */

const TAU = Math.PI * 2;
const EST = 16384; // page-size estimate only when Content-Length is unavailable

export interface FxInit {
  seed?: number;
  /** fx time (ms) already elapsed when the sky is resumed on a new page. */
  elapsed?: number;
  /** Date.now() at which `elapsed` was sampled. */
  wall?: number;
}

export interface FxHandle {
  stop: () => void;
  state: () => { seed: number; elapsed: number; wall: number };
}

// Deterministic PRNG (mulberry32): the entire sky is a function of one 32-bit seed.
function prng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fx(canvas: HTMLCanvasElement, init: FxInit = {}): FxHandle {
  const seed = (
    typeof init.seed === 'number' && isFinite(init.seed)
      ? init.seed
      : Math.floor(Math.random() * 0x100000000)
  ) >>> 0;
  const startPerf = performance.now();
  // Sky time (s) when this document took over: elapsed at the handoff + real time since then.
  const base = init.wall ? Math.max(0, (init.elapsed || 0) + (Date.now() - init.wall)) / 1000 : 0;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { stop: () => {}, state: () => ({ seed, elapsed: base * 1000, wall: Date.now() }) };
  }
  const rand = prng(seed);
  const small = matchMedia('(max-width: 639px), (pointer: coarse)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const starCount = small ? 55 : 110;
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
    x: rand(),
    y: rand(),
    r: 0.5 + rand() * 1.1,
    a: 0.3 + rand() * 0.55,
    p: rand() * TAU,
    s: 1 + rand() * 1.4,
    col: palette[i % 5 === 3 ? 1 : i % 7 === 5 ? 2 : 0],
  }));

  let raf = 0;
  const frame = (now: number): void => {
    const t = base + (now - startPerf) / 1000;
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
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    stop: () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
    },
    state: () => ({
      seed,
      elapsed: Math.max(0, base * 1000 + (performance.now() - startPerf)),
      wall: Date.now(),
    }),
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
