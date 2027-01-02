/*
 * v1.24 hidden terminal command core (lazy: imported on first open).
 * Every dynamic string goes through textContent — never innerHTML / eval.
 */

type Tone = 'default' | 'ok' | 'dim' | 'err' | 'echo';

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const GITHUB = 'https://github.com/hjh20260630';
const MAX_LINES = 60;
const HISTORY_MAX = 50;

const PROJECT_LINES = [
  '01  cpp-snake-game   C++ 贪吃蛇',
  '02  my-blog          Astro 个人作品集',
];

const HELP_LINES = [
  '可用命令：',
  '  基础',
  '    help · whoami · date · echo <文本> · clear · exit | quit',
  '  作品 / 导航',
  '    ls | projects — 看看作品',
  '    open <目标> — 打开链接或页面',
  '      1 · 2 · cpp-snake-game · my-blog',
  '      github · home · projects · about',
  '  外观',
  '    theme [light|dark] — 切换或指定主题',
  '  彩蛋',
  '    snake — 复古电视贪吃蛇（仅首页）',
  '    curtain — 重播开场幕布（仅首页）',
  '    sudo ... — 试试看',
];

const EXTERNAL: Record<string, string> = {
  '1': `${GITHUB}/cpp-snake-game`,
  'cpp-snake-game': `${GITHUB}/cpp-snake-game`,
  '2': `${GITHUB}/my-blog`,
  'my-blog': `${GITHUB}/my-blog`,
  github: GITHUB,
};

const INTERNAL: Record<string, string> = {
  home: '/',
  projects: '/projects/',
  about: '/about/',
};

let wired = false;
let dialog: HTMLDialogElement | null = null;
let output: HTMLElement | null = null;
let input: HTMLInputElement | null = null;
let closing = false;
let closeTimer = 0;
let restoreOnClose = false;
let lastFocus: HTMLElement | null = null;

const cmdHistory: string[] = [];
let historyIndex = 0;

function appendLine(text: string, tone: Tone = 'default'): void {
  if (!output) return;
  const line = document.createElement('div');
  line.className = `terminal-line terminal-line--${tone}`;
  line.textContent = text;
  output.appendChild(line);
  while (output.childElementCount > MAX_LINES && output.firstElementChild) {
    output.removeChild(output.firstElementChild);
  }
  output.scrollTop = output.scrollHeight;
}

function boot(): void {
  appendLine('LIUHUANG://TERMINAL v1.0');
  appendLine('别找了，这里没有彩蛋 —— 输入 help 看看。', 'dim');
}

function moveCaretEnd(el: HTMLInputElement): void {
  try {
    el.setSelectionRange(el.value.length, el.value.length);
  } catch {}
}

function isHome(): boolean {
  return location.pathname.replace(/index\.html$/, '') === '/';
}

function effectiveTheme(): 'light' | 'dark' {
  const attr = root.dataset.theme;
  if (attr === 'light' || attr === 'dark') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: 'light' | 'dark'): void {
  root.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {}
  // Keep the header toggle's aria-label/data-effective in sync with ThemeToggle.astro.
  const btn = document.querySelector<HTMLButtonElement>('.theme-toggle');
  if (btn) {
    const label = `切换到${theme === 'dark' ? '浅色' : '深色'}模式`;
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.dataset.effective = theme;
  }
}

function setTriggersExpanded(expanded: boolean): void {
  for (const btn of document.querySelectorAll<HTMLElement>('[data-terminal-open]')) {
    btn.setAttribute('aria-expanded', String(expanded));
  }
}

function release(): void {
  if (dialog?.open) return;
  root.classList.remove('terminal-open');
  setTriggersExpanded(false);
  const target = lastFocus;
  lastFocus = null;
  if (restoreOnClose && target && target.isConnected) {
    target.focus({ preventScroll: true });
  }
  restoreOnClose = false;
}

function wire(): boolean {
  if (wired) return !!dialog;
  wired = true;
  const el = document.getElementById('secret-terminal');
  if (!(el instanceof HTMLDialogElement)) return false;
  const out = el.querySelector<HTMLElement>('[data-terminal-output]');
  const field = el.querySelector<HTMLInputElement>('[data-terminal-input]');
  const form = el.querySelector<HTMLFormElement>('[data-terminal-form]');
  if (!out || !field || !form) return false;
  dialog = el;
  output = out;
  input = field;

  boot();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const raw = field.value;
    field.value = '';
    if (raw.trim()) {
      cmdHistory.push(raw);
      if (cmdHistory.length > HISTORY_MAX) cmdHistory.shift();
    }
    historyIndex = cmdHistory.length;
    run(raw);
  });

  field.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
      if (!cmdHistory.length) return;
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      field.value = cmdHistory[historyIndex] ?? '';
      moveCaretEnd(field);
    } else if (event.key === 'ArrowDown') {
      if (!cmdHistory.length) return;
      event.preventDefault();
      historyIndex = Math.min(cmdHistory.length, historyIndex + 1);
      field.value = historyIndex >= cmdHistory.length ? '' : cmdHistory[historyIndex] ?? '';
      moveCaretEnd(field);
    }
  });

  el.querySelector('[data-terminal-close]')?.addEventListener('click', () => closeTerminal(true));

  el.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTerminal(true);
  });

  el.addEventListener('click', (event) => {
    if (event.target === el) {
      closeTerminal(true);
      return;
    }
    if (event.target instanceof Element && !event.target.closest('button, a, input')) {
      field.focus({ preventScroll: true });
    }
  });

  el.addEventListener('close', release);
  return true;
}

export function openTerminal(trigger: HTMLElement | null = null): void {
  if (!wire() || !dialog) return;
  if (dialog.open && !closing) return;
  if (root.classList.contains('curtain-armed') || document.querySelector('.curtain')) return;
  if (closeTimer) {
    window.clearTimeout(closeTimer);
    closeTimer = 0;
  }
  closing = false;
  restoreOnClose = false;
  lastFocus = trigger || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
  dialog.classList.remove('is-closing', 'is-opening');
  root.classList.add('terminal-open');
  setTriggersExpanded(true);
  if (!dialog.open) dialog.showModal();
  if (!reduced.matches) {
    void dialog.offsetWidth;
    dialog.classList.add('is-opening');
  }
  input?.focus({ preventScroll: true });
  if (output) output.scrollTop = output.scrollHeight;
}

export function closeTerminal(restoreFocus = true, instant = false): void {
  if (!dialog || !dialog.open || closing) return;
  restoreOnClose = restoreFocus;
  const finish = (): void => {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
    }
    closing = false;
    if (!dialog) return;
    dialog.classList.remove('is-closing', 'is-opening');
    if (dialog.open) dialog.close();
  };
  if (instant || reduced.matches) {
    finish();
    return;
  }
  closing = true;
  dialog.classList.remove('is-opening');
  dialog.classList.add('is-closing');
  closeTimer = window.setTimeout(finish, 130);
}

function normalDate(): string {
  const d = new Date();
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function run(raw: string): void {
  const line = raw.trim();
  if (!line) return;
  appendLine(`liu@huang:~$ ${line}`, 'echo');
  const match = line.match(/^(\S+)(?:\s+([\s\S]*))?$/);
  const cmd = (match?.[1] ?? '').toLowerCase();
  const rest = (match?.[2] ?? '').trim();

  switch (cmd) {
    case 'help':
      for (let i = 0; i < HELP_LINES.length; i++) {
        appendLine(HELP_LINES[i], i === 0 ? 'dim' : 'default');
      }
      break;

    case 'whoami':
      appendLine('刘黄');
      appendLine('汕头大学计算机科学与技术大一 · 往 AI 全栈走');
      appendLine('蓝桥杯 C/C++ 组备赛中；喜欢把学到的东西做成能跑的作品。');
      break;

    case 'ls':
    case 'projects':
      for (const row of PROJECT_LINES) appendLine(row);
      appendLine('提示：open 1 / open 2 直接打开仓库。', 'dim');
      break;

    case 'open': {
      const target = rest.toLowerCase();
      if (!target) {
        appendLine('用法：open <1|2|cpp-snake-game|my-blog|github|home|projects|about>', 'err');
        break;
      }
      if (EXTERNAL[target]) {
        window.open(EXTERNAL[target], '_blank', 'noopener,noreferrer');
        appendLine(`已在新标签页打开：${EXTERNAL[target]}`, 'ok');
      } else if (INTERNAL[target]) {
        const href = INTERNAL[target];
        appendLine(`正在前往 ${href} …`, 'ok');
        // Close the terminal at once (no closing animation, no focus restore), then hand the
        // navigation to the page transition; fall back to a normal jump when it cannot run.
        closeTerminal(false, true);
        release();
        let started = false;
        try {
          const go = (window as { __lhPageTransition?: (href: string) => boolean }).__lhPageTransition;
          if (typeof go === 'function') started = go(href);
        } catch {}
        if (!started) location.href = href;
      } else {
        appendLine(`未知目标：${target}`, 'err');
        appendLine('用法：open <1|2|cpp-snake-game|my-blog|github|home|projects|about>', 'dim');
      }
      break;
    }

    case 'theme': {
      const arg = rest.toLowerCase();
      if (!arg) {
        applyTheme(effectiveTheme() === 'dark' ? 'light' : 'dark');
      } else if (arg === 'light' || arg === 'dark') {
        applyTheme(arg);
      } else {
        appendLine('用法：theme [light|dark]', 'err');
        break;
      }
      const now = effectiveTheme();
      appendLine(`当前主题：${now === 'dark' ? '深色' : '浅色'}（${now}）`, 'ok');
      break;
    }

    case 'snake':
      if (document.getElementById('snake-tv-dialog') || document.querySelector('[data-snake-launch]')) {
        appendLine('正在打开复古电视…', 'dim');
        closeTerminal(false, true);
        document.dispatchEvent(new CustomEvent('snake-tv:open'));
      } else {
        appendLine('snake 只在首页可开机，输入 open home 回去。', 'err');
      }
      break;

    case 'curtain':
      if (!isHome()) {
        appendLine('curtain 只在首页可播放，输入 open home 回去。', 'err');
      } else if (reduced.matches) {
        appendLine('已开启减弱动态效果，幕布不会播放。', 'dim');
      } else {
        try {
          sessionStorage.removeItem('lh-curtain');
        } catch {}
        appendLine('正在重播开场幕布…', 'dim');
        location.reload();
      }
      break;

    case 'date':
      appendLine(normalDate());
      break;

    case 'echo':
      appendLine(rest);
      break;

    case 'clear':
      output?.replaceChildren();
      break;

    case 'exit':
    case 'quit':
      closeTerminal(true);
      break;

    case 'sudo': {
      const args = rest.replace(/\s+/g, ' ');
      if (/^rm\s+-rf\s+\/(\s|$)/.test(args)) appendLine('想得美。', 'err');
      else appendLine('你已经在站点的 root 下了。', 'ok');
      break;
    }

    default:
      appendLine(`command not found: ${cmd} — 输入 help 看看。`, 'err');
  }
}
