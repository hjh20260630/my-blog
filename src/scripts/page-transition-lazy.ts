/*
 * v1.25 page-transition lazy chunk: only imported while a transition curtain is on screen
 * (never on a plain page load).
 * - fx(): night-sky canvas — ~110 twinkling stars (half + ≤4 meteors on small screens/coarse
 *   pointers), random shooting stars with a white → light blue → purple tail and a glowing head;
 *   the rAF loop is stopped by the returned cleanup when the transition ends.
 * - stream(): fetch the target HTML and report real received bytes / total bytes.
 */

const TAU = Math.PI * 2;
const EST = 16384; // page-size estimate only when Content-Length is unavailable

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

  interface Meteor {
    x: number;
    y: number;
    vx: number;
    vy: number;
    len: number;
    life: number;
    grad: CanvasGradient;
    head: CanvasGradient;
  }
  const meteors: Meteor[] = [];
  const spawn = (): void => {
    if (meteors.length >= maxMeteors) return;
    const dir = Math.random() < 0.5 ? -1 : 1;
    const angle = 0.35 + Math.random() * 0.45;
    const speed = 640 + Math.random() * 420;
    const len = 130 + Math.random() * 130;
    const grad = ctx.createLinearGradient(0, 0, -len, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.28, 'rgba(125,211,252,0.85)');
    grad.addColorStop(0.62, 'rgba(167,139,250,0.5)');
    grad.addColorStop(1, 'rgba(139,92,246,0)');
    const head = ctx.createRadialGradient(0, 0, 0, 0, 0, 10);
    head.addColorStop(0, 'rgba(255,255,255,0.95)');
    head.addColorStop(0.35, 'rgba(147,197,253,0.55)');
    head.addColorStop(1, 'rgba(147,197,253,0)');
    const upwind = dir > 0 ? 0 : 1;
    meteors.push({
      x: (0.15 * upwind + Math.random() * 0.7) * w,
      y: Math.random() * 0.45 * h,
      vx: dir * Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len,
      life: 1.1 + Math.random() * 0.6,
      grad,
      head,
    });
  };

  let raf = 0;
  let last = performance.now();
  const t0 = last;
  let nextSpawn = 0;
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
      spawn();
      nextSpawn = t + 0.26 + Math.random() * 0.5;
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.life -= dt;
      if (m.life <= 0 || m.x < -220 || m.x > w + 220 || m.y > h + 220) {
        meteors.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(Math.atan2(m.vy, m.vx));
      ctx.strokeStyle = m.grad;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-m.len, 0);
      ctx.stroke();
      ctx.fillStyle = m.head;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(0, 0, 1.6, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    raf = requestAnimationFrame(frame);
  };
  spawn();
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
