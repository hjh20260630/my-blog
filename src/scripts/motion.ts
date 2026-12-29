/*
 * v1.11 page motion (no dependencies):
 * - one-shot scroll reveal for [data-reveal] elements (fade + 14px rise, IntersectionObserver, once)
 * - pointer-following 3D tilt + shine for .project-item cards on fine pointers
 * Hidden states only exist while this script runs; reduced motion disables everything.
 */

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

// ---------- one-shot reveal ----------
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const REVEAL_MS = 520;
const REVEAL_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const REVEAL_RISE = '0 14px';
const STAGGER_MS = 70;
let revealOn = false;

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

function startReveal(): void {
  if (revealOn || reduced.matches || !revealEls.length || !('IntersectionObserver' in window)) return;
  revealOn = true;
  root.classList.add('motion-js');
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
  const vh = window.innerHeight || 1;
  for (const el of revealEls) {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.96 && rect.bottom > 0) reveal(el);
    else {
      el.classList.add('reveal-pending');
      io.observe(el);
    }
  }
}

function stopReveal(): void {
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
