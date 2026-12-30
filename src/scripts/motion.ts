/*
 * v1.11–v1.16 page motion (no dependencies):
 * - homepage curtain intro (first load per session; DOM + html.curtain-armed come from the tiny
 *   inline script in BaseLayout). v1.16 has three stages sharing ONE particle batch (sampled once
 *   from LIUHUANG): (0) scattered stars gather into the word over 0.9 s, (1) the particle word idles
 *   with a faint breathing glow for up to 4.5 s (no hint text; click / touch / wheel / touch scroll
 *   / a non-Esc key or the auto timer triggers — armed once the gather completes), (2) the same
 *   particles dissolve over 1.4 s drifting toward the two ambient light sources while the content
 *   staircase rises and the backdrop + glows fade on the same easing curve.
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
// v1.16 curtain timing: gather 0.9 s from t0 → idle up to 4.5 s → dissolve 1.4 s from the trigger
// moment t1. Content tiers still start rising at t1+150 ms, step 80 ms apart, rise for 760 ms on
// the same easing as the particles (cubic-bezier(0.33, 1, 0.68, 1) == JS easeOutCubic below), so
// the last tier settles at t1 + 1.15 s; finish() removes everything at t1 + ~1.4 s.
const ASSEMBLE_MS = 900;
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

// ---------- v1.13–v1.16 curtain particles ----------
const CURTAIN_WORD = 'LIUHUANG';
const DISSOLVE_MS = 1400;
const MAX_DPR = 1.5;
const DUST_DESKTOP = 36;
const DUST_MOBILE = 22;
// Palette: sky-blue / purple / mint / soft white, matching the two ambient glow sources (top-left
// blue `#38bdf8`, top-right purple `#a855f7`). Particles are grouped by colour index for batching.
const FILLS = ['#eaf6ee', '#f4fffa', '#b8ffdc', '#7dd3fc', '#38bdf8', '#c4b5fd', '#c084fc', '#8fe6cc'];
const GROUPS = FILLS.length;
const BLUE_TEXT = [0, 0, 2, 3, 3, 1];
const PURPLE_TEXT = [0, 0, 2, 5, 6, 1];
const BLUE_DUST = [3, 3, 4, 2, 7];
const PURPLE_DUST = [5, 5, 6, 2, 0];

/**
 * One shared particle batch (structure of arrays) used for all three stages.
 * - Gather:  pos(eA) = S + aA*eA + bA*eA²  (S = scattered start, eA = easeOutCubic of gather
 *            progress) landing on the settled position T (glyph pixel for text, settled spot for dust)
 * - Idle:    pos = T (static), opacity breathes slowly: alpha0 * (0.93 + 0.07·sin(ω·t + φ))
 * - Dissolve: pos(eD) = T + aD*eD + bD*eD² (short drift toward the blue/purple light source),
 *            opacity = alpha0 · (1 - eD) = alpha0 · (1 - u)^3  (monotonic fade)
 * Text particles were sampled once from the LIUHUANG glyph mask (~30%); a few dust motes ride in
 * the same batch. No second particle set, no re-sampling, no per-frame allocation.
 */
interface CurtainField {
  sx: Float32Array;
  sy: Float32Array;
  aax: Float32Array;
  abx: Float32Array;
  aay: Float32Array;
  aby: Float32Array;
  tx: Float32Array;
  ty: Float32Array;
  dax: Float32Array;
  dbx: Float32Array;
  day: Float32Array;
  dby: Float32Array;
  delayA: Float32Array;
  durA: Float32Array;
  delayD: Float32Array;
  durD: Float32Array;
  phase: Float32Array;
  size: Float32Array;
  alpha: Float32Array;
  groupStart: Int32Array;
  dpr: number;
}

interface DraftParticle {
  c: number;
  sx: number;
  sy: number;
  aax: number;
  abx: number;
  aay: number;
  aby: number;
  tx: number;
  ty: number;
  dax: number;
  dbx: number;
  day: number;
  dby: number;
  delayA: number;
  durA: number;
  delayD: number;
  durD: number;
  phase: number;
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

/*
 * Rasterise LIUHUANG (and its thin rule) once; keep ~30% of the glyph pixels (desktop target 540 /
 * mobile 230, total hard cap 1200 / 600) plus a few ambient dust motes. Every particle gets a
 * scattered start, a curved gather path to its settled position and a short curved dissolve drift
 * toward the nearer light source. Everything is copied into typed arrays before the rAF loop.
 */
function sampleCurtainField(curtain: HTMLElement, word: HTMLElement | null, vw: number, vh: number): CurtainField | null {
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

  // Text: draw it where the DOM text sits so the settled particles land exactly on the letters.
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
  // (540 / 230) and a few dust motes share the same batch; total is hard-clamped to the budget.
  const mobile = vw < 640 || coarse.matches;
  const cap = mobile ? 600 : 1200;
  const textTarget = mobile ? 230 : 540;
  const dustTarget = mobile ? DUST_MOBILE : DUST_DESKTOP;
  const textCap = Math.max(0, Math.min(textTarget, cap - dustTarget));
  const pick = Math.min(1, textCap / candX.length);

  const cx = vw * 0.5;
  const cy = vh * 0.5;
  // Scattered start region: a wide ellipse around the word (centre of the screen).
  const scatterX = Math.min(vw * 0.42, 520);
  const scatterY = Math.min(vh * 0.32, 280);
  // Short dissolve drift lengths scale with the viewport (desktop 1.0, narrow screens down to .62).
  const driftScale = Math.min(1, Math.max(0.62, vw / 1280));
  const drafts: DraftParticle[] = [];

  const clampX = (v: number): number => Math.min(vw - 8, Math.max(8, v));
  const clampY = (v: number): number => Math.min(vh - 8, Math.max(8, v));
  const scatterPoint = (ax: number, ay: number, minDist: number): [number, number] => {
    let px = cx;
    let py = cy;
    for (let k = 0; k < 4; k++) {
      const th = rand() * Math.PI * 2;
      const rad = Math.sqrt(rand());
      px = clampX(cx + Math.cos(th) * scatterX * rad);
      py = clampY(cy + Math.sin(th) * scatterY * rad);
      const dx = px - ax;
      const dy = py - ay;
      if (dx * dx + dy * dy >= minDist * minDist) break;
    }
    return [px, py];
  };

  const pushDraft = (
    c: number,
    sx: number,
    sy: number,
    tx: number,
    ty: number,
    gatherBow: number,
    delayA: number,
    left: boolean,
    driftLen: number,
    driftBow: number,
    delayD: number,
    phase: number,
    size: number,
    alpha: number,
  ): void => {
    // Gather path: scattered start → settled target with a gentle perpendicular bow (arc).
    const gx = tx - sx;
    const gy = ty - sy;
    const chord = Math.sqrt(gx * gx + gy * gy) || 1;
    const sign = rand() < 0.5 ? -1 : 1;
    const bow = sign * (chord * gatherBow + 6);
    const qx = (sx + tx) * 0.5 - (gy / chord) * bow;
    const qy = (sy + ty) * 0.5 + (gx / chord) * bow;
    // Dissolve path: settled position → short drift toward the chosen light source (top-left blue
    // at (0,0) or top-right purple at (vw,0)), bowed slightly.
    let vx = (left ? 0 : vw) - tx;
    let vy = -ty;
    const d = Math.sqrt(vx * vx + vy * vy) || 1;
    vx /= d;
    vy /= d;
    const x1 = tx + vx * driftLen;
    const y1 = ty + vy * driftLen;
    const q2x = (tx + x1) * 0.5 - vy * driftBow;
    const q2y = (ty + y1) * 0.5 + vx * driftBow;
    drafts.push({
      c,
      sx,
      sy,
      aax: 2 * (qx - sx),
      abx: sx - 2 * qx + tx,
      aay: 2 * (qy - sy),
      aby: sy - 2 * qy + ty,
      tx,
      ty,
      dax: 2 * (q2x - tx),
      dbx: tx - 2 * q2x + x1,
      day: 2 * (q2y - ty),
      dby: ty - 2 * q2y + y1,
      delayA,
      durA: ASSEMBLE_MS - delayA,
      delayD,
      durD: DISSOLVE_MS - delayD,
      phase,
      size,
      alpha,
    });
  };

  // Text particles: start scattered around the word, gather onto the thinned glyph pixels.
  let textCount = 0;
  for (let i = 0; i < candX.length && textCount < textCap; i++) {
    if (pick < 1 && rand() > pick) continue;
    const tx = clampX(rx + candX[i] + (rand() - 0.5) * 0.8);
    const ty = clampY(ry + candY[i] + (rand() - 0.5) * 0.8);
    const [sx, sy] = scatterPoint(tx, ty, 26);
    const left = tx < cx ? rand() > 0.08 : rand() < 0.08;
    const table = left ? BLUE_TEXT : PURPLE_TEXT;
    pushDraft(
      table[(rand() * table.length) | 0],
      sx,
      sy,
      tx,
      ty,
      0.08 + rand() * 0.2,
      rand() * 140,
      left,
      (26 + rand() * 48) * driftScale,
      (rand() * 2 - 1) * (3 + rand() * 8) * driftScale,
      rand() * 60,
      rand() * Math.PI * 2,
      1.45 + rand() * 0.85,
      Math.min(1, 0.88 + (candA[i] / 255) * 0.2),
    );
    textCount++;
  }

  // A few ambient dust motes ride in the same batch (same arrays, same rAF loop).
  const dustCount = Math.max(0, Math.min(dustTarget, cap - drafts.length));
  for (let i = 0; i < dustCount; i++) {
    let sx: number;
    let sy: number;
    if (rand() < 0.5) {
      sx = clampX(cx + (rand() + rand() - 1) * scatterX * 1.05);
      sy = clampY(cy + (rand() + rand() - 1) * scatterY * 1.05);
    } else {
      sx = clampX(cx + Math.cos(rand() * Math.PI * 2) * scatterX * Math.sqrt(rand()));
      sy = clampY(cy + Math.sin(rand() * Math.PI * 2) * scatterY * Math.sqrt(rand()));
    }
    const tx = clampX(sx + (cx - sx) * (0.04 + rand() * 0.06) + (rand() * 2 - 1) * 10);
    const ty = clampY(sy + (cy - sy) * (0.03 + rand() * 0.05) + (rand() * 2 - 1) * 8 - rand() * 10);
    const gx = (tx - cx) / (vw * 0.5);
    const gy = (ty - cy) / (vh * 0.38);
    const glow = Math.min(1, Math.sqrt(gx * gx + gy * gy));
    const left = tx < cx ? rand() > 0.1 : rand() < 0.1;
    const table = left ? BLUE_DUST : PURPLE_DUST;
    pushDraft(
      table[(rand() * table.length) | 0],
      sx,
      sy,
      tx,
      ty,
      0.06 + rand() * 0.1,
      rand() * 220,
      left,
      (20 + rand() * 44) * driftScale,
      (rand() * 2 - 1) * (3 + rand() * 8) * driftScale,
      40 + rand() * 180,
      rand() * Math.PI * 2,
      1.0 + rand() * 1.3,
      (0.2 + 0.25 * (1 - glow)) * (0.7 + rand() * 0.5),
    );
  }

  const n = Math.min(drafts.length, cap);
  if (!n) return null;
  drafts.length = n;
  drafts.sort((p, q) => p.c - q.c);

  const f: CurtainField = {
    sx: new Float32Array(n),
    sy: new Float32Array(n),
    aax: new Float32Array(n),
    abx: new Float32Array(n),
    aay: new Float32Array(n),
    aby: new Float32Array(n),
    tx: new Float32Array(n),
    ty: new Float32Array(n),
    dax: new Float32Array(n),
    dbx: new Float32Array(n),
    day: new Float32Array(n),
    dby: new Float32Array(n),
    delayA: new Float32Array(n),
    durA: new Float32Array(n),
    delayD: new Float32Array(n),
    durD: new Float32Array(n),
    phase: new Float32Array(n),
    size: new Float32Array(n),
    alpha: new Float32Array(n),
    groupStart: new Int32Array(GROUPS + 1),
    dpr,
  };
  const counts = new Int32Array(GROUPS);
  for (let i = 0; i < n; i++) {
    const p = drafts[i];
    f.sx[i] = p.sx;
    f.sy[i] = p.sy;
    f.aax[i] = p.aax;
    f.abx[i] = p.abx;
    f.aay[i] = p.aay;
    f.aby[i] = p.aby;
    f.tx[i] = p.tx;
    f.ty[i] = p.ty;
    f.dax[i] = p.dax;
    f.dbx[i] = p.dbx;
    f.day[i] = p.day;
    f.dby[i] = p.dby;
    f.delayA[i] = p.delayA;
    f.durA[i] = p.durA;
    f.delayD[i] = p.delayD;
    f.durD[i] = p.durD;
    f.phase[i] = p.phase;
    f.size[i] = p.size;
    f.alpha[i] = p.alpha;
    counts[p.c]++;
  }
  let acc = 0;
  for (let g = 0; g < GROUPS; g++) {
    f.groupStart[g] = acc;
    acc += counts[g];
  }
  f.groupStart[GROUPS] = acc;
  return f;
}

/*
 * v1.16 curtain controller: gather (0.9 s from t0) → idle (up to 4.5 s; interactions and the auto
 * timer are armed once the gather completes) → dissolve (1.4 s from the trigger t1).
 * All stages share the same CurtainField and canvas; finish() removes everything and unlocks.
 */
function setupCurtain(curtain: HTMLElement, firstScreen: HTMLElement[]): void {
  if (curtainCleanup || !curtain.isConnected) return;
  const t0 = Number(curtain.dataset.t0) || performance.now();
  const idleAt = t0 + ASSEMBLE_MS;
  const word = curtain.querySelector<HTMLElement>('.curtain-word');
  let alive = true;
  let raf = 0;
  let timer = 0;
  let hardStop = 0;
  let watchdog = 0;
  let armTimer = 0;
  let autoTimer = 0;
  let rafBroken = false;
  let triggered = false;
  let dissolveStarted = false;
  let triggerAt = 0;
  let triggersOn = false;
  let canvas: HTMLCanvasElement | null = null;
  let ctx: CanvasRenderingContext2D | null = null;
  let field: CurtainField | null = null;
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
    if (armTimer) clearTimeout(armTimer);
    if (autoTimer) clearTimeout(autoTimer);
    raf = 0;
    timer = 0;
    hardStop = 0;
    watchdog = 0;
    armTimer = 0;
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
  // for 0.9 s gather + 4.5 s wait and then fade the curtain + glows; this timer only cleans up.
  const deferredCleanup = (): void => {
    timer = window.setTimeout(finish, Math.max(0, t0 + ASSEMBLE_MS + IDLE_MS + DISSOLVE_MS + 80 - performance.now()));
  };
  // Live failures after the trigger (rAF threw / stalled): CSS fades via curtain-release; clean up.
  const fallback = (): void => {
    if (watchdog) {
      clearTimeout(watchdog);
      watchdog = 0;
    }
    timer = window.setTimeout(finish, Math.max(0, triggerAt + DISSOLVE_MS + 80 - performance.now()));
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
    const sampled = sampleCurtainField(curtain, word, w, h);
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
    canvas = cv;
    ctx = c2d;
    root.classList.add('curtain-live'); // disables the CSS fallback animations; CSS drives the fades
  } catch {
    document.querySelectorAll('.curtain-particles').forEach((n) => n.remove());
    deferredCleanup();
    return;
  }

  // Interactions and the 4.5 s auto timer are armed only after the gather has completed (t0+0.9 s),
  // so clicks during the gather never cause a half-formed dissolve. First trigger wins.
  const beginDissolve = (): void => {
    if (!alive || triggered) return;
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
    // Hard stop from the trigger: clears everything by t1 + 1.52 s even if rAF stalls.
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
  armTimer = window.setTimeout(
    () => {
      armTimer = 0;
      if (!alive) return;
      addTriggers();
      // Auto-entry: 4.5 s after the gather completed and the word started idling.
      autoTimer = window.setTimeout(
        () => {
          autoTimer = 0;
          if (alive && !triggered) beginDissolve();
        },
        Math.max(0, idleAt + IDLE_MS - performance.now()),
      );
    },
    Math.max(0, idleAt - performance.now()),
  );

  // Zero-allocation rAF loop for all three stages (typed arrays only; no per-frame objects,
  // strings or closures; CSS handles the backdrop/glow fades, the loop only draws canvas pixels).
  const frame = (now: number): void => {
    if (!alive || !ctx || !field) return;
    try {
      const f = field;
      if (!triggered) {
        // Stage 0 (gather) / stage 1 (idle): the same particle batch.
        const tA = now - t0;
        const assembling = tA < ASSEMBLE_MS;
        const tIdle = assembling ? 0 : tA - ASSEMBLE_MS;
        ctx.clearRect(0, 0, vw, vh);
        for (let g = 0; g < GROUPS; g++) {
          ctx.fillStyle = FILLS[g];
          const end = f.groupStart[g + 1];
          for (let i = f.groupStart[g]; i < end; i++) {
            const s = f.size[i];
            if (assembling) {
              let u = (tA - f.delayA[i]) / f.durA[i];
              if (u < 0) u = 0;
              else if (u > 1) u = 1;
              const q = 1 - u;
              const e = 1 - q * q * q; // easeOutCubic gather progress (same curve as the fade/rise)
              const e2 = e * e;
              const a = f.alpha[i] * (0.25 + 0.75 * u);
              if (a <= 0.015) continue;
              ctx.globalAlpha = a > 1 ? 1 : a;
              ctx.fillRect(f.sx[i] + f.aax[i] * e + f.abx[i] * e2 - s * 0.5, f.sy[i] + f.aay[i] * e + f.aby[i] * e2 - s * 0.5, s, s);
            } else {
              // Idle: settled particles stay crisp; only a faint slow breathing of opacity.
              const a = f.alpha[i] * (0.93 + 0.07 * Math.sin(tIdle * 0.0014 + f.phase[i] * 0.35));
              if (a <= 0.015) continue;
              ctx.globalAlpha = a > 1 ? 1 : a;
              ctx.fillRect(f.tx[i] - s * 0.5, f.ty[i] - s * 0.5, s, s);
            }
          }
        }
        ctx.globalAlpha = 1;
        // The particle field replaces the DOM word from the very first frame (no ghosting).
        if (!wordHidden) {
          if (word) word.style.opacity = '0';
          wordHidden = true;
        }
        raf = requestAnimationFrame(frame);
        return;
      }
      // Stage 2: dissolve (1.4 s from the trigger).
      dissolveStarted = true;
      const T = now - triggerAt;
      if (T >= DISSOLVE_MS) {
        finish();
        return;
      }
      const t = T > 0 ? T : 0;
      ctx.clearRect(0, 0, vw, vh);
      for (let g = 0; g < GROUPS; g++) {
        ctx.fillStyle = FILLS[g];
        const end = f.groupStart[g + 1];
        for (let i = f.groupStart[g]; i < end; i++) {
          const local = t - f.delayD[i];
          let fade = 1;
          if (local > 0) {
            const u = local / f.durD[i];
            if (u >= 1) continue;
            const q = 1 - u;
            fade = q * q * q; // 1 - easeOutCubic(u), shared curve with the content tiers
          }
          const a = f.alpha[i] * fade;
          if (a < 0.02) continue;
          const e = 1 - fade;
          const e2 = e * e;
          const s = f.size[i];
          ctx.globalAlpha = a > 1 ? 1 : a;
          ctx.fillRect(f.tx[i] + f.dax[i] * e + f.dbx[i] * e2 - s * 0.5, f.ty[i] + f.day[i] * e + f.dby[i] * e2 - s * 0.5, s, s);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    } catch {
      if (triggered) finish();
      else {
        // Drawing failed before any trigger: keep waiting for click / auto entry on the static curtain.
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
