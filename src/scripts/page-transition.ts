/*
 * v1.25 internal page transition (tiny, eager on every page).
 * Old page: same-origin page-link clicks are intercepted; a night-sky curtain rises from the
 * bottom (clip-path, 0.66 s) while the target HTML is streamed with fetch() for real byte
 * progress; after 100% + 0.2 s pause the handoff flag is written and the browser navigates.
 * New page: the inline head script (BaseLayout) mounts the same curtain already covering and
 * starts the upward reveal (0.66 s); this module attaches the canvas, blocks scrolling while
 * covered and removes everything when the reveal ends.
 * The same start() is exposed programmatically as window.__lhPageTransition(href) for the hidden
 * terminal's `open home|projects|about` (returns false when a transition cannot run, so the
 * caller falls back to a plain location.href jump).
 * Unrelated to the homepage first-load particle curtain (v1.23): clicks are ignored while that
 * curtain is armed, and a handoff skips it. Reduced motion / no JS never mount anything.
 */

const COVER = 660;
const PAUSE = 200;
const REVEAL = 660;
const FLAG = 'lh-pt';
const FX_STATE = 'lh-pt-fx'; // { seed, elapsed, wall } of the cover sky, resumed by the reveal page
const FX_TTL = 8000;

interface FxInit {
  seed: number;
  elapsed: number;
  wall: number;
}
interface FxRun {
  stop: () => void;
  snapshot: () => void;
}

let active = false;
let clean: (() => void) | null = null;

const reduced = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

function build(reveal: boolean): { curtain: HTMLDivElement; progress: HTMLElement; canvas: HTMLCanvasElement } {
  const curtain = document.createElement('div');
  curtain.className = reveal ? 'pt-curtain pt-reveal' : 'pt-curtain pt-cover';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.innerHTML =
    '<canvas class="pt-canvas"></canvas><div class="pt-word">' +
    'LIUHUANG'.replace(/./g, '<span class="pt-l"><span>$&</span></span>') +
    '</div><div class="pt-progress">LOADING ' +
    (reveal ? '100' : '0') +
    '%</div>';
  if (!reveal) curtain.querySelectorAll<HTMLElement>('.pt-l').forEach((el, i) => el.style.setProperty('--i', String(i)));
  return {
    curtain,
    progress: curtain.querySelector<HTMLElement>('.pt-progress')!,
    canvas: curtain.querySelector<HTMLCanvasElement>('.pt-canvas')!,
  };
}

// Scroll lock: overflow hidden + body padding-right = scrollbar width (same approach as v1.23), no layout jump.
function lock(): () => void {
  const root = document.documentElement;
  if (!root.style.getPropertyValue('--pt-gutter')) {
    root.style.setProperty('--pt-gutter', Math.max(0, innerWidth - root.clientWidth) + 'px');
  }
  root.classList.add('pt-armed');
  return () => {
    root.classList.remove('pt-armed');
    root.style.removeProperty('--pt-gutter');
  };
}

// Canvas effects + streaming live in a lazy chunk, loaded only while a curtain is on screen.
let lazy: Promise<typeof import('./page-transition-lazy')> | null = null;
const run = (): Promise<typeof import('./page-transition-lazy')> => (lazy ||= import('./page-transition-lazy'));

// One transition = one seed. A fresh seed starts a cover sky; a reveal sky resumes the cover's
// seed, elapsed time and wall clock (falling back to a fresh sky when the record is missing).
function newSeed(): number {
  try {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    if (a[0]) return a[0];
  } catch {}
  return ((Date.now() ^ Math.floor(Math.random() * 0x100000000)) >>> 0) || 1;
}

function startFx(canvas: HTMLCanvasElement, handoff?: FxInit): FxRun {
  const init: FxInit = handoff || { seed: newSeed(), elapsed: 0, wall: Date.now() };
  const t0 = performance.now();
  let handle: { stop: () => void; state: () => FxInit } | null = null;
  let dead = false;
  run()
    .then((m) => {
      if (!dead) handle = m.fx(canvas, init);
    })
    .catch(() => {});
  return {
    stop: () => {
      dead = true;
      if (handle) handle.stop();
      handle = null;
    },
    // Persist the sky's current time just before navigating so the next page continues it.
    snapshot: () => {
      if (dead) return;
      try {
        if (handle) {
          sessionStorage.setItem(FX_STATE, JSON.stringify(handle.state()));
        } else {
          const elapsed = init.elapsed + (performance.now() - t0);
          sessionStorage.setItem(FX_STATE, JSON.stringify({ seed: init.seed, elapsed, wall: Date.now() }));
        }
      } catch {}
    },
  };
}

function start(url: URL): void {
  if (active) return;
  active = true;
  try {
    sessionStorage.removeItem(FX_STATE); // drop any stale sky record from an earlier handoff
  } catch {}
  const { curtain, progress, canvas } = build(false);
  document.documentElement.appendChild(curtain);
  const fx = startFx(canvas);
  const unlock = lock();
  const timers: number[] = [];
  let covered = false;
  let fetched = false;
  let ratio = 0;
  let paused = false;
  let finished = false;

  const cleanup = (clearFlag = false): void => {
    if (finished) return;
    finished = true;
    fx.stop();
    unlock();
    curtain.remove();
    for (const id of timers) clearTimeout(id);
    if (clearFlag) {
      try {
        sessionStorage.removeItem(FLAG);
        sessionStorage.removeItem(FX_STATE);
      } catch {}
    }
    active = false;
    clean = null;
  };
  clean = () => cleanup();

  const render = (): void => {
    if (!covered) return;
    progress.textContent = `LOADING ${Math.round((fetched ? 1 : ratio) * 100)}%`;
  };

  // Pause ~0.2 s at 100 % once both the cover animation and the download are done, then hand off.
  const waitReveal = (): void => {
    if (!covered || !fetched || paused) return;
    paused = true;
    render();
    timers.push(
      window.setTimeout(() => {
        try {
          sessionStorage.setItem(FLAG, String(Date.now()));
        } catch {
          cleanup();
          location.href = url.href;
          return;
        }
        fx.snapshot();
        // Safety net: if the navigation never happens, restore the page and drop a stale flag.
        timers.push(window.setTimeout(() => cleanup(true), 12000));
        location.href = url.href;
      }, PAUSE),
    );
  };

  const fail = (): void => {
    cleanup(true);
    location.href = url.href;
  };

  timers.push(
    window.setTimeout(() => {
      covered = true;
      render();
      waitReveal();
    }, COVER),
  );

  run()
    .then((m) =>
      m.stream(url.href, (p) => {
        ratio = p;
        render();
      }),
    )
    .then(() => {
      fetched = true;
      ratio = 1;
      render();
      waitReveal();
    })
    .catch(fail);
}

// Shared by link clicks and the programmable entry (terminal `open`): start the transition for a
// same-origin page URL. Returns false whenever a transition cannot run, so the caller falls back
// to plain navigation (modifier keys / download / target are handled by the click handler).
function go(href: string): boolean {
  if (active || reduced()) return false;
  const root = document.documentElement;
  if (root.classList.contains('curtain-armed') || root.classList.contains('curtain-managed')) return false;
  if (document.querySelector('.curtain, .pt-curtain, dialog[open]')) return false;
  let url: URL;
  try {
    url = new URL(href, location.href);
  } catch {
    return false;
  }
  if (url.origin !== location.origin) return false;
  if (!url.pathname.endsWith('/')) return false; // pages only (skip files/assets)
  if (url.pathname === location.pathname && url.search === location.search) return false; // same page / hash
  // If sessionStorage is unavailable the handoff cannot work: browse normally.
  try {
    sessionStorage.setItem(FLAG, '0');
    sessionStorage.removeItem(FLAG);
  } catch {
    return false;
  }
  start(url);
  return true;
}

function onClick(event: MouseEvent): void {
  const t = event.target instanceof Element ? event.target : null;
  const a = t ? t.closest('a[href]') : null;
  if (active) {
    if (a) event.preventDefault();
    return;
  }
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!(a instanceof HTMLAnchorElement)) return;
  if (a.hasAttribute('download')) return;
  if (a.target && a.target !== '_self') return;
  if (go(a.href)) event.preventDefault();
}

// Parse the cover sky's { seed, elapsed, wall } record; anything stale or malformed → undefined.
function readHandoff(raw: string | null): FxInit | undefined {
  if (!raw) return undefined;
  try {
    const st = JSON.parse(raw) as Partial<FxInit>;
    const age = Date.now() - Number(st.wall);
    if (
      st &&
      typeof st.seed === 'number' &&
      isFinite(st.seed) &&
      typeof st.elapsed === 'number' &&
      isFinite(st.elapsed) &&
      st.elapsed >= 0 &&
      st.elapsed < FX_TTL &&
      typeof st.wall === 'number' &&
      isFinite(st.wall) &&
      age > -1000 &&
      age < FX_TTL
    ) {
      return { seed: st.seed >>> 0, elapsed: st.elapsed, wall: st.wall };
    }
  } catch {}
  return undefined;
}

// New page: the inline head script already mounted a covered curtain and started the reveal.
function initReveal(): void {
  const curtain = document.querySelector<HTMLElement>('.pt-curtain.pt-reveal');
  if (!curtain || reduced()) return;
  const t0 = Number(curtain.dataset.t0) || 0;
  const left = REVEAL - (performance.now() - t0);
  if (left <= 0) {
    curtain.remove();
    return;
  }
  curtain.dataset.fx = '1';
  const canvas = curtain.querySelector<HTMLCanvasElement>('.pt-canvas');
  const raw = curtain.getAttribute('data-fx-state');
  curtain.removeAttribute('data-fx-state');
  const fx = canvas ? startFx(canvas, readHandoff(raw)) : null;
  const unlock = lock();
  let done = false;
  const finish = (): void => {
    if (done) return;
    done = true;
    if (fx) fx.stop();
    unlock();
    curtain.remove();
    active = false;
    clean = null;
  };
  clean = finish;
  active = true;
  window.setTimeout(finish, left + 20);
}

try {
  initReveal();
} catch {
  // Page stays usable if the canvas or timer fails.
}

try {
  document.addEventListener('click', onClick);
  // Programmable entry for the hidden terminal (`open home|projects|about`): returns true when
  // the transition took over, false when the caller should navigate normally.
  (window as { __lhPageTransition?: (href: string) => boolean }).__lhPageTransition = go;
  addEventListener('pagehide', () => {
    if (clean) clean();
  });
} catch {
  // Links keep their default navigation.
}
