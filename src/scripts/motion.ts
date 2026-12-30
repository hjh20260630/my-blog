/*
 * v1.11/v1.12/v1.13 page motion (no dependencies):
 * - curtain reveal on the first homepage load of a session: the DOM + html.curtain-armed come from the
 *   tiny inline script in BaseLayout; we time the content staircase and (v1.13) dissolve the curtain
 *   into drifting canvas particles instead of sliding it away
 * - one-shot scroll reveal for [data-reveal] elements (fade + 14px rise, IntersectionObserver, once)
 * - pointer-following 3D tilt + shine for .project-item cards on fine pointers
 * Hidden states only exist while this script runs; reduced motion disables everything.
 */

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

// ---------- one-shot reveal + curtain staircase ----------
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const REVEAL_MS = 520;
const REVEAL_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const REVEAL_RISE = '0 14px';
const STAGGER_MS = 70;
// Curtain: holds 0.9 s, then the particle dissolve runs for 1.0 s; content tiers rise 0.12 s apart,
// starting 60 ms before the dissolve so the page surfaces behind the breaking particles.
const CURTAIN_HOLD = 900;
const CURTAIN_LEAD = 60;
const CURTAIN_STEP = 120;
const CURTAIN_MS = 600;
const CURTAIN_RISE = '0 20px';
let revealOn = false;
let tierAnims: Animation[] = [];

function stagger(el: HTMLElement): number {
  return (Number(el.style.getPropertyValue('--card-index')) || 0) * STAGGER_MS;
}

function reveal(el: HTMLElement): void {
  el.classList.remove('reveal-pending');
  if (typeof el.animate !== 'function') return;
  el.animate(
    [
      { opacity: 0, translate: REVEAL_RISE },
      { opacity: 1, translate: '0 0' },
    ],
    { duration: REVEAL_MS, delay: stagger(el), easing: REVEAL_EASE, fill: 'backwards' },
  );
}

function riseTier(el: Element, delay: number): void {
  if (typeof el.animate !== 'function') return;
  tierAnims.push(
    el.animate(
      [
        { opacity: 0, translate: CURTAIN_RISE },
        { opacity: 1, translate: '0 0' },
      ],
      { duration: CURTAIN_MS, delay, easing: REVEAL_EASE, fill: 'backwards' },
    ),
  );
}

function playCurtainStaircase(curtain: HTMLElement, firstScreen: HTMLElement[]): void {
  // All delays are aligned to the moment the inline script armed the curtain (data-t0).
  const t0 = Number(curtain.dataset.t0) || performance.now();
  const base = t0 + CURTAIN_HOLD - CURTAIN_LEAD;
  const at = (offset: number): number => Math.max(0, base + offset - performance.now());
  // Tier 1: hero kicker + identity line (0.00 s) · Tier 2: hero name + actions (+0.12 s)
  for (const el of Array.from(document.querySelectorAll<HTMLElement>('.hero-enter'))) {
    const index = Number(el.style.getPropertyValue('--enter-index')) || 0;
    riseTier(el, at(index < 2 ? 0 : CURTAIN_STEP));
  }
  // Tier 3: 简介 (+0.24 s) · Tier 4: 项目 heading + cards (+0.36 s, cards keep their 70 ms stagger)
  for (const el of firstScreen) {
    const kind = el.dataset.reveal;
    if (kind === 'summary') riseTier(el, at(CURTAIN_STEP * 2));
    else if (kind === 'projects-head') riseTier(el, at(CURTAIN_STEP * 3));
    else riseTier(el, at(CURTAIN_STEP * 3 + stagger(el)));
  }
}

// ---------- v1.13 curtain particle dissolve ----------
const CURTAIN_WORD = 'LIUHUANG';
const DISSOLVE_MS = 1000;
const TEXT_COLORS = ['#eaf6ee', '#d9f5e6', '#b8ffdc', '#9fe8cf', '#f4fffa'];
const DUST_COLORS = ['#b8ffdc', '#8fe6cc', '#5fbfa5', '#3d7a68', '#2b6553', '#1f4a3d', '#c9f2ff'];

interface DissolveParticle {
  x: number;
  y: number;
  ux: number;
  uy: number;
  rad: number;
  up: number;
  side: number;
  amp: number;
  freq: number;
  phase: number;
  delay: number;
  dur: number;
  size: number;
  alpha: number;
  twinkle: number;
  fill: string;
}

interface DissolveSample {
  particles: DissolveParticle[];
  dpr: number;
}

let curtainCleanup: (() => void) | null = null;

function stopCurtain(): void {
  const cleanup = curtainCleanup;
  curtainCleanup = null;
  cleanup?.();
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/*
 * Rasterise the curtain word (and its thin rule) once, then keep a sparse set of opaque pixels as
 * particles plus a little ambient dust. Everything is preallocated here; the rAF loop only mutates
 * numbers, so there are no per-frame allocations besides a single opacity string.
 */
function sampleDissolve(curtain: HTMLElement, word: HTMLElement | null, vw: number, vh: number): DissolveSample | null {
  const textNode = word?.firstChild;
  if (!curtain.isConnected || !word || !textNode || textNode.nodeType !== 3) return null;
  const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
  const rand = mulberry32(((vw * 73856093) ^ (vh * 19349663) ^ 0x9e3779b9) >>> 0);
  const wordRect = word.getBoundingClientRect();
  const range = document.createRange();
  range.selectNodeContents(textNode);
  const textRect = range.getBoundingClientRect();
  if (textRect.width < 2 || textRect.height < 2) return null;
  const cs = getComputedStyle(word);
  const fontSize = parseFloat(cs.fontSize) || 24;
  const spacingPx = parseFloat(cs.letterSpacing) || 0;

  // Mask region: the word plus the rule above it, in CSS pixels.
  const pad = 8;
  const rx = Math.max(0, Math.floor(Math.min(wordRect.left, textRect.left) - pad));
  const ry = Math.max(0, Math.floor(wordRect.top - 3));
  const rw = Math.min(vw - rx, Math.ceil(Math.max(wordRect.right, textRect.right) + pad - rx));
  const rh = Math.min(vh - ry, Math.ceil(textRect.bottom + 6 - ry));
  if (rw < 4 || rh < 4) return null;

  const mask = document.createElement('canvas');
  mask.width = rw;
  mask.height = rh;
  const mctx = mask.getContext('2d', { willReadFrequently: true });
  if (!mctx) return null;

  // Thin rule above the word (same geometry as .curtain-word::before).
  const lineW = Math.min(40, Math.max(26, vw * 0.05));
  const lineX = wordRect.left - rx + (wordRect.width - lineW) * 0.5;
  const lineY = wordRect.top - ry + 0.5;
  const grad = mctx.createLinearGradient(lineX, 0, lineX + lineW, 0);
  grad.addColorStop(0, 'rgba(233,245,238,0)');
  grad.addColorStop(0.5, 'rgba(233,245,238,0.55)');
  grad.addColorStop(1, 'rgba(233,245,238,0)');
  mctx.fillStyle = grad;
  mctx.fillRect(lineX, lineY, lineW, 1);

  // Text: draw it where the DOM text sits so particles start exactly on the letters.
  mctx.fillStyle = '#fff';
  mctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  mctx.textAlign = 'left';
  mctx.textBaseline = 'alphabetic';
  const ascent = mctx.measureText(CURTAIN_WORD).fontBoundingBoxAscent || fontSize * 0.8;
  const baseline = textRect.top + ascent - ry;
  let nativeSpacing = false;
  if ('letterSpacing' in mctx) {
    try {
      (mctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing;
      nativeSpacing = true;
    } catch {
      nativeSpacing = false;
    }
  }
  if (nativeSpacing) {
    mctx.fillText(CURTAIN_WORD, textRect.left - rx, baseline);
  } else {
    let x = textRect.left - rx;
    for (const ch of CURTAIN_WORD) {
      mctx.fillText(ch, x, baseline);
      x += mctx.measureText(ch).width + spacingPx;
    }
  }

  let pixels: Uint8ClampedArray;
  try {
    pixels = mctx.getImageData(0, 0, rw, rh).data;
  } catch {
    return null;
  }
  const candX: number[] = [];
  const candY: number[] = [];
  const candA: number[] = [];
  for (let y = 0; y < rh; y++) {
    const row = y * rw * 4;
    for (let x = 0; x < rw; x++) {
      const a = pixels[row + x * 4 + 3];
      if (a > 32) {
        candX.push(x);
        candY.push(y);
        candA.push(a);
      }
    }
  }
  if (!candX.length) return null;

  const particles: DissolveParticle[] = [];
  const cx = vw * 0.5;
  const cy = vh * 0.5;
  const mobile = vw < 640;
  const targetText = mobile ? 760 : 1800;
  const dustCount = Math.round(Math.min(1000, Math.max(440, (vw * vh) / 1150)));
  const pick = Math.min(1, targetText / candX.length);

  // Text particles: start on the glyph pixels, drift outward + up, twinkle briefly, then fade.
  for (let i = 0; i < candX.length; i++) {
    if (pick < 1 && rand() > pick) continue;
    const x = rx + candX[i] + (rand() - 0.5) * 0.9;
    const y = ry + candY[i] + (rand() - 0.5) * 0.9;
    const dx = x - cx;
    const dy = y - cy;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
    const delay = rand() * 60;
    particles.push({
      x,
      y,
      ux: dx / dist,
      uy: dy / dist,
      rad: dist * (0.09 + rand() * 0.2),
      up: 14 + rand() * 46,
      side: (rand() - 0.5) * 22,
      amp: 2.5 + rand() * 8,
      freq: 1.1 + rand() * 1.8,
      phase: rand() * Math.PI * 2,
      delay,
      dur: DISSOLVE_MS - delay - 20 - rand() * 40,
      size: 0.95 + rand() * 0.8 + (rand() < 0.05 ? 0.9 : 0),
      alpha: Math.min(1, 0.5 + (candA[i] / 255) * 0.6),
      twinkle: 0.35 + rand() * 0.35,
      fill: TEXT_COLORS[(rand() * TEXT_COLORS.length) | 0],
    });
  }

  // Ambient dust: mostly in the central glow, some across the whole backdrop.
  for (let i = 0; i < dustCount; i++) {
    let x: number;
    let y: number;
    if (rand() < 0.45) {
      x = cx + (rand() + rand() - 1) * vw * 0.62;
      y = cy + (rand() + rand() - 1) * vh * 0.46;
    } else {
      x = rand() * vw;
      y = rand() * vh;
    }
    x = Math.min(vw, Math.max(0, x));
    y = Math.min(vh, Math.max(0, y));
    const dx = x - cx;
    const dy = y - cy;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
    const gx = dx / (vw * 0.5);
    const gy = dy / (vh * 0.38);
    const glow = Math.min(1, Math.sqrt(gx * gx + gy * gy));
    const delay = 30 + rand() * 130;
    particles.push({
      x,
      y,
      ux: dx / dist,
      uy: dy / dist,
      rad: 6 + rand() * 26 + dist * (0.04 + rand() * 0.1),
      up: 6 + rand() * 30,
      side: (rand() - 0.5) * 16,
      amp: 2 + rand() * 7,
      freq: 0.8 + rand() * 1.6,
      phase: rand() * Math.PI * 2,
      delay,
      dur: DISSOLVE_MS - delay - 30 - rand() * 50,
      size: 0.9 + rand() * 1.6,
      alpha: (0.14 + 0.28 * (1 - glow)) * (0.6 + rand() * 0.6),
      twinkle: 0.15 + rand() * 0.3,
      fill: DUST_COLORS[(rand() * DUST_COLORS.length) | 0],
    });
  }
  // Group by colour so the draw loop rarely switches fillStyle.
  particles.sort((p, q) => (p.fill < q.fill ? -1 : p.fill > q.fill ? 1 : 0));
  return { particles, dpr };
}

function setupCurtainDissolve(curtain: HTMLElement): void {
  if (curtainCleanup || !curtain.isConnected) return;
  const startAt = (Number(curtain.dataset.t0) || performance.now()) + CURTAIN_HOLD;
  const word = curtain.querySelector<HTMLElement>('.curtain-word');
  let alive = true;
  let raf = 0;
  let timer = 0;
  let hardStop = 0;
  let watchdog = 0;
  let framesStarted = false;
  let canvas: HTMLCanvasElement | null = null;
  let ctx: CanvasRenderingContext2D | null = null;
  let particles: DissolveParticle[] = [];
  let vw = 0;
  let vh = 0;
  let wordHidden = false;

  const finish = (): void => {
    if (!alive) return;
    alive = false;
    if (raf) cancelAnimationFrame(raf);
    if (timer) clearTimeout(timer);
    if (hardStop) clearTimeout(hardStop);
    if (watchdog) clearTimeout(watchdog);
    raf = 0;
    timer = 0;
    hardStop = 0;
    watchdog = 0;
    document.removeEventListener('visibilitychange', onVisibility);
    if (canvas) canvas.remove();
    canvas = null;
    ctx = null;
    particles = [];
    curtain.remove();
    root.classList.remove('curtain-armed');
    if (curtainCleanup === finish) curtainCleanup = null;
  };
  const onVisibility = (): void => {
    if (document.hidden) finish();
  };
  curtainCleanup = finish;
  document.addEventListener('visibilitychange', onVisibility);
  if (document.hidden) {
    finish();
    return;
  }

  // No canvas / 2D context / rAF: the CSS fallback fade handles the curtain, we only clean up.
  // If the canvas had already taken over (.curtain-live), fade the backdrop here instead.
  const fallback = (): void => {
    if (watchdog) {
      clearTimeout(watchdog);
      watchdog = 0;
    }
    const live = curtain.classList.contains('curtain-live');
    if (live) {
      curtain.style.transition = 'opacity 380ms ease';
      curtain.style.opacity = '0';
      if (word) word.style.opacity = '0';
    }
    timer = window.setTimeout(finish, Math.max(0, startAt + (live ? 860 : 700) - performance.now()));
  };

  try {
    if (typeof requestAnimationFrame !== 'function') {
      fallback();
      return;
    }
    // Append first so the canvas box is the real fixed viewport box (1 CSS px = 1 canvas unit).
    const cv = document.createElement('canvas');
    cv.className = 'curtain-particles';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    const box = cv.getBoundingClientRect();
    const vw = Math.round(box.width) || window.innerWidth || 1;
    const vh = Math.round(box.height) || window.innerHeight || 1;
    const sampled = sampleDissolve(curtain, word, vw, vh);
    const c2d = sampled ? cv.getContext('2d') : null;
    if (!sampled || !c2d) {
      cv.remove();
      fallback();
      return;
    }
    cv.width = Math.round(vw * sampled.dpr);
    cv.height = Math.round(vh * sampled.dpr);
    c2d.setTransform(sampled.dpr, 0, 0, sampled.dpr, 0, 0);
    particles = sampled.particles;
    canvas = cv;
    ctx = c2d;
    curtain.classList.add('curtain-live'); // disables the CSS fallback animation
  } catch {
    document.querySelectorAll('.curtain-particles').forEach((n) => n.remove());
    fallback();
    return;
  }
  // Hard stop: even if rAF stalls without a visibility change, the curtain clears on time.
  hardStop = window.setTimeout(finish, Math.max(0, startAt + DISSOLVE_MS + 120 - performance.now()));

  const frame = (now: number): void => {
    if (!alive || !ctx) return;
    framesStarted = true;
    try {
      const T = Math.max(0, now - startAt);
      if (T >= DISSOLVE_MS) {
        finish();
        return;
      }
      // Backdrop: lingers briefly so the first cracks show on dark, then melts away to reveal the page.
      const bgT = Math.min(1, Math.max(0, (T - 110) / 730));
      curtain.style.opacity = (1 - bgT * bgT * (3 - 2 * bgT)).toFixed(3);
      ctx.clearRect(0, 0, vw, vh);
      let fill = '';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const local = T - p.delay;
        const u = local <= 0 ? 0 : local / p.dur;
        if (u >= 1) continue;
        const m = u * Math.pow(u, 0.35);
        const wob = u * p.amp;
        const x = p.x + (p.ux * p.rad + p.side) * m + Math.sin(u * p.freq * 6.2832 + p.phase) * wob;
        const y = p.y + (p.uy * p.rad - p.up) * m + Math.cos(u * p.freq * 4.9 + p.phase) * wob * 0.55;
        const boost = 1 + p.twinkle * Math.exp(-u * 7);
        const a = p.alpha * (1 - Math.pow(u, 1.15)) * boost;
        if (a <= 0.012) continue;
        ctx.globalAlpha = a > 1 ? 1 : a;
        if (p.fill !== fill) {
          ctx.fillStyle = p.fill;
          fill = p.fill;
        }
        const s = p.size * (1 + 0.18 * Math.exp(-u * 8));
        ctx.fillRect(x - s * 0.5, y - s * 0.5, s, s);
      }
      ctx.globalAlpha = 1;
      // Swap the crisp DOM word for its particles within the same frame.
      if (!wordHidden) {
        if (word) word.style.opacity = '0';
        wordHidden = true;
      }
      raf = requestAnimationFrame(frame);
    } catch {
      finish();
    }
  };

  // Wake up just before the hold ends; the frame loop then drives the dissolve.
  timer = window.setTimeout(
    () => {
      timer = 0;
      if (!alive) return;
      try {
        raf = requestAnimationFrame(frame);
      } catch {
        fallback();
      }
    },
    Math.max(0, startAt - performance.now() - 24),
  );
  // Watchdog: if the first frame never runs (rAF silently broken), fade out gracefully instead.
  watchdog = window.setTimeout(
    () => {
      watchdog = 0;
      if (alive && !framesStarted) fallback();
    },
    Math.max(0, startAt + 420 - performance.now()),
  );
}

function startReveal(): void {
  if (revealOn || reduced.matches || !('IntersectionObserver' in window)) return;
  if (!revealEls.length && !root.classList.contains('curtain-armed')) return;
  revealOn = true;
  root.classList.add('motion-js');
  const vh = window.innerHeight || 1;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        reveal(entry.target as HTMLElement);
      }
    },
    { rootMargin: '0px 0px -7% 0px', threshold: 0.1 },
  );
  // Measure once up front, before any animation shifts the boxes.
  const firstScreen: HTMLElement[] = [];
  for (const el of revealEls) {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.96 && rect.bottom > 0) firstScreen.push(el);
    else {
      el.classList.add('reveal-pending');
      io.observe(el);
    }
  }
  const curtain = root.classList.contains('curtain-armed')
    ? document.querySelector<HTMLElement>('.curtain')
    : null;
  if (curtain) {
    playCurtainStaircase(curtain, firstScreen);
    setupCurtainDissolve(curtain);
  } else {
    for (const el of firstScreen) reveal(el);
  }
}

function stopReveal(): void {
  stopCurtain();
  for (const anim of tierAnims) anim.cancel();
  tierAnims = [];
  for (const el of revealEls) {
    el.classList.remove('reveal-pending');
    el.getAnimations().forEach((anim) => anim.cancel());
  }
  revealOn = false;
}

// ---------- 3D tilt + pointer shine ----------
const TILT_MAX = 6.5; // degrees
const cards = Array.from(document.querySelectorAll<HTMLElement>('.project-item'));
let tiltOn = false;
let active: HTMLElement | null = null;
let frame = 0;
let rect: DOMRect | null = null;
let pointerX = 0;
let pointerY = 0;

function applyTilt(): void {
  frame = 0;
  if (!active || !rect) return;
  const nx = Math.min(1, Math.max(0, (pointerX - rect.left) / rect.width)) - 0.5;
  const ny = Math.min(1, Math.max(0, (pointerY - rect.top) / rect.height)) - 0.5;
  active.style.setProperty('--tilt-x', `${(ny * -2 * TILT_MAX).toFixed(2)}deg`);
  active.style.setProperty('--tilt-y', `${(nx * 2 * TILT_MAX).toFixed(2)}deg`);
  active.style.setProperty('--shine-x', `${(nx * 100 + 50).toFixed(1)}%`);
  active.style.setProperty('--shine-y', `${(ny * 100 + 50).toFixed(1)}%`);
}

function resetTilt(): void {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  active?.classList.remove('is-tilting');
  active = null;
  rect = null;
}

function initTilt(): void {
  if (tiltOn || !cards.length || reduced.matches || !fine.matches) return;
  tiltOn = true;
  root.classList.add('tilt-ready');
  for (const card of cards) {
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      if (active !== card) {
        active = card;
        // Measure before the tilt transform starts, so the frame stays the untransformed box.
        rect = card.getBoundingClientRect();
        card.classList.add('is-tilting');
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(applyTilt);
    });
    card.addEventListener('pointerleave', () => {
      if (active === card) resetTilt();
    });
    card.addEventListener('pointercancel', () => {
      if (active === card) resetTilt();
    });
  }
  window.addEventListener('scroll', resetTilt, { passive: true });
  window.addEventListener('blur', resetTilt);
}

function stopTilt(): void {
  resetTilt();
  tiltOn = false;
  root.classList.remove('tilt-ready');
}

function syncMotion(): void {
  if (reduced.matches) stopReveal();
  else startReveal();
  stopTilt();
  if (!reduced.matches) initTilt();
}

try {
  syncMotion();
  reduced.addEventListener('change', syncMotion);
  fine.addEventListener('change', syncMotion);
} catch {
  // Motion is an enhancement; never break the page.
}

export {};
