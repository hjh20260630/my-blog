/*
 * v1.9 snake-TV easter-egg launcher (tiny, eager on the homepage).
 * The actual game module (./snake-tv) is only dynamically imported after the user
 * activates the "试玩" button (or dispatches `snake-tv:open` on document).
 */

import type { SnakeTvController } from './snake-tv';

let game: SnakeTvController | null = null;
let loading: Promise<void> | null = null;
let lastTrigger: HTMLElement | null = null;

function elements(): {
  dialog: HTMLDialogElement | null;
  root: HTMLElement | null;
  closeBtn: HTMLButtonElement | null;
  fallbackTitle: HTMLElement | null;
} {
  const dialog = document.getElementById('snake-tv-dialog');
  const dialogEl = dialog instanceof HTMLDialogElement ? dialog : null;
  return {
    dialog: dialogEl,
    root: dialogEl ? dialogEl.querySelector<HTMLElement>('.snake-tv') : null,
    closeBtn: dialogEl ? dialogEl.querySelector<HTMLButtonElement>('[data-snake-close]') : null,
    fallbackTitle: dialogEl ? dialogEl.querySelector<HTMLElement>('[data-fallback-title]') : null,
  };
}

async function loadGame(): Promise<SnakeTvController | null> {
  const { root, fallbackTitle } = elements();
  if (!root) return null;
  if (game) return game;
  if (!loading) {
    if (fallbackTitle) fallbackTitle.textContent = '正在准备复古电视…';
    loading = (async () => {
      try {
        const mod = await import('./snake-tv');
        const created = mod.initSnakeTv(root);
        if (created) game = created;
      } catch {
        // Keep the static fallback visible; never expose broken controls.
        if (fallbackTitle) fallbackTitle.textContent = '开启 JavaScript 可玩贪吃蛇';
      } finally {
        loading = null;
      }
    })();
  }
  await loading;
  return game;
}

function openModal(trigger: HTMLElement | null): void {
  const { dialog } = elements();
  if (!dialog || dialog.open) return;

  lastTrigger = trigger;
  document.documentElement.classList.add('snake-tv-open');
  dialog.classList.remove('is-entering');
  dialog.showModal();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    const dialogRect = dialog.getBoundingClientRect();
    let originX = dialogRect.width / 2;
    let originY = dialogRect.height / 2;
    if (trigger) {
      const triggerRect = trigger.getBoundingClientRect();
      originX = triggerRect.left + triggerRect.width / 2 - dialogRect.left;
      originY = triggerRect.top + triggerRect.height / 2 - dialogRect.top;
    }
    dialog.style.setProperty('--snake-origin-x', `${Math.round(originX)}px`);
    dialog.style.setProperty('--snake-origin-y', `${Math.round(originY)}px`);
    void dialog.offsetWidth;
    dialog.classList.add('is-entering');
  }

  void loadGame();
}

function closeModal(): void {
  const { dialog } = elements();
  if (dialog && dialog.open) dialog.close();
}

function cleanup(): void {
  const { dialog } = elements();
  document.documentElement.classList.remove('snake-tv-open');
  if (dialog) dialog.classList.remove('is-entering');
  game?.suspend();
  if (lastTrigger && lastTrigger.isConnected) {
    lastTrigger.focus({ preventScroll: true });
  }
  lastTrigger = null;
}

function init(): void {
  const { dialog, closeBtn } = elements();
  if (!dialog) return;

  // Enable the launcher buttons only after JS is running; without JS they stay hidden.
  const launches = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-snake-launch]'));
  for (const btn of launches) {
    btn.hidden = false;
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      openModal(btn);
    });
  }

  closeBtn?.addEventListener('click', closeModal);
  dialog.addEventListener('close', cleanup);
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (outside) closeModal();
  });

  // Second entry point for the future hidden terminal (`snake` command).
  document.addEventListener('snake-tv:open', () => {
    openModal(null);
  });
}

try {
  init();
} catch {
  // Never expose broken controls; page content stays fully usable.
}
