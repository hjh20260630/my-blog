/*
 * v1.24 hidden terminal launcher (tiny, eager on every page).
 * Enables the footer `>_` trigger, the backquote key and the #terminal hash;
 * the command core (./terminal-core) is only imported lazily on first open.
 */

let load: Promise<typeof import('./terminal-core')> | null = null;
const core = (): Promise<typeof import('./terminal-core')> => (load ||= import('./terminal-core'));

const isEditable = (t: EventTarget | null): boolean =>
  t instanceof HTMLElement && (t.isContentEditable || t.tagName === 'INPUT' || t.tagName === 'TEXTAREA');

const curtainActive = (): boolean =>
  document.documentElement.classList.contains('curtain-armed') ||
  !!document.querySelector('.curtain, .pt-curtain');

function open(trigger: HTMLElement | null): void {
  if (!curtainActive()) core().then((m) => m.openTerminal(trigger)).catch(() => {});
}

function init(): void {
  for (const btn of Array.from(document.querySelectorAll<HTMLButtonElement>('[data-terminal-open]'))) {
    btn.hidden = false;
    btn.addEventListener('click', () => open(btn));
  }

  addEventListener('keydown', (event) => {
    if (event.key !== '`' || event.ctrlKey || event.altKey || event.metaKey || isEditable(event.target)) return;
    const dialog = document.getElementById('secret-terminal') as HTMLDialogElement | null;
    if (dialog?.open) {
      event.preventDefault();
      core().then((m) => m.closeTerminal(true)).catch(() => {});
      return;
    }
    const snake = document.getElementById('snake-tv-dialog') as HTMLDialogElement | null;
    if (!dialog || curtainActive() || snake?.open) return;
    event.preventDefault();
    open(document.activeElement instanceof HTMLElement ? document.activeElement : null);
  });

  const fromHash = (): void => {
    if (location.hash !== '#terminal') return;
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch {}
    if (!curtainActive()) open(null);
  };
  fromHash();
  addEventListener('hashchange', fromHash);
}

try {
  init();
} catch {
  // Never expose broken controls; the page stays fully usable.
}
