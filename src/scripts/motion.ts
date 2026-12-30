/*
 * v1.11–v1.21 page motion (no dependencies):
 * - homepage curtain intro (first load per session; DOM + html.curtain-armed come from the tiny
 *   inline script in BaseLayout). v1.21 has three stages sharing ONE particle batch (sampled once
 *   from LIUHUANG: outline-priority glyphs + thinned interior + sparse slow environment dust):
 *   (0) particles gather into the bigger word over 0.9 s, (1) the word idles indefinitely with
 *   desynced per-particle "star swarm" breathing (3.2 s, own phase/amplitude, no whole-word
 *   scale) plus a breathing "点击或滚动进入 / CLICK OR SCROLL TO ENTER" hint; a click / touch /
 *   wheel / touch scroll or a non-Esc key triggers (no auto timer), (2) the same particles
 *   dissolve outward past the viewport edges in a staggered, curved, accelerating wave over
 *   ~1.2 s while the content staircase (starting at t1+150 ms) and the backdrop/glow fades run.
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
// Curtain timing (v1.21): gather 0.9 s from t0 → idle until the user enters (no auto timer: only a
// click / touch / scroll / touch swipe / non-Esc key triggers) → dissolve 1.2 s from the trigger
// moment t1. Content tiers start rising at t1+150 ms, step 80 ms apart, rise for 760 ms on
// cubic-bezier(0.33, 1, 0.68, 1) == easeOutCubic, so content is fully in by t1 + 1.15 s while the
// last particles cross the screen edge; finish() removes everything at t1 + ~1.2 s. CSS fallback
// (module never takes over) fades the curtain + glows from FALLBACK_IDLE_MS (5.4 s) over ~1.2 s;
// the inline 7.8 s safety timer only clears non-managed ones.
const ASSEMBLE_MS = 900;
const FALLBACK_IDLE_MS = 5400;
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

// ---------- v1.13–v1.21 curtain particles ----------
const CURTAIN_WORD = 'LIUHUANG';
const DISSOLVE_MS = 1200;
const MAX_DPR = 1.5;
// v1.21 budgets: outline glyph particles first, then thinned interior glyphs, then environment dust
// (37% of the batch, always within 35–40%). Totals are capped at 1200 desktop / 600 mobile.
const CAP_DESKTOP = 1200;
const CAP_MOBILE = 600;
const DUST_FRACTION = 0.37;
// Idle "star swarm" breathing: every glyph particle oscillates along its own fixed direction with
// its own random phase and an amplitude of 50–100% of the peak, all at one slow 3.2 s period.
const STAR_T = 3.2;
const OMEGA = (Math.PI * 2) / STAR_T;
// Palette: sky-blue / purple / mint / soft white, matching the two ambient glow sources (top-left
// blue `#38bdf8`, top-right purple `#a855f7`). Particles are grouped by colour index for batching.
const FILLS = ['#eaf6ee', '#f4fffa', '#b8ffdc', '#7dd3fc', '#38bdf8', '#c4b5fd', '#c084fc', '#8fe6cc'];
const GROUPS = FILLS.length;
const BLUE_TEXT = [0, 0, 2, 3, 3, 1];
const PURPLE_TEXT = [0, 0, 2, 5, 6, 1];
const BLUE_DUST = [3, 3, 4, 2, 7];
const PURPLE_DUST = [5, 5, 6, 2, 0];
const KIND_OUTLINE = 0;
const KIND_INNER = 1;
const KIND_DUST = 2;

/**
 * One shared particle batch (structure of arrays) used for all three stages.
 * - Gather:  pos(eA) = S + aA*eA + bA*eA²  (S = scattered start, eA = easeOutCubic of gather
 *            progress) landing on the settled position T (glyph pixel for text, home spot for dust)
 * - Idle:    v1.21 — no shared heartbeat, no whole-word scale. Every glyph particle drifts along
 *            its own fixed direction by amp * (sin(ω t + phase) - sin(phase)): own random phase,
 *            amplitude 50–100% of the peak (desktop 1.0–2.0 px, mobile 0.75–1.5 px), slow 3.2 s
 *            period, clamped to the ink bounding box so the word's overall box stays put.
 *            Outline particles are brighter/larger than the thinned interior fill. Dust drifts
 *            slower and dimmer across the whole screen (independent slow sways + alpha/size
 *            breathing) and is faded out inside the word keep-out rect.
 * - Dissolve: v1.21 — about 1.2 s: particles leave in a staggered wave (0–15% delay), each along
 *            a radial direction from its letter centre (dust: from the word centre) perturbed
 *            ±25°, with a random curved bow,
 *            easeInQuad progress (gentle loosening first, then accelerating) to a point beyond the
 *            viewport edge (exit distance + 24–110 px margin), fading linearly with progress.
 * Every particle gets all three trajectories up front and keeps the same identity throughout
 * (one set of typed arrays, one rAF loop, no per-frame allocation, DPR ≤ 1.5).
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
  // Glyphs: cache of sin(phase) (keeps the idle offset exactly 0 at tS = 0). Dust: second sway phase.
  phase2: Float32Array;
  size: Float32Array;
  alpha: Float32Array;
  // Particle kind: KIND_OUTLINE / KIND_INNER (glyph) / KIND_DUST (environment).
  flags: Uint8Array;
  // Glyphs: fixed micro-direction (unit) + amplitude in px. Dust: drift velocity + sway amplitudes.
  vx: Float32Array;
  vy: Float32Array;
  ampX: Float32Array;
  ampY: Float32Array;
  freqX: Float32Array;
  freqY: Float32Array;
  freqA: Float32Array;
  // Dissolve direction (unit vector, radial ±25° outward) + curved-flight bow fraction.
  dux: Float32Array;
  duy: Float32Array;
  dbow: Float32Array;
  groupStart: Int32Array;
  dpr: number;
  cxW: number;
  cyW: number;
  kx0: number;
  ky0: number;
  kx1: number;
  ky1: number;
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
  delayA: number;
  durA: number;
  delayD: number;
  durD: number;
  phase: number;
  phase2: number;
  size: number;
  alpha: number;
  flags: number;
  vx: number;
  vy: number;
  ampX: number;
  ampY: number;
  freqX: number;
  freqY: number;
  freqA: number;
  dux: number;
  duy: number;
  dbow: number;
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
 * Rasterise LIUHUANG once from the real DOM text, classify ink pixels as outline (within ~1.5 px
 * of the glyph edge) or interior, then sample outline particles at the full quota and interior
 * particles at half that density inside the 1200 / 600 particle caps, plus environment dust (37%).
 * Every particle gets a scattered start, a curved gather path, a settled spot + idle motion params
 * and a radial outward dissolve direction; everything is copied into typed arrays before the loop.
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

  // Mask region: glyph pixels only (the decorative rule above the word is not part of the mask,
  // so no stray particles are generated above LIUHUANG).
  const pad = 8;
  const rx = Math.max(0, Math.floor(textRect.left - pad));
  const ry = Math.max(0, Math.floor(textRect.top - pad));
  const rw = Math.min(vw - rx, Math.ceil(textRect.width + pad * 2));
  const rh = Math.min(vh - ry, Math.ceil(textRect.height + pad * 2));
  if (rw < 4 || rh < 4) return null;

  const mask = document.createElement('canvas');
  mask.width = rw;
  mask.height = rh;
  const mctx = mask.getContext('2d', { willReadFrequently: true });
  if (!mctx) return null;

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

  const ink = new Uint8Array(rw * rh);
  let inkCount = 0;
  let inkMinX = 1e9;
  let inkMaxX = -1;
  let inkMinY = 1e9;
  let inkMaxY = -1;
  for (let y = 0; y < rh; y++) {
    const row = y * rw;
    for (let x = 0; x < rw; x++) {
      const idx = row + x;
      if (pixels[idx * 4 + 3] > 32) {
        ink[idx] = 1;
        inkCount++;
        const vx = rx + x;
        const vy = ry + y;
        if (vx < inkMinX) inkMinX = vx;
        if (vx > inkMaxX) inkMaxX = vx;
        if (vy < inkMinY) inkMinY = vy;
        if (vy > inkMaxY) inkMaxY = vy;
      }
    }
  }
  if (!inkCount) return null;
  const cxW = (inkMinX + inkMaxX) * 0.5;
  const cyW = (inkMinY + inkMaxY) * 0.5;

  // Character centres (from ink column runs, 8 glyphs; fallback to even divisions): each glyph
  // particle flies radially outward from its own letter centre, so the burst reads as letters
  // loosening and spreading in every direction instead of a flat fan from the word centre.
  const glyphCenters: number[] = [];
  {
    const runs: [number, number][] = [];
    let runStart = -1;
    for (let x = 0; x < rw; x++) {
      let colInk = false;
      for (let y = 0; y < rh; y++) {
        if (ink[y * rw + x]) {
          colInk = true;
          break;
        }
      }
      if (colInk && runStart < 0) runStart = x;
      else if (!colInk && runStart >= 0) {
        runs.push([runStart, x - 1]);
        runStart = -1;
      }
    }
    if (runStart >= 0) runs.push([runStart, rw - 1]);
    if (runs.length === CURTAIN_WORD.length) {
      for (let k = 0; k < runs.length; k++) glyphCenters.push(rx + (runs[k][0] + runs[k][1]) * 0.5);
    } else {
      const span = (inkMaxX - inkMinX + 1) / CURTAIN_WORD.length;
      for (let k = 0; k < CURTAIN_WORD.length; k++) glyphCenters.push(inkMinX + (k + 0.5) * span);
    }
  }

  // Outline recognition: a solid ink pixel (alpha ≥ 96) with any 8-neighbour below 96 (or outside
  // the mask) lies within ~1.5 px of the glyph edge and becomes an outline candidate.
  const outPix: number[] = [];
  const inPix: number[] = [];
  for (let y = 0; y < rh; y++) {
    const row = y * rw;
    for (let x = 0; x < rw; x++) {
      const idx = row + x;
      if (!ink[idx]) continue;
      let edge = x === 0 || y === 0 || x === rw - 1 || y === rh - 1;
      if (!edge) {
        if (
          pixels[(idx - 1) * 4 + 3] < 96 ||
          pixels[(idx + 1) * 4 + 3] < 96 ||
          pixels[(idx - rw) * 4 + 3] < 96 ||
          pixels[(idx + rw) * 4 + 3] < 96 ||
          pixels[(idx - rw - 1) * 4 + 3] < 96 ||
          pixels[(idx - rw + 1) * 4 + 3] < 96 ||
          pixels[(idx + rw - 1) * 4 + 3] < 96 ||
          pixels[(idx + rw + 1) * 4 + 3] < 96
        ) {
          edge = true;
        }
      }
      if (edge) outPix.push(idx);
      else inPix.push(idx);
    }
  }

  // Budget: outline glyphs first, interior fill thinned to half the outline sampling rate, then
  // environment dust at 37% of the batch (always kept within 35–40%).
  const mobile = vw < 640 || coarse.matches;
  const cap = mobile ? CAP_MOBILE : CAP_DESKTOP;
  const dustTarget = Math.round(cap * DUST_FRACTION);
  const textMax = Math.max(0, cap - dustTarget);
  const nOutlineAvail = outPix.length;
  const nInnerAvail = inPix.length;
  const denom = nOutlineAvail + 0.5 * nInnerAvail;
  const rate = denom > 0 ? Math.min(1, textMax / denom) : 0;
  const wantOutline = Math.min(nOutlineAvail, Math.round(nOutlineAvail * rate));
  let wantInner = Math.min(nInnerAvail, Math.round(nInnerAvail * rate * 0.5));
  if (wantOutline + wantInner > textMax) wantInner = Math.max(0, textMax - wantOutline);
  const pickPixels = (pool: number[], want: number): number[] => {
    const copy = pool.slice();
    const picked: number[] = [];
    const len = copy.length;
    for (let k = 0; k < want && k < len; k++) {
      const j = k + Math.floor(rand() * (len - k));
      const tmp = copy[k];
      copy[k] = copy[j];
      copy[j] = tmp;
      picked.push(copy[k]);
    }
    return picked;
  };
  const outlinePixels = pickPixels(outPix, wantOutline);
  const innerPixels = pickPixels(inPix, wantInner);

  const cx = vw * 0.5;
  const cy = vh * 0.5;
  // Scattered start region for the gather: a wide ellipse around the word (centre of the screen).
  const scatterX = Math.min(vw * 0.42, 520);
  const scatterY = Math.min(vh * 0.32, 280);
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
    delayD: number,
    durD: number,
    phase: number,
    phase2: number,
    size: number,
    alpha: number,
    flags: number,
    vx: number,
    vy: number,
    ampX: number,
    ampY: number,
    freqX: number,
    freqY: number,
    freqA: number,
    dux: number,
    duy: number,
    dbow: number,
  ): void => {
    // Gather path: scattered start → settled target with a gentle perpendicular bow (arc).
    // The dissolve path (dax..dby) is rebuilt at the trigger moment (see the bake block in frame).
    const gx = tx - sx;
    const gy = ty - sy;
    const chord = Math.sqrt(gx * gx + gy * gy) || 1;
    const sign = rand() < 0.5 ? -1 : 1;
    const bow = sign * (chord * gatherBow + 6);
    const qx = (sx + tx) * 0.5 - (gy / chord) * bow;
    const qy = (sy + ty) * 0.5 + (gx / chord) * bow;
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
      delayA,
      durA: ASSEMBLE_MS - delayA,
      delayD,
      durD,
      phase,
      phase2,
      size,
      alpha,
      flags,
      vx,
      vy,
      ampX,
      ampY,
      freqX,
      freqY,
      freqA,
      dux,
      duy,
      dbow,
    });
  };

  const addGlyph = (idx: number, outline: boolean): void => {
    const x = idx % rw;
    const y = (idx / rw) | 0;
    const tx = clampX(rx + x + (rand() - 0.5) * 0.8);
    const ty = clampY(ry + y + (rand() - 0.5) * 0.8);
    const [sx, sy] = scatterPoint(tx, ty, 26);
    const left = tx < cx ? rand() > 0.08 : rand() < 0.08;
    const table = left ? BLUE_TEXT : PURPLE_TEXT;
    // Desynced "star swarm" breathing: own fixed direction, own phase, amplitude 50–100% of the
    // peak (desktop peak 2.0 px → 1.0–2.0 px; mobile peak 1.5 px → 0.75–1.5 px).
    const mAng = rand() * Math.PI * 2;
    const mvx = Math.cos(mAng);
    const mvy = Math.sin(mAng);
    let amp = (mobile ? 1.5 : 2.0) * (0.5 + rand() * 0.5);
    // Clamp the oscillation to the ink bounding box (+0.3 px) so the word's box stays put.
    let posLim = 1e9;
    let negLim = 1e9;
    if (mvx > 1e-5) {
      posLim = Math.min(posLim, (inkMaxX + 0.3 - tx) / mvx);
      negLim = Math.min(negLim, (tx - inkMinX + 0.3) / mvx);
    } else if (mvx < -1e-5) {
      posLim = Math.min(posLim, (inkMinX - 0.3 - tx) / mvx);
      negLim = Math.min(negLim, (tx - inkMaxX - 0.3) / mvx);
    }
    if (mvy > 1e-5) {
      posLim = Math.min(posLim, (inkMaxY + 0.3 - ty) / mvy);
      negLim = Math.min(negLim, (ty - inkMinY + 0.3) / mvy);
    } else if (mvy < -1e-5) {
      posLim = Math.min(posLim, (inkMinY - 0.3 - ty) / mvy);
      negLim = Math.min(negLim, (ty - inkMaxY - 0.3) / mvy);
    }
    const allow = Math.min(posLim, negLim);
    if (allow < amp) amp = allow;
    if (amp < 0) amp = 0;
    const phase = rand() * Math.PI * 2;
    // Dissolve: radial outward from this letter's centre ±25° perturbation + curved bow;
    // staggered start and slightly varied duration for per-particle speed variation.
    const xOrig = rx + x;
    let gcx = glyphCenters[0];
    let gBest = 1e9;
    for (let k = 0; k < glyphCenters.length; k++) {
      const d = Math.abs(xOrig - glyphCenters[k]);
      if (d < gBest) {
        gBest = d;
        gcx = glyphCenters[k];
      }
    }
    const rAng = Math.atan2(ty - cyW, tx - gcx);
    const dAng = rAng + (rand() * 2 - 1) * 25 * (Math.PI / 180);
    const dbow = (rand() < 0.5 ? -1 : 1) * (outline ? 0.1 + rand() * 0.16 : 0.09 + rand() * 0.15);
    const delayD = rand() * 0.15 * DISSOLVE_MS;
    const durD = (DISSOLVE_MS - delayD) * (0.84 + rand() * 0.16);
    const size = mobile
      ? outline
        ? 1.8 + rand() * 0.7
        : 1.5 + rand() * 0.5
      : outline
        ? 2.1 + rand() * 0.8
        : 1.75 + rand() * 0.55;
    const alpha = outline ? 1 : 0.84 + rand() * 0.05;
    pushDraft(
      table[(rand() * table.length) | 0],
      sx,
      sy,
      tx,
      ty,
      0.08 + rand() * 0.2,
      rand() * 140,
      delayD,
      durD,
      phase,
      Math.sin(phase),
      size,
      alpha,
      outline ? KIND_OUTLINE : KIND_INNER,
      mvx,
      mvy,
      amp,
      0,
      0,
      0,
      0,
      Math.cos(dAng),
      Math.sin(dAng),
      dbow,
    );
  };

  for (let i = 0; i < outlinePixels.length; i++) addGlyph(outlinePixels[i], true);
  for (let i = 0; i < innerPixels.length; i++) addGlyph(innerPixels[i], false);

  const textCount = drafts.length;
  // Keep-out rect around the word (+ a strip above it): idle dust is never drawn inside it, so the
  // glyphs stay clean and nothing clusters above LIUHUANG.
  const kx0 = Math.min(wordRect.left, textRect.left) - 26;
  const kx1 = Math.max(wordRect.right, textRect.right) + 26;
  const ky0 = Math.min(wordRect.top, textRect.top) - 30;
  const ky1 = Math.max(wordRect.bottom, textRect.bottom) + 16;

  // Environment particles: sparse, dim, slow. Kept within 35–40% of the batch: never more than the
  // 37% target and never more than 2/3 of the glyph count (≤ 40%); since textCount ≤ 63% of the
  // cap the share is always 37–40%.
  const dustCount = Math.min(dustTarget, Math.floor((textCount * 2) / 3));
  for (let i = 0; i < dustCount; i++) {
    let sx = 0;
    let sy = 0;
    let tx = 0;
    let ty = 0;
    for (let k = 0; k < 8; k++) {
      if (rand() < 0.72) {
        sx = clampX(8 + rand() * (vw - 16));
        sy = clampY(8 + rand() * (vh - 16));
      } else {
        sx = clampX(cx + (rand() + rand() - 1) * vw * 0.58);
        sy = clampY(cy + (rand() + rand() - 1) * vh * 0.52);
      }
      tx = clampX(sx + (cx - sx) * (0.015 + rand() * 0.03) + (rand() * 2 - 1) * 6);
      ty = clampY(sy + (cy - sy) * (0.01 + rand() * 0.025) + (rand() * 2 - 1) * 6);
      if (!(tx > kx0 - 10 && tx < kx1 + 10 && ty > ky0 - 10 && ty < ky1 + 10)) break;
    }
    const gx = (tx - cx) / (vw * 0.5);
    const gy = (ty - cy) / (vh * 0.38);
    const glow = Math.min(1, Math.sqrt(gx * gx + gy * gy));
    const left = tx < cx ? rand() > 0.1 : rand() < 0.1;
    const table = left ? BLUE_DUST : PURPLE_DUST;
    const rAng = Math.atan2(ty - cyW, tx - cxW);
    const dAng = rAng + (rand() * 2 - 1) * 25 * (Math.PI / 180);
    const dbow = (rand() < 0.5 ? -1 : 1) * (0.09 + rand() * 0.15);
    const delayD = rand() * 0.15 * DISSOLVE_MS;
    const durD = (DISSOLVE_MS - delayD) * (0.84 + rand() * 0.16);
    pushDraft(
      table[(rand() * table.length) | 0],
      sx,
      sy,
      tx,
      ty,
      0.05 + rand() * 0.1,
      rand() * 220,
      delayD,
      durD,
      rand() * Math.PI * 2,
      rand() * Math.PI * 2,
      0.9 + rand() * 0.75,
      (0.22 + 0.12 * (1 - glow)) * (0.8 + rand() * 0.3),
      KIND_DUST,
      (rand() * 2 - 1) * 3.2,
      -(1.4 + rand() * 4.2),
      3 + rand() * 5,
      2.4 + rand() * 3.8,
      0.25 + rand() * 0.32,
      0.22 + rand() * 0.28,
      0.7 + rand() * 0.5,
      Math.cos(dAng),
      Math.sin(dAng),
      dbow,
    );
  }

  const n = drafts.length;
  if (!n) return null;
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
    phase2: new Float32Array(n),
    size: new Float32Array(n),
    alpha: new Float32Array(n),
    flags: new Uint8Array(n),
    vx: new Float32Array(n),
    vy: new Float32Array(n),
    ampX: new Float32Array(n),
    ampY: new Float32Array(n),
    freqX: new Float32Array(n),
    freqY: new Float32Array(n),
    freqA: new Float32Array(n),
    dux: new Float32Array(n),
    duy: new Float32Array(n),
    dbow: new Float32Array(n),
    groupStart: new Int32Array(GROUPS + 1),
    dpr,
    cxW,
    cyW,
    kx0,
    ky0,
    kx1,
    ky1,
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
    f.dax[i] = 0;
    f.dbx[i] = 0;
    f.day[i] = 0;
    f.dby[i] = 0;
    f.delayA[i] = p.delayA;
    f.durA[i] = p.durA;
    f.delayD[i] = p.delayD;
    f.durD[i] = p.durD;
    f.phase[i] = p.phase;
    f.phase2[i] = p.phase2;
    f.size[i] = p.size;
    f.alpha[i] = p.alpha;
    f.flags[i] = p.flags;
    f.vx[i] = p.vx;
    f.vy[i] = p.vy;
    f.ampX[i] = p.ampX;
    f.ampY[i] = p.ampY;
    f.freqX[i] = p.freqX;
    f.freqY[i] = p.freqY;
    f.freqA[i] = p.freqA;
    f.dux[i] = p.dux;
    f.duy[i] = p.duy;
    f.dbow[i] = p.dbow;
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
 * v1.16–v1.21 curtain controller: gather (0.9 s from t0) → idle (indefinitely; interaction
 * listeners are armed once the gather completes at t0+0.9 s — there is no auto-entry timer) →
 * dissolve (1.2 s from the trigger t1). All stages share the same CurtainField and canvas;
 * finish() removes everything and unlocks. While live, <html> carries .curtain-managed so the
 * inline safety timer never clears a normally idling curtain.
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
    raf = 0;
    timer = 0;
    hardStop = 0;
    watchdog = 0;
    armTimer = 0;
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
    root.classList.remove('curtain-release', 'curtain-live', 'curtain-managed', 'curtain-armed');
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

  // Fallback path when the module fails before taking over (no canvas / 2D / sampling / rAF at
  // setup; .curtain-managed is NOT set): the CSS fallback animations fade the curtain + glows
  // from FALLBACK_IDLE_MS (5.4 s) over ~1.2 s; this timer only cleans up right after (t0 + 6.68 s).
  const deferredCleanup = (): void => {
    timer = window.setTimeout(finish, Math.max(0, t0 + FALLBACK_IDLE_MS + DISSOLVE_MS + 80 - performance.now()));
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
    // Particle counts for verification: outline, interior, environment.
    let cOut = 0;
    let cInner = 0;
    let cDust = 0;
    for (let i = 0; i < sampled.flags.length; i++) {
      const k = sampled.flags[i];
      if (k === KIND_OUTLINE) cOut++;
      else if (k === KIND_INNER) cInner++;
      else cDust++;
    }
    cv.dataset.parts = `${cOut},${cInner},${cDust}`;
    vw = w;
    vh = h;
    field = sampled;
    canvas = cv;
    ctx = c2d;
    // curtain-live: disables the CSS fallback animations; curtain-managed: tells the inline 7.8 s
    // safety timer to leave the curtain alone while the module is in control (indefinite idle).
    root.classList.add('curtain-live', 'curtain-managed');
  } catch {
    document.querySelectorAll('.curtain-particles').forEach((n) => n.remove());
    deferredCleanup();
    return;
  }

  // Interaction listeners are armed only after the gather has completed (t0+0.9 s), so clicks
  // during the gather never cause a half-formed dissolve. There is no auto-entry timer: the
  // curtain idles indefinitely (with its breathing hint) until a click / touch / wheel / touch
  // scroll / non-Esc key triggers the dissolve.
  const beginDissolve = (): void => {
    if (!alive || triggered) return;
    triggered = true;
    triggerAt = performance.now();
    const hint = curtain.querySelector<HTMLElement>('.curtain-hint');
    // Read the hint's current breathing opacity before .curtain-release hides it.
    const hintOp = hint ? parseFloat(getComputedStyle(hint).opacity) || 0 : 0;
    removeTriggers();
    root.classList.add('curtain-release');
    // Fade the idle hint out from its current opacity (180 ms) while the particles leave.
    if (hint && hintOp > 0.001) {
      hint.style.animation = 'none';
      hint.style.opacity = String(hintOp);
      void hint.offsetWidth;
      hint.style.transition = 'opacity 180ms ease-out';
      hint.style.opacity = '0';
    }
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
    // Hard stop from the trigger: clears everything by t1 + 1.32 s even if rAF stalls.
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
    },
    Math.max(0, idleAt - performance.now()),
  );

  // Zero-allocation rAF loop for all three stages (typed arrays only; no per-frame objects,
  // strings or closures; CSS handles the backdrop/glow/hint fades, the loop only draws pixels).
  const frame = (now: number): void => {
    if (!alive || !ctx || !field) return;
    try {
      const f = field;
      if (!triggered) {
        // Stage 0 (gather) / stage 1 (idle): the same particle batch.
        const tA = now - t0;
        ctx.clearRect(0, 0, vw, vh);
        if (tA < ASSEMBLE_MS) {
          // Gather: every particle eases from its scattered start to its settled spot.
          for (let g = 0; g < GROUPS; g++) {
            ctx.fillStyle = FILLS[g];
            const end = f.groupStart[g + 1];
            for (let i = f.groupStart[g]; i < end; i++) {
              let u = (tA - f.delayA[i]) / f.durA[i];
              if (u < 0) u = 0;
              else if (u > 1) u = 1;
              const q = 1 - u;
              const e = 1 - q * q * q; // easeOutCubic gather progress (same curve as the fade/rise)
              const e2 = e * e;
              const a = f.alpha[i] * (0.3 + 0.7 * u);
              if (a <= 0.015) continue;
              const s = f.size[i];
              ctx.globalAlpha = a > 1 ? 1 : a;
              ctx.fillRect(f.sx[i] + f.aax[i] * e + f.abx[i] * e2 - s * 0.5, f.sy[i] + f.aay[i] * e + f.aby[i] * e2 - s * 0.5, s, s);
            }
          }
        } else {
          // Idle (v1.21): desynced star-swarm breathing. Every particle moves on its own phase
          // and amplitude; there is no shared heartbeat and no whole-word scale/lift. Glyph
          // offsets are exactly 0 at tS = 0 and clamped inside the ink box so the word's box
          // stays put. Dust drifts slowly with independent sway + alpha/size breathing and is
          // faded out inside the word keep-out rect. No per-frame allocations.
          const tS = (tA - ASSEMBLE_MS) * 0.001;
          const ww = vw + 32;
          const wh = vh + 32;
          const th = tS * OMEGA;
          const kx0 = f.kx0;
          const kx1 = f.kx1;
          const ky0 = f.ky0;
          const ky1 = f.ky1;
          for (let g = 0; g < GROUPS; g++) {
            ctx.fillStyle = FILLS[g];
            const end = f.groupStart[g + 1];
            for (let i = f.groupStart[g]; i < end; i++) {
              if (f.flags[i] !== KIND_DUST) {
                const s = f.size[i];
                const sn = Math.sin(th + f.phase[i]) - f.phase2[i];
                const gx = f.tx[i] + f.vx[i] * f.ampX[i] * sn;
                const gy = f.ty[i] + f.vy[i] * f.ampX[i] * sn;
                const a = f.alpha[i];
                if (a <= 0.015) continue;
                ctx.globalAlpha = a > 1 ? 1 : a;
                ctx.fillRect(gx - s * 0.5, gy - s * 0.5, s, s);
                continue;
              }
              const ph = f.phase[i];
              const ph2 = f.phase2[i];
              let px = f.tx[i] + f.vx[i] * tS + f.ampX[i] * (Math.sin(ph + tS * f.freqX[i]) - Math.sin(ph));
              let py = f.ty[i] + f.vy[i] * tS + f.ampY[i] * (Math.cos(ph2 + tS * f.freqY[i]) - Math.cos(ph2));
              px = ((((px + 16) % ww) + ww) % ww) - 16;
              py = ((((py + 16) % wh) + wh) % wh) - 16;
              // Keep-out envelope around the word (+ strip above): zero inside the rect, fading in
              // over ~18 px outside it, so dust never sits on the glyphs or right above LIUHUANG.
              const inside = Math.min(px - kx0, kx1 - px, py - ky0, ky1 - py);
              if (inside >= 0) continue;
              let keep = -inside * 0.055;
              if (keep > 1) keep = 1;
              let edge = Math.min((px + 16) * 0.045, (vw + 16 - px) * 0.045, (py + 16) * 0.045, (vh + 16 - py) * 0.045);
              if (edge <= 0) continue;
              if (edge > 1) edge = 1;
              const breathe = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(ph + tS * f.freqA[i]));
              const a = f.alpha[i] * breathe * edge * keep;
              if (a <= 0.015) continue;
              const s = f.size[i] * (1 + 0.12 * Math.sin(tS * 0.6 + ph2));
              ctx.globalAlpha = a > 1 ? 1 : a;
              ctx.fillRect(px - s * 0.5, py - s * 0.5, s, s);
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
      // Stage 2: dissolve (~1.2 s from the trigger).
      if (!dissolveStarted) {
        dissolveStarted = true;
        // Bake each particle's current idle position into the anchors (tx/ty) and rebuild its
        // outward dissolve curve from there (no jump, same particle batch): glyphs keep their
        // star-swarm offset, dust keeps its drifted/wrapped position and its idle visibility.
        // The curve ends past the viewport edge along dux/duy (exit distance + 24–110 px margin)
        // with a curved bow from dbow.
        const trigIdleS = Math.max(0, (triggerAt - (t0 + ASSEMBLE_MS)) * 0.001);
        const th = trigIdleS * OMEGA;
        const ww = vw + 32;
        const wh = vh + 32;
        const kx0 = f.kx0;
        const kx1 = f.kx1;
        const ky0 = f.ky0;
        const ky1 = f.ky1;
        for (let i = 0; i < f.tx.length; i++) {
          let px: number;
          let py: number;
          if (f.flags[i] === KIND_DUST) {
            const ph = f.phase[i];
            const ph2 = f.phase2[i];
            px = f.tx[i] + f.vx[i] * trigIdleS + f.ampX[i] * (Math.sin(ph + trigIdleS * f.freqX[i]) - Math.sin(ph));
            py = f.ty[i] + f.vy[i] * trigIdleS + f.ampY[i] * (Math.cos(ph2 + trigIdleS * f.freqY[i]) - Math.cos(ph2));
            px = ((((px + 16) % ww) + ww) % ww) - 16;
            py = ((((py + 16) % wh) + wh) % wh) - 16;
            const inside = Math.min(px - kx0, kx1 - px, py - ky0, ky1 - py);
            let keep = inside >= 0 ? 0 : -inside * 0.055;
            if (keep > 1) keep = 1;
            let edge = Math.min((px + 16) * 0.045, (vw + 16 - px) * 0.045, (py + 16) * 0.045, (vh + 16 - py) * 0.045);
            if (edge < 0) edge = 0;
            else if (edge > 1) edge = 1;
            const breathe = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(ph + trigIdleS * f.freqA[i]));
            f.alpha[i] *= keep * edge * breathe;
          } else {
            const sn = Math.sin(th + f.phase[i]) - f.phase2[i];
            px = f.tx[i] + f.vx[i] * f.ampX[i] * sn;
            py = f.ty[i] + f.vy[i] * f.ampX[i] * sn;
          }
          const ux = f.dux[i];
          const uy = f.duy[i];
          const sx0 = px < 0 ? 0 : px > vw ? vw : px;
          const sy0 = py < 0 ? 0 : py > vh ? vh : py;
          let tExit = 1e9;
          if (ux > 1e-4) {
            const d = (vw - sx0) / ux;
            if (d < tExit) tExit = d;
          } else if (ux < -1e-4) {
            const d = -sx0 / ux;
            if (d < tExit) tExit = d;
          }
          if (uy > 1e-4) {
            const d = (vh - sy0) / uy;
            if (d < tExit) tExit = d;
          } else if (uy < -1e-4) {
            const d = -sy0 / uy;
            if (d < tExit) tExit = d;
          }
          if (tExit > 5000 || tExit < 0) tExit = 400;
          let bs = (Math.imul(i + 1, 0x9e3779b1) ^ 0x85ebca6b) >>> 0;
          bs = (Math.imul(bs ^ (bs >>> 15), 0x2c1b3c6d) + 0x297a2d39) >>> 0;
          const dist = tExit + 24 + (((bs >>> 8) & 1023) / 1023) * 86;
          const ex = px + ux * dist;
          const ey = py + uy * dist;
          const bow = f.dbow[i] * dist;
          const qx = (px + ex) * 0.5 - uy * bow;
          const qy = (py + ey) * 0.5 + ux * bow;
          f.dax[i] = 2 * (qx - px);
          f.dbx[i] = px - 2 * qx + ex;
          f.day[i] = 2 * (qy - py);
          f.dby[i] = py - 2 * qy + ey;
          f.tx[i] = px;
          f.ty[i] = py;
        }
      }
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
          let e = 0;
          if (local > 0) {
            const u = local / f.durD[i];
            if (u >= 1) continue;
            const q = 1 - u;
            e = u * u; // easeInQuad: gentle loosening at first, then progressive acceleration
            const sq = Math.sqrt(q);
            fade = sq * Math.sqrt(sq); // q^0.75: still visible as particles reach / cross the edge
          }
          const a = f.alpha[i] * fade;
          if (a < 0.02) continue;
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
        // Drawing failed before any trigger: keep waiting for click / key / scroll entry on the static curtain.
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
