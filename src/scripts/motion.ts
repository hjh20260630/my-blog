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
// Curtain timing (v1.19): gather 0.9 s from t0 → idle until the user enters (no auto timer: only a
// click / scroll / key triggers) → dissolve 2.0 s from the trigger moment t1. Content tiers start
// rising at t1+150 ms, step 80 ms apart, rise for 760 ms on cubic-bezier(0.33, 1, 0.68, 1) ==
// easeOutCubic, so content is fully in by t1 + 1.15 s while particles keep dissolving to ~2 s;
// finish() removes everything at t1 + ~2.0 s. CSS fallback (module never takes over) fades the
// curtain + glows from FALLBACK_IDLE_MS; the inline 7.8 s safety timer only clears non-managed ones.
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

// ---------- v1.13–v1.19 curtain particles ----------
const CURTAIN_WORD = 'LIUHUANG';
const DISSOLVE_MS = 2000;
const MAX_DPR = 1.5;
// v1.17 budgets: glyph text keeps ~65% of the sampled pixels and is budgeted first; environment
// dust takes ~30–40% of the total. Totals are capped at 1800 desktop / 900 mobile.
const TEXT_PICK = 0.62;
const CAP_DESKTOP = 1800;
const CAP_MOBILE = 900;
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
 *            progress) landing on the settled position T (glyph pixel for text, home spot for dust)
 * - Idle:    v1.20 — the word itself does NOT scale or move as a whole. Each glyph particle
 *            shifts internally around its settled spot by 0.9–2.6 px along its own fixed
 *            direction, driven by the shared 2.8 s heartbeat envelope (lub at 0.30 s, dub at
 *            0.44 s, recoil dip at 0.62 s, then rest); particles near the ink bounding box are
 *            damped so the word bbox stays put while inner gaps open/tighten. Glyph alpha softly
 *            breathes 0.93–1.0; offsets are 0 (and velocity 0) at t = 0. Dust particles drift
 *            across the whole screen (vx/vy + sway) with edge wrap/fade and soft breathing, kept
 *            out of the word keep-out rect.
 * - Dissolve: v1.20 — every particle flies outward 360° from its current position past the
 *            viewport edge along a gently bowed quadratic path (endpoint = exit point along the
 *            particle's own direction + 70–220 px margin, rebuilt at the trigger moment);
 *            pos(eD) = T + aD*eD + bD*eD² with eD = u^1.25 (slight acceleration), opacity =
 *            alpha0 · (1 - u)^1.35 so particles stay visible until they reach the edges.
 * Text particles are sampled once from the LIUHUANG glyph mask (~62%); ~30–40% environment dust
 * rides in the same batch (one set of typed arrays, one rAF loop, no per-frame allocation).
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
  // v1.17: particle kind (1 = environment dust) + idle dust drift/breathing params (0 for glyphs).
  flags: Uint8Array;
  vx: Float32Array;
  vy: Float32Array;
  ampX: Float32Array;
  ampY: Float32Array;
  freqX: Float32Array;
  freqY: Float32Array;
  phase2: Float32Array;
  // v1.20: dissolve direction (unit vector, 360° outward) + curved-flight bow fraction.
  dux: Float32Array;
  duy: Float32Array;
  dbow: Float32Array;
  groupStart: Int32Array;
  dpr: number;
  // v1.18: glyph box (scale/lift origin = word centre) and the idle dust keep-out rect around the
  // word (no dust drawn over the glyphs or in the strip just above them).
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
  flags: number;
  vx: number;
  vy: number;
  ampX: number;
  ampY: number;
  freqX: number;
  freqY: number;
  phase2: number;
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

/** Smooth raised-cosine bump (C¹ at both edges): 1 at p = c, 0 outside |p - c| < w. */
function pulse(p: number, c: number, w: number): number {
  const d = p - c;
  if (d <= -w || d >= w) return 0;
  const k = Math.cos((Math.PI * 0.5 * d) / w);
  return k * k;
}

// Heartbeat envelope (v1.19/v1.20): one lub-dub cycle per 2.8 s, cycle phase p = (tS mod 2.8)/2.8.
//   lub   : centre 0.107 (t≈0.30 s), half-width 0.075, weight 1.00  (gaps open the most)
//   dub   : centre 0.157 (t≈0.44 s, +0.14 s), half-width 0.050, weight 0.45
//   recoil: centre 0.221 (t≈0.62 s), half-width 0.055, weight -0.55 (gaps tighten slightly)
//   then rest (envelope 0) until the next cycle; in p ∈ [-0.032, 0.032] every bump is 0, so a
//   per-particle phase stagger of ±0.028 keeps every offset exactly 0 (and velocity 0) at t = 0.
const HEART_T = 2.8;
const HEART_LUB_C = 0.107;
const HEART_LUB_W = 0.075;
const HEART_DUB_C = 0.157;
const HEART_DUB_W = 0.05;
const HEART_REC_C = 0.221;
const HEART_REC_W = 0.055;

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
 * Rasterise LIUHUANG once (glyph pixels only — the rule above the word is no longer sampled);
 * keep ~62% of the glyph pixels (caps 1800 desktop / 900 mobile, text budgeted first) plus
 * environment dust (30–40% of the batch, kept out of the word keep-out rect). Every particle gets
 * a scattered start, a curved gather path to its settled position and a short curved dissolve drift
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

  // Mask region: glyph pixels only (v1.18: the decorative rule above the word is no longer part
  // of the sampling mask, so no stray particles are generated above LIUHUANG).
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

  // Ink bounding box (candidate pixels) — used for gap-breathing damping near the word edges and
  // as the radial centre for the 360° dissolve directions.
  let inkMinX = 1e9;
  let inkMaxX = -1;
  let inkMinY = 1e9;
  let inkMaxY = -1;
  for (let i = 0; i < candX.length; i++) {
    const x = rx + candX[i];
    const y = ry + candY[i];
    if (x < inkMinX) inkMinX = x;
    if (x > inkMaxX) inkMaxX = x;
    if (y < inkMinY) inkMinY = y;
    if (y > inkMaxY) inkMaxY = y;
  }
  const cxW = (inkMinX + inkMaxX) * 0.5;
  const cyW = (inkMinY + inkMaxY) * 0.5;

  // Budget (unchanged since v1.17): text first (~62% of glyph pixels, larger and fully opaque),
  // environment dust 30–40% of the total, spread across the whole screen; caps 1800 / 900.
  const mobile = vw < 640 || coarse.matches;
  const cap = mobile ? CAP_MOBILE : CAP_DESKTOP;
  const area = vw * vh;
  const dustRaw = mobile ? Math.round(area / 1100) : Math.round(area / 2150);
  const dustTarget = Math.min(cap, mobile ? Math.min(300, Math.max(250, dustRaw)) : Math.min(560, Math.max(480, dustRaw)));
  // Keep dust at 30–40% of the batch: text may take at most ~2.3× the dust count.
  const textMax = Math.max(0, Math.min(cap - dustTarget, Math.floor(dustTarget * 2.3)));
  const pick = Math.min(TEXT_PICK, textMax / candX.length);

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
    phase: number,
    size: number,
    alpha: number,
    flags: number,
    vx: number,
    vy: number,
    ampX: number,
    ampY: number,
    freqX: number,
    freqY: number,
    phase2: number,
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
      dax: 0,
      dbx: 0,
      day: 0,
      dby: 0,
      delayA,
      durA: ASSEMBLE_MS - delayA,
      delayD,
      durD: DISSOLVE_MS - delayD,
      phase,
      size,
      alpha,
      flags,
      vx,
      vy,
      ampX,
      ampY,
      freqX,
      freqY,
      phase2,
      dux,
      duy,
      dbow,
    });
  };

  // Glyph particles: gather onto ~62% of the glyph pixels (desktop 1.8–2.75 px / mobile 1.55–2.4 px,
  // alpha 1). At idle each glyph shifts internally around its settled spot (v1.20 gap breathing):
  //   vx/vy = fixed unit micro-direction, ampX/ampY = x/y amplitude in px (damped near the ink
  //   box so the overall word bbox barely moves), phase = ±0.028 cycle stagger.
  // Dissolve: dux/duy = 360° outward direction (55% radial from the word centre ±25–45°, 45% random).
  let textCount = 0;
  for (let i = 0; i < candX.length && textCount < textMax; i++) {
    if (rand() > pick) continue;
    const tx = clampX(rx + candX[i] + (rand() - 0.5) * 0.8);
    const ty = clampY(ry + candY[i] + (rand() - 0.5) * 0.8);
    const [sx, sy] = scatterPoint(tx, ty, 26);
    const left = tx < cx ? rand() > 0.08 : rand() < 0.08;
    const table = left ? BLUE_TEXT : PURPLE_TEXT;
    // Gap-breathing micro-motion: deterministic per-particle direction + amplitude (px).
    const mAng = rand() * Math.PI * 2;
    const mAmp = mobile ? 0.9 + rand() * 1.1 : 1.2 + rand() * 1.4;
    let wx = Math.min(tx - inkMinX, inkMaxX - tx) / 8;
    if (wx < 0.25) wx = 0.25;
    else if (wx > 1) wx = 1;
    let wy = Math.min(ty - inkMinY, inkMaxY - ty) / 8;
    if (wy < 0.25) wy = 0.25;
    else if (wy > 1) wy = 1;
    const phaseShift = (rand() * 2 - 1) * 0.028;
    // 360° outward dissolve direction + gentle flight bow.
    const rAng = Math.atan2(ty - cyW, tx - cxW);
    const dAng = rand() < 0.55 ? rAng + (rand() * 2 - 1) * (25 + rand() * 20) * (Math.PI / 180) : rand() * Math.PI * 2;
    const dbow = (rand() < 0.5 ? -1 : 1) * (0.05 + rand() * 0.09);
    pushDraft(
      table[(rand() * table.length) | 0],
      sx,
      sy,
      tx,
      ty,
      0.08 + rand() * 0.2,
      rand() * 140,
      rand() * 70,
      phaseShift,
      mobile ? 1.55 + rand() * 0.85 : 1.8 + rand() * 0.95,
      1,
      0,
      Math.cos(mAng),
      Math.sin(mAng),
      mAmp * wx,
      mAmp * wy,
      0,
      0,
      0,
      Math.cos(dAng),
      Math.sin(dAng),
      dbow,
    );
    textCount++;
  }

  // Keep-out rect around the word (+ a strip above it, where the old rule used to be): idle dust
  // is never drawn inside it, so the glyphs stay clean and nothing clusters above LIUHUANG.
  const kx0 = Math.min(wordRect.left, textRect.left) - 26;
  const kx1 = Math.max(wordRect.right, textRect.right) + 26;
  const ky0 = Math.min(wordRect.top, textRect.top) - 30;
  const ky1 = Math.max(wordRect.bottom, textRect.bottom) + 16;

  // Environment dust (~30–40% of the batch): full-screen distribution (72% uniform incl. corners,
  // 28% slightly weighted toward the centre), dim and small; drifts + breathes during idle and
  // scatters outward to the nearest screen edge on dissolve.
  const dustCount = Math.max(0, Math.min(dustTarget, cap - drafts.length));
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
    const dAng = rand() < 0.55 ? rAng + (rand() * 2 - 1) * (25 + rand() * 20) * (Math.PI / 180) : rand() * Math.PI * 2;
    const dbow = (rand() < 0.5 ? -1 : 1) * (0.04 + rand() * 0.08);
    pushDraft(
      table[(rand() * table.length) | 0],
      sx,
      sy,
      tx,
      ty,
      0.05 + rand() * 0.1,
      rand() * 220,
      30 + rand() * 230,
      rand() * Math.PI * 2,
      1.0 + rand() * 1.2,
      (0.22 + 0.16 * (1 - glow)) * (0.75 + rand() * 0.5),
      1,
      (rand() * 2 - 1) * 5,
      -(4 + rand() * 10),
      5 + rand() * 10,
      4 + rand() * 8,
      0.45 + rand() * 0.7,
      0.4 + rand() * 0.6,
      rand() * Math.PI * 2,
      Math.cos(dAng),
      Math.sin(dAng),
      dbow,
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
    flags: new Uint8Array(n),
    vx: new Float32Array(n),
    vy: new Float32Array(n),
    ampX: new Float32Array(n),
    ampY: new Float32Array(n),
    freqX: new Float32Array(n),
    freqY: new Float32Array(n),
    phase2: new Float32Array(n),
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
    f.flags[i] = p.flags;
    f.vx[i] = p.vx;
    f.vy[i] = p.vy;
    f.ampX[i] = p.ampX;
    f.ampY[i] = p.ampY;
    f.freqX[i] = p.freqX;
    f.freqY[i] = p.freqY;
    f.phase2[i] = p.phase2;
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
 * v1.16–v1.18 curtain controller: gather (0.9 s from t0) → idle (indefinitely; interaction
 * listeners are armed once the gather completes at t0+0.9 s — there is no auto-entry timer) →
 * dissolve (1.4 s from the trigger t1). All stages share the same CurtainField and canvas;
 * finish() removes everything and unlocks. While live, <html> carries .curtain-managed so the
 * inline failure-safety timer never clears a normally idling curtain.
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
  // from FALLBACK_IDLE_MS (5.4 s) over ~2.0 s; this timer only cleans up right after (t0 + 7.48 s).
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
  // during the gather never cause a half-formed dissolve. There is no auto-entry timer (v1.18):
  // the curtain idles indefinitely until a click / touch / wheel / touch scroll / non-Esc key.
  const beginDissolve = (): void => {
    if (!alive || triggered) return;
    triggered = true;
    triggerAt = performance.now();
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
    // Hard stop from the trigger: clears everything by t1 + 2.12 s even if rAF stalls.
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
  // strings or closures; CSS handles the backdrop/glow fades, the loop only draws canvas pixels).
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
          // Idle (v1.20): the word itself does NOT scale or move as a block. Each glyph particle
          // shifts internally around its settled spot by its own fixed direction × 0.9–2.6 px,
          // multiplied by the shared 2.8 s heartbeat envelope (lub 1.0 at 0.30 s, dub 0.45 at
          // 0.44 s, recoil -0.55 at 0.62 s, rest 0); particles near the ink box are damped, so
          // inner gaps open on the beat and tighten on recoil while the word bbox barely moves.
          // Glyph alpha softly breathes 0.93–1.0; offsets are 0 (velocity 0) at tS = 0. Dust
          // drifts across the whole screen with edge wrap/fade + soft breathing and is faded out
          // inside the word keep-out rect. No per-frame allocations.
          const tS = (tA - ASSEMBLE_MS) * 0.001;
          const ww = vw + 32;
          const wh = vh + 32;
          const pT = (tS % HEART_T) / HEART_T;
          const beatG = 0.03 * pulse(pT, HEART_LUB_C, HEART_LUB_W) + 0.012 * pulse(pT, HEART_DUB_C, HEART_DUB_W);
          const gAlpha = 1 - beatG * (0.07 / 0.03);
          const kx0 = f.kx0;
          const kx1 = f.kx1;
          const ky0 = f.ky0;
          const ky1 = f.ky1;
          for (let g = 0; g < GROUPS; g++) {
            ctx.fillStyle = FILLS[g];
            const end = f.groupStart[g + 1];
            for (let i = f.groupStart[g]; i < end; i++) {
              if (!f.flags[i]) {
                const s = f.size[i];
                let pp = pT + f.phase[i];
                if (pp >= 1) pp -= 1;
                else if (pp < 0) pp += 1;
                const env =
                  pulse(pp, HEART_LUB_C, HEART_LUB_W) +
                  0.45 * pulse(pp, HEART_DUB_C, HEART_DUB_W) -
                  0.55 * pulse(pp, HEART_REC_C, HEART_REC_W);
                const gx = f.tx[i] + f.vx[i] * f.ampX[i] * env;
                const gy = f.ty[i] + f.vy[i] * f.ampY[i] * env;
                ctx.globalAlpha = gAlpha > 1 ? 1 : gAlpha;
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
              const a = f.alpha[i] * (0.68 + 0.32 * Math.sin(tS + ph)) * edge * keep;
              if (a <= 0.015) continue;
              const s = f.size[i] * (1 + 0.14 * Math.sin(tS * 0.75 + ph2));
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
      // Stage 2: dissolve (2.0 s from the trigger).
      if (!dissolveStarted) {
        dissolveStarted = true;
        // Bake the current idle pose into the anchors (tx/ty) and rebuild each particle's outward
        // dissolve curve from where it actually is at the trigger moment (v1.20) — no jump, same
        // particle batch: glyph particles get their current gap-breathing offset, dust motes their
        // drifted/wrapped position. The curve ends past the viewport edge along dux/duy (exit
        // distance + 70–220 px margin) with a slight bow from dbow.
        const trigIdleS = Math.max(0, (triggerAt - (t0 + ASSEMBLE_MS)) * 0.001);
        const ww = vw + 32;
        const wh = vh + 32;
        const pT = (trigIdleS % HEART_T) / HEART_T;
        for (let i = 0; i < f.tx.length; i++) {
          let px: number;
          let py: number;
          if (!f.flags[i]) {
            let pp = pT + f.phase[i];
            if (pp >= 1) pp -= 1;
            else if (pp < 0) pp += 1;
            const env =
              pulse(pp, HEART_LUB_C, HEART_LUB_W) +
              0.45 * pulse(pp, HEART_DUB_C, HEART_DUB_W) -
              0.55 * pulse(pp, HEART_REC_C, HEART_REC_W);
            px = f.tx[i] + f.vx[i] * f.ampX[i] * env;
            py = f.ty[i] + f.vy[i] * f.ampY[i] * env;
          } else {
            const ph = f.phase[i];
            const ph2 = f.phase2[i];
            px = f.tx[i] + f.vx[i] * trigIdleS + f.ampX[i] * (Math.sin(ph + trigIdleS * f.freqX[i]) - Math.sin(ph));
            py = f.ty[i] + f.vy[i] * trigIdleS + f.ampY[i] * (Math.cos(ph2 + trigIdleS * f.freqY[i]) - Math.cos(ph2));
            px = ((((px + 16) % ww) + ww) % ww) - 16;
            py = ((((py + 16) % wh) + wh) % wh) - 16;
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
          const dist = tExit + 70 + (((bs >>> 8) & 1023) / 1023) * 150;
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
            e = u * Math.sqrt(Math.sqrt(u)); // u^1.25: gentle acceleration toward the screen edge
            fade = Math.pow(q, 1.35); // still visible while flying out; fades near the edge / end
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
