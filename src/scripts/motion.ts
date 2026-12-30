/*
 * v1.11–v1.15 page motion (no dependencies):
 * - homepage curtain entry (first load per session): the DOM + html.curtain-armed come from the tiny
 *   inline script in BaseLayout. v1.15 is two-stage: an idle curtain (slow drifting motes + "click or
 *   scroll to enter" hint, auto after 4.5 s) waits for a click / wheel / touch / key trigger, then
 *   dissolves into short-lived canvas particles (0.8 s) that drift toward the two ambient light
 *   sources while the content staircase rises; the backdrop and glows fade on the same easing curve
 * - one-shot scroll reveal for [data-reveal] elements (fade + 14px rise, IntersectionObserver, once)
 * - pointer-following 3D tilt + shine for .project-item cards on fine pointers
 * Hidden states only exist while this script runs; reduced motion disables everything.
 */

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
const coarse = window.matchMedia('(pointer: coarse)');

// ---------- one-shot reveal + curtain staircase ----------
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const REVEAL_MS = 520;
const REVEAL_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const REVEAL_RISE = '0 14px';
const STAGGER_MS = 70;
// v1.15 timing (all relative to the trigger moment t1): the curtain idles up to 4.5 s, then the
// particle dissolve runs 0.8 s; content tiers start rising 150 ms after the trigger and step 80 ms
// apart. The rise uses the same easing curve as the particles (cubic-bezier(0.33, 1, 0.68, 1) == JS
// easeOutCubic below) and 760 ms so the last tier settles at t1 + 1.15 s.
const IDLE_MS = 4500;
const STAIR_DELAY = 150;
const CURTAIN_STEP = 80;
const CURTAIN_MS = 760;
const CURTAIN_RISE = '0 20px';
const CURTAIN_EASE = 'cubic-bezier(0.33, 1, 0.68, 1)';
let revealOn = false;
let tierAnims: Animation[] = [];

// Particle motion and opacity use the same curve as the content tiers: with f = 1 - u (u = local
// progress), eased progress e = 1 - f³ (easeOutCubic) and opacity = alpha0 * f³ (monotonic fade).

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
      { duration: CURTAIN_MS, delay, easing: CURTAIN_EASE, fill: 'backwards' },
    ),
  );
}

function playCurtainStaircase(firstScreen: HTMLElement[], triggerAt: number): void {
  const base = triggerAt + STAIR_DELAY;
  const at = (offset: number): number => Math.max(0, base + offset - performance.now());
  // Tier 1: hero kicker + identity line (t1+150) · Tier 2: hero name + actions (+80 ms)
  for (const el of Array.from(document.querySelectorAll<HTMLElement>('.hero-enter'))) {
    const index = Number(el.style.getPropertyValue('--enter-index')) || 0;
    riseTier(el, at(index < 2 ? 0 : CURTAIN_STEP));
  }
  // Tier 3: 简介 (+160 ms) · Tier 4: 项目 heading + cards (+240 ms, same beat so all settle by 1.15 s)
  for (const el of firstScreen) {
    const kind = el.dataset.reveal;
    riseTier(el, at(kind === 'summary' ? CURTAIN_STEP * 2 : CURTAIN_STEP * 3));
  }
}

// ---------- v1.13–v1.15 curtain particles ----------
const CURTAIN_WORD = 'LIUHUANG';
const DISSOLVE_MS = 800;
const MAX_DPR = 1.5;
const IDLE_DESKTOP = 170;
const IDLE_MOBILE = 100;
// Palette: sky-blue / purple / mint / soft white, matching the two ambient glow sources (top-left
// blue `#38bdf8`, top-right purple `#a855f7`). Particles are grouped by colour index for batching.
const FILLS = ['#eaf6ee', '#f4fffa', '#b8ffdc', '#7dd3fc', '#38bdf8', '#c4b5fd', '#c084fc', '#8fe6cc'];
const GROUPS = FILLS.length;
const BLUE_TEXT = [0, 0, 2, 3, 3, 1];
const PURPLE_TEXT = [0, 0, 2, 5, 6, 1];
const BLUE_DUST = [3, 3, 4, 2, 7];
const PURPLE_DUST = [5, 5, 6, 2, 0];
const IDLE_COLORS = [2, 2, 2, 3, 3, 4, 5, 5, 6, 7, 0];

/**
 * Dissolve particle field (structure of arrays). Positions follow a quadratic drift in the shared
 * eased progress `e = easeOutCubic(u)` toward one of the two glow centres:
 *   x(e) = x0 + ax*e + bx*e²,  y(e) = y0 + ay*e + by*e²
 * Opacity is monotonic: alpha = alpha0 * (1 - e) = alpha0 * (1 - u)^3.
 */
interface DissolveField {
  x0: Float32Array;
  y0: Float32Array;
  ax: Float32Array;
  bx: Float32Array;
  ay: Float32Array;
  by: Float32Array;
  delay: Float32Array;
  dur: Float32Array;
  size: Float32Array;
  alpha: Float32Array;
  groupStart: Int32Array;
  dpr: number;
}

/** Idle motes (v1.15): slow upward drift + gentle sway + faint breathing, grouped by colour. */
interface IdleField {
  x0: Float32Array;
  y0: Float32Array;
  amp: Float32Array;
  freq: Float32Array;
  phase: Float32Array;
  speed: Float32Array;
  size: Float32Array;
  alpha: Float32Array;
  groupStart: Int32Array;
}

interface DraftParticle {
  c: number;
  x: number;
  y: number;
  ax: number;
  bx: number;
  ay: number;
  by: number;
  delay: number;
  dur: number;
  size: number;
  alpha: number;
}

interface DraftMote {
  c: number;
  x: number;
  y: number;
  amp: number;
  freq: number;
  phase: number;
  speed: number;
  size: number;
  alpha: number;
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

/** Idle motes: ≤170 desktop / ≤100 mobile, tiny, dim, drifting upward with a slow sway. */
function sampleIdle(vw: number, vh: number): IdleField {
  const mobile = vw < 640 || coarse.matches;
  const n = mobile ? IDLE_MOBILE : IDLE_DESKTOP;
  const rand = mulberry32(((vw * 83492791) ^ (vh * 2971215073) ^ 0x51ed270b) >>> 0);
  const cx = vw * 0.5;
  const cy = vh * 0.5;
  const drafts: DraftMote[] = [];
  for (let i = 0; i < n; i++) {
    let x: number;
    let y: number;
    if (rand() < 0.55) {
      // Most motes sit inside the soft central glow of the curtain backdrop.
      x = cx + (rand() + rand() - 1) * vw * 0.62;
      y = cy + (rand() + rand() - 1) * vh * 0.46;
    } else {
      x = rand() * vw;
      y = rand() * vh;
    }
    x = Math.min(vw, Math.max(0, x));
    y = Math.min(vh, Math.max(0, y));
    drafts.push({
      c: IDLE_COLORS[(rand() * IDLE_COLORS.length) | 0],
      x,
      y,
      amp: 4 + rand() * 11,
      freq: 0.45 + rand() * 0.9,
      phase: rand() * Math.PI * 2,
      speed: 5 + rand() * 11,
      size: 0.85 + rand() * 1.15,
      alpha: 0.14 + rand() * 0.28,
    });
  }
  drafts.sort((p, q) => p.c - q.c);
  const field: IdleField = {
    x0: new Float32Array(n),
    y0: new Float32Array(n),
    amp: new Float32Array(n),
    freq: new Float32Array(n),
    phase: new Float32Array(n),
    speed: new Float32Array(n),
    size: new Float32Array(n),
    alpha: new Float32Array(n),
    groupStart: new Int32Array(GROUPS + 1),
  };
  const counts = new Int32Array(GROUPS);
  for (let i = 0; i < n; i++) {
    const p = drafts[i];
    field.x0[i] = p.x;
    field.y0[i] = p.y;
    field.amp[i] = p.amp;
    field.freq[i] = p.freq;
    field.phase[i] = p.phase;
    field.speed[i] = p.speed;
    field.size[i] = p.size;
    field.alpha[i] = p.alpha;
    counts[p.c]++;
  }
  let acc = 0;
  for (let g = 0; g < GROUPS; g++) {
    field.groupStart[g] = acc;
    acc += counts[g];
  }
  field.groupStart[GROUPS] = acc;
  return field;
}

/*
 * Rasterise the curtain word (and its thin rule) once; keep ~30% of the glyph pixels (hard particle
 * budget: 1200 desktop / 600 mobile, text + dust) plus halved ambient dust. Every particle drifts a
 * short distance toward the nearest ambient light source (top-left blue or top-right purple) along a
 * gently bowed path. All results are copied into typed arrays before the rAF loop starts.
 */
function sampleDissolve(curtain: HTMLElement, word: HTMLElement | null, vw: number, vh: number): DissolveField | null {
  const textNode = word?.firstChild;
  if (!curtain.isConnected || !word || !textNode || textNode.nodeType !== 3) return null;
  const dpr = Math.min(MAX_DPR, Math.max(1, window.devicePixelRatio || 1));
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

  // Budget: desktop 1200 / mobile 600 particles in total; text keeps ~30% of v1.13's count
  // (540 / 230) and dust is halved (240–480 / 180–250); the total is hard-clamped to the budget.
  const mobile = vw < 640 || coarse.matches;
  const cap = mobile ? 600 : 1200;
  const textTarget = mobile ? 230 : 540;
  const area = vw * vh;
  const rawDust = mobile ? Math.round(area / 1400) : Math.round(area / 2300);
  const dustTarget = Math.min(cap, mobile ? Math.min(250, Math.max(180, rawDust)) : Math.min(480, Math.max(240, rawDust)));
  const textCap = Math.max(0, Math.min(textTarget, cap - dustTarget));
  const pick = Math.min(1, textCap / candX.length);

  const cx = vw * 0.5;
  const cy = vh * 0.5;
  // Short drift lengths scale with the viewport (desktop 1.0, narrow screens down to 0.62).
  const driftScale = Math.min(1, Math.max(0.62, vw / 1280));
  const drafts: DraftParticle[] = [];

  const pushDraft = (c: number, x: number, y: number, left: boolean, len: number, delay: number, size: number, alpha: number): void => {
    // Direction toward the chosen glow centre: top-left (0, 0) blue or top-right (vw, 0) purple.
    let vx = (left ? 0 : vw) - x;
    let vy = -y;
    const d = Math.sqrt(vx * vx + vy * vy) || 1;
    vx /= d;
    vy /= d;
    const x1 = x + vx * len;
    const y1 = y + vy * len;
    // Small perpendicular bow so the drift curves gently instead of running in straight lines.
    const bow = (rand() * 2 - 1) * (3 + rand() * 8) * driftScale;
    const qx = (x + x1) * 0.5 - vy * bow;
    const qy = (y + y1) * 0.5 + vx * bow;
    drafts.push({
      c,
      x,
      y,
      ax: 2 * (qx - x),
      bx: x - 2 * qx + x1,
      ay: 2 * (qy - y),
      by: y - 2 * qy + y1,
      delay,
      dur: DISSOLVE_MS - delay,
      size,
      alpha,
    });
  };

  // Text particles: start on the thinned glyph pixels and drift toward the nearer light source.
  for (let i = 0; i < candX.length && drafts.length < textCap; i++) {
    if (pick < 1 && rand() > pick) continue;
    const x = rx + candX[i] + (rand() - 0.5) * 0.8;
    const y = ry + candY[i] + (rand() - 0.5) * 0.8;
    const left = x < cx ? rand() > 0.08 : rand() < 0.08;
    const table = left ? BLUE_TEXT : PURPLE_TEXT;
    pushDraft(
      table[(rand() * table.length) | 0],
      x,
      y,
      left,
      (26 + rand() * 48) * driftScale,
      rand() * 50,
      1.15 + rand() * 0.8,
      Math.min(1, 0.72 + (candA[i] / 255) * 0.34),
    );
  }

  // Ambient dust: a few motes, mostly around the central glow, pulled toward the same two sources.
  const textCount = drafts.length;
  const dustCount = Math.max(0, Math.min(dustTarget, cap - textCount));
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
    const gx = (x - cx) / (vw * 0.5);
    const gy = (y - cy) / (vh * 0.38);
    const glow = Math.min(1, Math.sqrt(gx * gx + gy * gy));
    const left = x < cx ? rand() > 0.1 : rand() < 0.1;
    const table = left ? BLUE_DUST : PURPLE_DUST;
    pushDraft(
      table[(rand() * table.length) | 0],
      x,
      y,
      left,
      (20 + rand() * 44) * driftScale,
      20 + rand() * 110,
      1.0 + rand() * 1.5,
      (0.26 + 0.3 * (1 - glow)) * (0.7 + rand() * 0.5),
    );
  }

  const n = Math.min(drafts.length, cap);
  if (!n) return null;
  drafts.length = n;
  drafts.sort((p, q) => p.c - q.c);

  const field: DissolveField = {
    x0: new Float32Array(n),
    y0: new Float32Array(n),
    ax: new Float32Array(n),
    bx: new Float32Array(n),
    ay: new Float32Array(n),
    by: new Float32Array(n),
    delay: new Float32Array(n),
    dur: new Float32Array(n),
    size: new Float32Array(n),
    alpha: new Float32Array(n),
    groupStart: new Int32Array(GROUPS + 1),
    dpr,
  };
  const counts = new Int32Array(GROUPS);
  for (let i = 0; i < n; i++) {
    const p = drafts[i];
    field.x0[i] = p.x;
    field.y0[i] = p.y;
    field.ax[i] = p.ax;
    field.bx[i] = p.bx;
    field.ay[i] = p.ay;
    field.by[i] = p.by;
    field.delay[i] = p.delay;
    field.dur[i] = p.dur;
    field.size[i] = p.size;
    field.alpha[i] = p.alpha;
    counts[p.c]++;
  }
  let acc = 0;
  for (let g = 0; g < GROUPS; g++) {
    field.groupStart[g] = acc;
    acc += counts[g];
  }
  field.groupStart[GROUPS] = acc;
  return field;
}

/*
 * v1.15 two-stage curtain controller.
 * Stage 1 (idle): idle motes drift on the shared canvas; the hint breathes. Any of click / touch,
 * wheel, touch scroll, a non-Esc key or the 4.5 s auto timer triggers.
 * Stage 2 (dissolve, 0.8 s from the trigger): backdrop + glows fade via CSS `curtain-release`,
 * text particles drift toward the light sources, content tiers rise from t1+150 ms, then finish()
 * removes the canvas/curtain and unlocks scrolling.
 */
function setupCurtain(curtain: HTMLElement, firstScreen: HTMLElement[]): void {
  if (curtainCleanup || !curtain.isConnected) return;
  const idleStart = Number(curtain.dataset.t0) || performance.now();
  const word = curtain.querySelector<HTMLElement>('.curtain-word');
  let alive = true;
  let raf = 0;
  let timer = 0;
  let hardStop = 0;
  let watchdog = 0;
  let autoTimer = 0;
  let rafBroken = false;
  let triggered = false;
  let dissolveStarted = false;
  let triggerAt = 0;
  let triggersOn = false;
  let canvas: HTMLCanvasElement | null = null;
  let ctx: CanvasRenderingContext2D | null = null;
  let field: DissolveField | null = null;
  let idle: IdleField | null = null;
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
    if (autoTimer) clearTimeout(autoTimer);
    raf = 0;
    timer = 0;
    hardStop = 0;
    watchdog = 0;
    autoTimer = 0;
    if (triggersOn) removeTriggers();
    document.removeEventListener('visibilitychange', onVisibility);
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
      canvas.remove();
    }
    canvas = null;
    ctx = null;
    field = null;
    idle = null;
    curtain.remove();
    root.classList.remove('curtain-release', 'curtain-live', 'curtain-armed');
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

  // CSS fallback path (no canvas / 2D / sampling / rAF at setup): the CSS fallback animations idle
  // for 4.5 s and then fade the curtain + glows; this timer only removes the DOM and unlocks.
  const deferredCleanup = (): void => {
    timer = window.setTimeout(finish, Math.max(0, idleStart + IDLE_MS + 700 - performance.now()));
  };
  // Live failures after the trigger (rAF threw / stalled): CSS fades via curtain-release; clean up.
  const fallback = (): void => {
    if (watchdog) {
      clearTimeout(watchdog);
      watchdog = 0;
    }
    timer = window.setTimeout(finish, Math.max(0, triggerAt + 860 - performance.now()));
  };

  try {
    if (typeof requestAnimationFrame !== 'function') {
      deferredCleanup();
      return;
    }
    // Append first so the canvas box is the real fixed viewport box (1 CSS px = 1 canvas unit).
    const cv = document.createElement('canvas');
    cv.className = 'curtain-particles';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    const box = cv.getBoundingClientRect();
    const w = Math.round(box.width) || window.innerWidth || 1;
    const h = Math.round(box.height) || window.innerHeight || 1;
    const sampled = sampleDissolve(curtain, word, w, h);
    const c2d = sampled ? cv.getContext('2d') : null;
    if (!sampled || !c2d) {
      cv.remove();
      deferredCleanup();
      return;
    }
    cv.width = Math.round(w * sampled.dpr);
    cv.height = Math.round(h * sampled.dpr);
    c2d.setTransform(sampled.dpr, 0, 0, sampled.dpr, 0, 0);
    vw = w;
    vh = h;
    field = sampled;
    idle = sampleIdle(w, h);
    canvas = cv;
    ctx = c2d;
    root.classList.add('curtain-live'); // disables the CSS fallback animations; CSS drives the fades
  } catch {
    document.querySelectorAll('.curtain-particles').forEach((n) => n.remove());
    deferredCleanup();
    return;
  }

  // Trigger wiring (stage 1 → stage 2). First trigger wins; all listeners are removed afterwards.
  const beginDissolve = (): void => {
    triggered = true;
    triggerAt = performance.now();
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = 0;
    }
    removeTriggers();
    root.classList.add('curtain-release');
    playCurtainStaircase(firstScreen, triggerAt);
    if (rafBroken) {
      fallback();
      return;
    }
    // Watchdog: if no dissolve frame runs within 320 ms (rAF stalled), let CSS finish the fade.
    watchdog = window.setTimeout(
      () => {
        watchdog = 0;
        if (alive && !dissolveStarted) fallback();
      },
      Math.max(0, triggerAt + 320 - performance.now()),
    );
    // Hard stop from the trigger: clears everything by t1 + 0.92 s even if rAF stalls.
    hardStop = window.setTimeout(finish, Math.max(0, triggerAt + DISSOLVE_MS + 120 - performance.now()));
  };
  const onPointer = (e: PointerEvent): void => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    beginDissolve();
  };
  const onWheel = (e: Event): void => {
    e.preventDefault();
    beginDissolve();
  };
  const onTouchMove = (e: Event): void => {
    e.preventDefault();
    beginDissolve();
  };
  const onTouchStart = (): void => {
    beginDissolve();
  };
  const onClick = (): void => {
    beginDissolve();
  };
  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') return;
    beginDissolve();
  };
  const addTriggers = (): void => {
    if (triggersOn) return;
    triggersOn = true;
    window.addEventListener('pointerdown', onPointer, true);
    window.addEventListener('touchstart', onTouchStart, true);
    window.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });
    window.addEventListener('wheel', onWheel, { capture: true, passive: false });
    window.addEventListener('click', onClick, true);
    window.addEventListener('keydown', onKey, true);
  };
  const removeTriggers = (): void => {
    if (!triggersOn) return;
    triggersOn = false;
    window.removeEventListener('pointerdown', onPointer, true);
    window.removeEventListener('touchstart', onTouchStart, true);
    window.removeEventListener('touchmove', onTouchMove, true);
    window.removeEventListener('wheel', onWheel, true);
    window.removeEventListener('click', onClick, true);
    window.removeEventListener('keydown', onKey, true);
  };
  addTriggers();
  // Auto-entry: 4.5 s after the curtain was shown, unless a manual trigger came first.
  autoTimer = window.setTimeout(
    () => {
      autoTimer = 0;
      if (alive && !triggered) beginDissolve();
    },
    Math.max(0, idleStart + IDLE_MS - performance.now()),
  );

  // Zero-allocation rAF loop (idle and dissolve share it; typed arrays only, no per-frame objects,
  // strings or closures; CSS handles the backdrop/glow fades, the loop only draws canvas pixels).
  const frame = (now: number): void => {
    if (!alive || !ctx) return;
    try {
      if (!triggered) {
        // Stage 1: slow drifting motes — upward drift with wrap + smooth edge fade, gentle sway,
        // faint breathing; low alpha so they never compete with LIUHUANG or the hint.
        if (idle) {
          const t = Math.max(0, (now - idleStart) / 1000);
          ctx.clearRect(0, 0, vw, vh);
          const id = idle;
          const range = vh + 16;
          for (let g = 0; g < GROUPS; g++) {
            ctx.fillStyle = FILLS[g];
            const end = id.groupStart[g + 1];
            for (let i = id.groupStart[g]; i < end; i++) {
              let yy = (id.y0[i] - id.speed[i] * t) % range;
              if (yy < 0) yy += range;
              yy -= 8;
              let edge = 1;
              if (yy < 12) edge = (yy + 8) * 0.05;
              else if (yy > vh - 12) edge = (vh + 8 - yy) * 0.05;
              if (edge <= 0) continue;
              const ph = id.phase[i];
              const a = id.alpha[i] * (0.76 + 0.24 * Math.sin(ph * 1.7 + t * 0.8)) * edge;
              if (a <= 0.015) continue;
              const xx = id.x0[i] + Math.sin(ph + t * id.freq[i]) * id.amp[i];
              const s = id.size[i];
              ctx.globalAlpha = a;
              ctx.fillRect(xx - s * 0.5, yy - s * 0.5, s, s);
            }
          }
          ctx.globalAlpha = 1;
        }
        raf = requestAnimationFrame(frame);
        return;
      }
      // Stage 2: dissolve.
      dissolveStarted = true;
      const T = now - triggerAt;
      if (T >= DISSOLVE_MS) {
        finish();
        return;
      }
      const t = T > 0 ? T : 0;
      const f = field;
      if (!f) {
        finish();
        return;
      }
      const delay = f.delay;
      const dur = f.dur;
      const size = f.size;
      const alpha = f.alpha;
      const x0 = f.x0;
      const y0 = f.y0;
      const ax = f.ax;
      const bx = f.bx;
      const ay = f.ay;
      const by = f.by;
      // Clear first: each frame only shows the current particle positions (no trails / ghosts).
      ctx.clearRect(0, 0, vw, vh);
      for (let g = 0; g < GROUPS; g++) {
        ctx.fillStyle = FILLS[g];
        const end = f.groupStart[g + 1];
        for (let i = f.groupStart[g]; i < end; i++) {
          const local = t - delay[i];
          let fade = 1;
          if (local > 0) {
            const u = local / dur[i];
            if (u >= 1) continue;
            const q = 1 - u;
            fade = q * q * q; // 1 - easeOutCubic(u), shared curve with the content tiers
          }
          const a = alpha[i] * fade;
          if (a < 0.02) continue;
          const e = 1 - fade;
          const e2 = e * e;
          const s = size[i];
          ctx.globalAlpha = a;
          ctx.fillRect(x0[i] + ax[i] * e + bx[i] * e2 - s * 0.5, y0[i] + ay[i] * e + by[i] * e2 - s * 0.5, s, s);
        }
      }
      ctx.globalAlpha = 1;
      // Swap the crisp DOM word for its particles in the same frame.
      if (!wordHidden) {
        if (word) word.style.opacity = '0';
        wordHidden = true;
      }
      raf = requestAnimationFrame(frame);
    } catch {
      if (triggered) finish();
      else {
        // Idle drawing failed: keep waiting for click / auto entry with the static curtain.
        rafBroken = true;
        raf = 0;
      }
    }
  };

  try {
    raf = requestAnimationFrame(frame);
  } catch {
    rafBroken = true;
  }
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
  if (curtain) setupCurtain(curtain, firstScreen);
  else for (const el of firstScreen) reveal(el);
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
