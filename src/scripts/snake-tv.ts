/*
 * Homepage retro CRT snake TV (v1.6).
 * Native TypeScript + Canvas 2D + WebAudio, zero dependencies, zero external assets.
 */

const GRID_COLS = 30;
const GRID_ROWS = 24;
const START_LENGTH = 3;
const TICK_MS = 100;
const SCORE_PER_FOOD = 10;
const INPUT_QUEUE_MAX = 3;
const HIGH_SCORE_KEY = 'snakeTv.highScore';
const SWIPE_MIN = 24;

type Dir = 'up' | 'down' | 'left' | 'right';
type State = 'standby' | 'ready' | 'playing' | 'paused' | 'gameover';
type OverlayName = 'fallback' | 'paused' | 'gameover';
type SoundKind = 'eat' | 'over';

interface Cell {
  x: number;
  y: number;
}

const VECTORS: Record<Dir, Cell> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const OPPOSITE: Record<Dir, Dir> = {
  up: 'down',
  down: 'up',
  left: 'right',
  right: 'left',
};

const KEY_DIR: Record<string, Dir> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right',
  W: 'up',
  S: 'down',
  A: 'left',
  D: 'right',
};

interface Palette {
  bg: string;
  grid: string;
  border: string;
  snake: string;
  head: string;
  text: string;
  primary: string;
  primaryStrong: string;
}

function parseColor(color: string): [number, number, number] {
  const value = color.trim();
  if (value.startsWith('#')) {
    const hex = value.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length >= 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
    return [0, 0, 0];
  }
  const match = value.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (match) return [parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3])];
  return [0, 0, 0];
}

function mix(a: string, b: string, t: number): string {
  const ca = parseColor(a);
  const cb = parseColor(b);
  const r = Math.round(ca[0] + (cb[0] - ca[0]) * t);
  const g = Math.round(ca[1] + (cb[1] - ca[1]) * t);
  const bl = Math.round(ca[2] + (cb[2] - ca[2]) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function rgba(color: string, alpha: number): string {
  const [r, g, b] = parseColor(color);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function formatScore(value: number): string {
  return String(Math.max(0, Math.trunc(value))).padStart(4, '0');
}

export interface SnakeTvController {
  /** Stop timers/audio immediately (e.g. when CRT power-off starts) without changing the picture. */
  halt(): void;
  /** Called when the hosting dialog closes: stops everything and resets to standby. */
  suspend(): void;
}

export function initSnakeTv(root: HTMLElement): SnakeTvController {
  const inactive: SnakeTvController = { halt() {}, suspend() {} };
  const q = <T extends Element>(selector: string): T | null => root.querySelector<T>(selector);
  const stage = q<HTMLElement>('#snake-tv-stage');
  const canvas = q<HTMLCanvasElement>('#snake-tv-canvas');
  const screenView = q<HTMLElement>('.screen-view');
  const controls = q<HTMLElement>('[data-controls]');
  const powerBtn = q<HTMLButtonElement>('[data-power]');
  const pauseBtn = q<HTMLButtonElement>('[data-pause]');
  const restartBtn = q<HTMLButtonElement>('[data-restart]');
  const soundBtn = q<HTMLButtonElement>('[data-sound]');
  const scoreEl = q<HTMLElement>('[data-score]');
  const hiEl = q<HTMLElement>('[data-hiscore]');
  const finalScore = q<HTMLElement>('[data-final-score]');
  const finalHi = q<HTMLElement>('[data-final-hi]');
  const newRecordEl = q<HTMLElement>('[data-new-record]');
  const foodEl = q<HTMLElement>('[data-food]');
  const statusEl = q<HTMLElement>('#snake-tv-status');
  const fallbackTitle = q<HTMLElement>('[data-fallback-title]');
  const dpadButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dir]'));

  const overlays: Record<OverlayName, HTMLElement | null> = {
    fallback: q<HTMLElement>('[data-overlay="fallback"]'),
    paused: q<HTMLElement>('[data-overlay="paused"]'),
    gameover: q<HTMLElement>('[data-overlay="gameover"]'),
  };

  if (
    !stage ||
    !canvas ||
    !screenView ||
    !controls ||
    !powerBtn ||
    !pauseBtn ||
    !restartBtn ||
    !scoreEl ||
    !hiEl ||
    !finalScore ||
    !finalHi ||
    !newRecordEl ||
    !foodEl ||
    !statusEl
  ) {
    return inactive;
  }

  let ctx: CanvasRenderingContext2D | null = null;
  try {
    ctx = canvas.getContext('2d');
  } catch {
    ctx = null;
  }
  if (!ctx) {
    if (fallbackTitle) fallbackTitle.textContent = '当前浏览器无法运行贪吃蛇（需要 Canvas）';
    return inactive;
  }
  const context = ctx;

  function readToken(name: string): string {
    return getComputedStyle(root as HTMLElement).getPropertyValue(name).trim();
  }

  function readPalette(): Palette {
    return {
      bg: readToken('--arcade-bg'),
      grid: readToken('--arcade-grid'),
      border: readToken('--arcade-border'),
      snake: readToken('--arcade-snake'),
      head: readToken('--arcade-snake-head'),
      text: readToken('--arcade-text'),
      primary: readToken('--arcade-primary'),
      primaryStrong: readToken('--arcade-primary-strong'),
    };
  }

  let palette: Palette = readPalette();

  // ---------- State ----------
  let state: State = 'standby';
  let snake: Cell[] = [];
  let lastMovedDir: Dir = 'right';
  let pendingDirs: Dir[] = [];
  let food: Cell | null = null;
  let score = 0;
  let best = readHighScore();
  let recordBroken = false;
  let timer: number | null = null;
  let soundEnabled = false;
  let audioCtx: AudioContext | null = null;
  let swipeStart: { id: number; x: number; y: number } | null = null;
  let intersectionObserver: IntersectionObserver | null = null;

  function readHighScore(): number {
    try {
      const raw = localStorage.getItem(HIGH_SCORE_KEY);
      if (raw === null) return 0;
      const value = Number.parseInt(raw, 10);
      return Number.isFinite(value) && value >= 0 ? value : 0;
    } catch {
      return 0;
    }
  }

  function writeHighScore(value: number): void {
    try {
      localStorage.setItem(HIGH_SCORE_KEY, String(value));
    } catch {
      // Storage unavailable (private mode / blocked): keep the in-memory best score.
    }
  }

  function setScoreDisplay(): void {
    scoreEl!.textContent = formatScore(score);
    hiEl!.textContent = formatScore(best);
  }

  function pulse(el: HTMLElement): void {
    el.classList.remove('is-bumped');
    void el.offsetWidth;
    el.classList.add('is-bumped');
  }

  function announce(message: string): void {
    if (statusEl!.textContent === message) {
      statusEl!.textContent = '';
      window.setTimeout(() => {
        if (statusEl) statusEl.textContent = message;
      }, 20);
    } else {
      statusEl!.textContent = message;
    }
  }

  // ---------- Timers ----------
  function stopTimer(): void {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function startTimer(): void {
    stopTimer();
    timer = window.setInterval(tick, TICK_MS);
  }

  // ---------- Overlays & state ----------
  function showOverlay(name: OverlayName, visible: boolean): void {
    const el = overlays[name];
    if (el) el.hidden = !visible;
  }

  function setState(next: State): void {
    state = next;
    root!.dataset.snakeState = next;
    showOverlay('paused', next === 'paused');
    showOverlay('gameover', next === 'gameover');
    const powered = next !== 'standby';
    controls!.hidden = !powered;
    stage!.tabIndex = powered ? 0 : -1;
    const pauseable = next === 'playing' || next === 'paused';
    pauseBtn!.disabled = !pauseable;
    pauseBtn!.textContent = next === 'paused' ? '继续' : '暂停';
    pauseBtn!.setAttribute('aria-label', next === 'paused' ? '继续游戏' : '暂停游戏');
    if (next !== 'ready' && next !== 'playing') swipeStart = null;
  }

  // ---------- Rendering ----------
  function ensureCanvasSize(): number {
    const cssWidth = stage!.clientWidth;
    if (!cssWidth) return 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // Restrict the backing store to 2x DPR and keep whole-pixel cells (5:4 stays exact).
    const unit = Math.max(6, Math.round((cssWidth * dpr) / GRID_COLS));
    const bw = unit * GRID_COLS;
    const bh = unit * GRID_ROWS;
    if (canvas!.width !== bw || canvas!.height !== bh) {
      canvas!.width = bw;
      canvas!.height = bh;
      palette = readPalette();
    }
    return unit;
  }

  function drawBody(x: number, y: number, index: number, length: number): void {
    const tailT = length > 1 ? index / (length - 1) : 0;
    const isTail = index === length - 1;
    const isNearTail = index >= length - 2;
    const inset = isTail ? 0.16 : isNearTail ? 0.13 : index % 2 === 0 ? 0.11 : 0.125;
    const size = 1 - inset * 2;
    const base = mix(palette.snake, palette.bg, 0.42 * tailT);
    const light = mix(base, palette.primaryStrong, 0.25);
    const gradient = context.createLinearGradient(x + 0.15, y + 0.15, x + 0.85, y + 0.85);
    gradient.addColorStop(0, light);
    gradient.addColorStop(1, base);
    context.fillStyle = gradient;
    roundRectPath(context, x + inset, y + inset, size, size, 0.24);
    context.fill();
    context.fillStyle = rgba(palette.primaryStrong, 0.5 - 0.3 * tailT);
    roundRectPath(context, x + inset + 0.14, y + inset + 0.12, size - 0.42, 0.09, 0.045);
    context.fill();
  }

  function drawHead(x: number, y: number, dir: Dir): void {
    context.fillStyle = rgba(palette.primary, 0.22);
    roundRectPath(context, x + 0.02, y + 0.02, 0.96, 0.96, 0.3);
    context.fill();

    const inset = 0.07;
    const size = 1 - inset * 2;
    const gradient = context.createLinearGradient(x + 0.1, y + 0.1, x + 0.9, y + 0.9);
    gradient.addColorStop(0, palette.head);
    gradient.addColorStop(1, mix(palette.head, palette.snake, 0.35));
    context.fillStyle = gradient;
    roundRectPath(context, x + inset, y + inset, size, size, 0.28);
    context.fill();

    context.fillStyle = rgba(palette.primary, 0.35);
    roundRectPath(context, x + inset + 0.14, y + inset + 0.12, size - 0.42, 0.09, 0.045);
    context.fill();

    const v = VECTORS[dir];
    const perp = { x: -v.y, y: v.x };
    const cx = x + 0.5;
    const cy = y + 0.5;
    const forward = 0.19;
    const side = 0.19;
    for (const sign of [-1, 1]) {
      const ex = cx + v.x * forward + perp.x * side * sign;
      const ey = cy + v.y * forward + perp.y * side * sign;
      context.fillStyle = palette.text;
      context.beginPath();
      context.arc(ex, ey, 0.13, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = palette.bg;
      context.beginPath();
      context.arc(ex + v.x * 0.035, ey + v.y * 0.035, 0.07, 0, Math.PI * 2);
      context.fill();
    }
  }

  function render(): void {
    const unit = ensureCanvasSize();
    if (!unit) return;
    const width = GRID_COLS * unit;
    const height = GRID_ROWS * unit;

    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, width, height);
    context.fillStyle = palette.bg;
    context.fillRect(0, 0, width, height);

    // Faint grid: 1 device pixel lines, drawn under the snake.
    context.fillStyle = palette.grid;
    for (let i = 1; i < GRID_COLS; i++) context.fillRect(i * unit, 0, 1, height);
    for (let j = 1; j < GRID_ROWS; j++) context.fillRect(0, j * unit, width, 1);
    // v1.12: soft board edge — a thin mint/white gradient fading to transparent instead of a solid outline.
    const edge = Math.max(1, Math.round((1.5 * width) / Math.max(1, stage!.clientWidth)));
    const edgeFill = context.createLinearGradient(0, 0, width, height);
    edgeFill.addColorStop(0, rgba(palette.primaryStrong, 0.4));
    edgeFill.addColorStop(0.38, rgba(palette.primary, 0.14));
    edgeFill.addColorStop(1, rgba(palette.primary, 0));
    context.strokeStyle = edgeFill;
    context.lineWidth = edge;
    context.strokeRect(edge / 2, edge / 2, width - edge, height - edge);

    context.setTransform(unit, 0, 0, unit, 0, 0);
    for (let i = snake.length - 1; i >= 0; i--) {
      const cell = snake[i];
      if (i === 0) drawHead(cell.x, cell.y, lastMovedDir);
      else drawBody(cell.x, cell.y, i, snake.length);
    }
    context.setTransform(1, 0, 0, 1, 0, 0);
  }

  function updateFoodSprite(): void {
    if (!food) {
      foodEl!.style.visibility = 'hidden';
      return;
    }
    foodEl!.style.visibility = '';
    foodEl!.style.left = `${((food.x + 0.5) / GRID_COLS) * 100}%`;
    foodEl!.style.top = `${((food.y + 0.5) / GRID_ROWS) * 100}%`;
  }

  // ---------- Game rules ----------
  function spawnFood(): boolean {
    const occupied = new Set<number>();
    for (const cell of snake) occupied.add(cell.y * GRID_COLS + cell.x);
    const free: number[] = [];
    for (let i = 0; i < GRID_COLS * GRID_ROWS; i++) {
      if (!occupied.has(i)) free.push(i);
    }
    if (free.length === 0) {
      food = null;
      return false;
    }
    const pick = free[Math.floor(Math.random() * free.length)];
    food = { x: pick % GRID_COLS, y: Math.floor(pick / GRID_COLS) };
    return true;
  }

  function resetRound(): void {
    const cx = Math.floor(GRID_COLS / 2);
    const cy = Math.floor(GRID_ROWS / 2);
    snake = [];
    for (let i = 0; i < START_LENGTH; i++) snake.push({ x: cx - i, y: cy });
    lastMovedDir = 'right';
    pendingDirs = [];
    score = 0;
    recordBroken = false;
    spawnFood();
    setScoreDisplay();
    updateFoodSprite();
    render();
  }

  function tryTurn(dir: Dir): boolean {
    const reference = pendingDirs.length > 0 ? pendingDirs[pendingDirs.length - 1] : lastMovedDir;
    if (dir === reference || dir === OPPOSITE[reference]) return false;
    if (pendingDirs.length >= INPUT_QUEUE_MAX) return false;
    pendingDirs.push(dir);
    return true;
  }

  function beginPlay(): void {
    if (state !== 'ready') return;
    setState('playing');
    startTimer();
    announce('进行中');
  }

  function handleDirection(dir: Dir): void {
    if (state === 'ready') {
      // First direction key starts the game; pressing the current heading (right) also starts.
      if (dir === lastMovedDir || tryTurn(dir)) beginPlay();
    } else if (state === 'playing') {
      tryTurn(dir);
    }
  }

  function pause(): void {
    if (state !== 'playing') return;
    stopTimer();
    setState('paused');
    announce('已暂停');
  }

  function resume(): void {
    if (state !== 'paused') return;
    setState('playing');
    startTimer();
    announce('继续');
  }

  function togglePause(): void {
    if (state === 'playing') pause();
    else if (state === 'paused') resume();
  }

  function restartGame(): void {
    if (state === 'standby') return;
    stopTimer();
    setState('playing');
    resetRound();
    startTimer();
    announce('重新开始，按方向键或 WASD 开始');
  }

  function endGame(): void {
    stopTimer();
    if (score > best) {
      best = score;
      writeHighScore(best);
    }
    setState('gameover');
    setScoreDisplay();
    finalScore!.textContent = formatScore(score);
    finalHi!.textContent = formatScore(best);
    newRecordEl!.hidden = !(recordBroken && score > 0);
    announce(`游戏结束，得分 ${score}，最高分 ${best}，按 R 重新开始`);
    playSound('over');
  }

  function tick(): void {
    if (state !== 'playing') return;
    const requested = pendingDirs.length > 0 ? pendingDirs.shift()! : null;
    if (requested && requested !== lastMovedDir && requested !== OPPOSITE[lastMovedDir]) {
      lastMovedDir = requested;
    }
    const v = VECTORS[lastMovedDir];
    const head = snake[0];
    const nx = head.x + v.x;
    const ny = head.y + v.y;
    if (nx < 0 || nx >= GRID_COLS || ny < 0 || ny >= GRID_ROWS) {
      endGame();
      return;
    }
    const eating = food !== null && nx === food.x && ny === food.y;
    const body = eating ? snake : snake.slice(0, -1);
    if (body.some((cell) => cell.x === nx && cell.y === ny)) {
      endGame();
      return;
    }
    snake.unshift({ x: nx, y: ny });
    if (eating) {
      score += SCORE_PER_FOOD;
      if (score > best) {
        best = score;
        recordBroken = true;
        writeHighScore(best);
        pulse(hiEl!);
      }
      setScoreDisplay();
      pulse(scoreEl!);
      playSound('eat');
      if (!spawnFood()) {
        updateFoodSprite();
        render();
        endGame();
        return;
      }
      updateFoodSprite();
    } else {
      snake.pop();
    }
    render();
  }

  // ---------- Direct start from standby ----------
  function startPlay(): void {
    if (state !== 'standby') return;
    setState('playing');
    resetRound();
    focusStage();
    startTimer();
    announce('进行中');
  }

  // ---------- Audio (optional, muted by default) ----------
  function ensureAudio(): AudioContext | null {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      if (!audioCtx) audioCtx = new Ctor();
      if (audioCtx.state === 'suspended') void audioCtx.resume();
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playSound(kind: SoundKind): void {
    if (!soundEnabled) return;
    const ac = ensureAudio();
    if (!ac) return;
    try {
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = kind === 'eat' ? 'square' : 'triangle';
      const from = kind === 'eat' ? 660 : 260;
      const to = kind === 'eat' ? 880 : 130;
      const length = kind === 'eat' ? 0.1 : 0.26;
      osc.frequency.setValueAtTime(from, now);
      osc.frequency.exponentialRampToValueAtTime(to, now + length * 0.8);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(kind === 'eat' ? 0.035 : 0.05, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + length + 0.02);
    } catch {
      // Audio is an optional enhancement; ignore synthesis failures.
    }
  }

  // ---------- Input ----------
  function focusStage(): void {
    stage!.focus({ preventScroll: true });
  }

  function onKeyDown(event: KeyboardEvent): void {
    const key = event.key;
    if (key === 'Tab') return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target instanceof Element ? event.target : null;
    const onButton = target !== null && target.closest('button') !== null;

    if (state === 'standby') {
      if (key === ' ' || key === 'Spacebar' || key === 'Enter') {
        if (target !== null && target.closest('[data-snake-close]')) return;
        event.preventDefault();
        startPlay();
      }
      return;
    }

    const dir = KEY_DIR[key];
    if (dir) {
      if (state === 'ready' || state === 'playing') {
        event.preventDefault();
        handleDirection(dir);
      }
      return;
    }

    if (key === 'r' || key === 'R') {
      event.preventDefault();
      restartGame();
      return;
    }

    if (key === 'p' || key === 'P') {
      if (state === 'playing' || state === 'paused') {
        event.preventDefault();
        togglePause();
      }
      return;
    }

    if (key === ' ' || key === 'Spacebar') {
      if (onButton) return;
      if (state === 'ready') {
        event.preventDefault();
        beginPlay();
      } else if (state === 'playing' || state === 'paused') {
        event.preventDefault();
        togglePause();
      }
      return;
    }

    if (key === 'Enter') {
      if (onButton) return;
      const onStage = target === stage || (target !== null && stage!.contains(target));
      if (!onStage) return;
      if (state === 'ready') {
        event.preventDefault();
        beginPlay();
      } else if (state === 'gameover') {
        event.preventDefault();
        restartGame();
      }
    }
  }

  function onScreenClick(event: MouseEvent): void {
    const target = event.target instanceof Element ? event.target : null;
    if (target !== null && target.closest('button') !== null) return;
    if (state === 'standby') startPlay();
    else if (state === 'ready' || state === 'playing' || state === 'paused') focusStage();
  }

  root.addEventListener('keydown', onKeyDown);
  screenView.addEventListener('click', onScreenClick);

  powerBtn.addEventListener('click', startPlay);

  pauseBtn.addEventListener('click', () => {
    if (state === 'playing') pause();
    else if (state === 'paused') resume();
  });

  restartBtn.addEventListener('click', () => {
    if (state !== 'standby') restartGame();
  });

  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (AudioCtor && soundBtn) {
    soundBtn.hidden = false;
    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      if (soundEnabled) ensureAudio();
      soundBtn.textContent = soundEnabled ? '声音：开' : '声音：关';
      soundBtn.setAttribute('aria-pressed', String(soundEnabled));
      soundBtn.setAttribute('aria-label', soundEnabled ? '静音' : '开启声音');
    });
  }

  for (const btn of dpadButtons) {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.dir as Dir | undefined;
      if (!dir) return;
      handleDirection(dir);
    });
  }

  stage.addEventListener('pointerdown', (event) => {
    if (state === 'ready' || state === 'playing' || state === 'paused') focusStage();
    if (event.pointerType === 'mouse') return;
    if (state !== 'ready' && state !== 'playing') return;
    swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    try {
      stage.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is best-effort.
    }
  });

  stage.addEventListener('pointerup', (event) => {
    if (!swipeStart || swipeStart.id !== event.pointerId) return;
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = null;
    if (state !== 'ready' && state !== 'playing') return;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_MIN) return;
    const dir: Dir = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
    handleDirection(dir);
  });

  stage.addEventListener('pointercancel', () => {
    swipeStart = null;
  });

  // Auto-pause: focus leaves the TV, page hidden, or TV scrolls out of view. Never auto-resumes.
  root.addEventListener('focusout', (event) => {
    const next = event.relatedTarget;
    const staysInside = next instanceof Node && root.contains(next);
    if (state === 'playing' && !staysInside) pause();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'playing') pause();
  });

  if ('IntersectionObserver' in window) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && state === 'playing') pause();
        }
      },
      { threshold: 0.2 },
    );
    intersectionObserver.observe(root);
  }

  window.addEventListener('resize', () => {
    if (state !== 'standby') render();
  });

  window.addEventListener(
    'pagehide',
    () => {
      stopTimer();
      intersectionObserver?.disconnect();
      stopCrtNodes();
      if (crtCtx) {
        try {
          void crtCtx.close();
        } catch {
          // best-effort teardown
        }
        crtCtx = null;
      }
    },
    { once: true },
  );

  // ---------- CRT power-on / power-off sounds (synthesized with WebAudio, no audio files) ----------
  // The eager launcher only toggles the dialog (.is-powering-on / .is-powering-off / open); this lazy
  // module watches those and plays the matching sound, so the homepage script stays untouched and no
  // AudioContext exists before the first open.
  const dialog = root.closest('dialog');
  let crtCtx: AudioContext | null = null;
  let crtNodes: AudioNode[] = [];
  const powerState = { open: false, on: false, off: false };

  function crtAudioContext(): AudioContext | null {
    if (crtCtx && crtCtx.state !== 'closed') {
      if (crtCtx.state === 'suspended') void crtCtx.resume().catch(() => {});
      return crtCtx;
    }
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      crtCtx = new Ctor();
      if (crtCtx.state === 'suspended') void crtCtx.resume().catch(() => {});
      return crtCtx;
    } catch {
      crtCtx = null;
      return null;
    }
  }

  function stopCrtNodes(): void {
    for (const node of crtNodes) {
      const source = node as AudioScheduledSourceNode;
      if (typeof source.stop === 'function') {
        try {
          source.stop();
        } catch {
          // already stopped
        }
      }
      try {
        node.disconnect();
      } catch {
        // already disconnected
      }
    }
    crtNodes = [];
  }

  function keepNode<T extends AudioNode>(node: T): T {
    crtNodes.push(node);
    return node;
  }

  function noiseBuffer(ac: AudioContext, seconds: number): AudioBuffer {
    const length = Math.max(1, Math.floor(ac.sampleRate * seconds));
    const buffer = ac.createBuffer(1, length, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  // ~0.63 s, follows crt-power-on (650 ms): relay click -> degauss thump -> raster bloom -> rising whine.
  function playPowerOn(): void {
    const ac = crtAudioContext();
    if (!ac) return;
    stopCrtNodes();
    const t = ac.currentTime + 0.01;

    const click = keepNode(ac.createBufferSource());
    click.buffer = noiseBuffer(ac, 0.03);
    const clickBp = keepNode(ac.createBiquadFilter());
    clickBp.type = 'bandpass';
    clickBp.frequency.value = 2600;
    clickBp.Q.value = 1.3;
    const clickGain = keepNode(ac.createGain());
    clickGain.gain.setValueAtTime(0.0001, t);
    clickGain.gain.exponentialRampToValueAtTime(0.08, t + 0.004);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    click.connect(clickBp).connect(clickGain).connect(ac.destination);
    click.start(t);
    click.stop(t + 0.035);

    const thump = keepNode(ac.createOscillator());
    thump.type = 'sine';
    thump.frequency.setValueAtTime(120, t);
    thump.frequency.exponentialRampToValueAtTime(52, t + 0.2);
    const thumpGain = keepNode(ac.createGain());
    thumpGain.gain.setValueAtTime(0.0001, t);
    thumpGain.gain.exponentialRampToValueAtTime(0.1, t + 0.02);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    thump.connect(thumpGain).connect(ac.destination);
    thump.start(t);
    thump.stop(t + 0.42);

    const bloom = keepNode(ac.createBufferSource());
    bloom.buffer = noiseBuffer(ac, 0.36);
    const bloomBp = keepNode(ac.createBiquadFilter());
    bloomBp.type = 'bandpass';
    bloomBp.Q.value = 0.7;
    bloomBp.frequency.setValueAtTime(900, t + 0.16);
    bloomBp.frequency.exponentialRampToValueAtTime(3200, t + 0.46);
    const bloomGain = keepNode(ac.createGain());
    bloomGain.gain.setValueAtTime(0.0001, t + 0.14);
    bloomGain.gain.exponentialRampToValueAtTime(0.03, t + 0.23);
    bloomGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    bloom.connect(bloomBp).connect(bloomGain).connect(ac.destination);
    bloom.start(t + 0.14);
    bloom.stop(t + 0.52);

    const whine = keepNode(ac.createOscillator());
    whine.type = 'triangle';
    whine.frequency.setValueAtTime(1700, t + 0.12);
    whine.frequency.exponentialRampToValueAtTime(7400, t + 0.55);
    const whineGain = keepNode(ac.createGain());
    whineGain.gain.setValueAtTime(0.0001, t + 0.12);
    whineGain.gain.exponentialRampToValueAtTime(0.042, t + 0.3);
    whineGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.62);
    whine.connect(whineGain).connect(ac.destination);
    whine.start(t + 0.12);
    whine.stop(t + 0.64);
  }

  // ~0.45 s, follows crt-power-off (450 ms): relay click -> descending whine + body -> closing pop.
  function playPowerOff(): void {
    const ac = crtAudioContext();
    if (!ac) return;
    stopCrtNodes();
    const t = ac.currentTime + 0.005;

    const click = keepNode(ac.createBufferSource());
    click.buffer = noiseBuffer(ac, 0.025);
    const clickBp = keepNode(ac.createBiquadFilter());
    clickBp.type = 'bandpass';
    clickBp.frequency.value = 2200;
    clickBp.Q.value = 1.2;
    const clickGain = keepNode(ac.createGain());
    clickGain.gain.setValueAtTime(0.0001, t);
    clickGain.gain.exponentialRampToValueAtTime(0.07, t + 0.004);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
    click.connect(clickBp).connect(clickGain).connect(ac.destination);
    click.start(t);
    click.stop(t + 0.03);

    const whine = keepNode(ac.createOscillator());
    whine.type = 'triangle';
    whine.frequency.setValueAtTime(6600, t + 0.02);
    whine.frequency.exponentialRampToValueAtTime(150, t + 0.34);
    const whineGain = keepNode(ac.createGain());
    whineGain.gain.setValueAtTime(0.0001, t + 0.01);
    whineGain.gain.exponentialRampToValueAtTime(0.048, t + 0.03);
    whineGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
    whine.connect(whineGain).connect(ac.destination);
    whine.start(t + 0.01);
    whine.stop(t + 0.37);

    const body = keepNode(ac.createOscillator());
    body.type = 'sine';
    body.frequency.setValueAtTime(130, t);
    body.frequency.exponentialRampToValueAtTime(48, t + 0.18);
    const bodyGain = keepNode(ac.createGain());
    bodyGain.gain.setValueAtTime(0.0001, t);
    bodyGain.gain.exponentialRampToValueAtTime(0.075, t + 0.02);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    body.connect(bodyGain).connect(ac.destination);
    body.start(t);
    body.stop(t + 0.28);

    const pop = keepNode(ac.createOscillator());
    pop.type = 'sine';
    pop.frequency.setValueAtTime(210, t + 0.37);
    pop.frequency.exponentialRampToValueAtTime(60, t + 0.43);
    const popGain = keepNode(ac.createGain());
    popGain.gain.setValueAtTime(0.0001, t + 0.365);
    popGain.gain.exponentialRampToValueAtTime(0.09, t + 0.375);
    popGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.445);
    pop.connect(popGain).connect(ac.destination);
    pop.start(t + 0.365);
    pop.stop(t + 0.45);
  }

  // Mirrors the dialog's power state (open / .is-powering-on / .is-powering-off) to the sounds.
  function syncPowerSound(): void {
    if (!dialog) return;
    const isOpen = dialog.hasAttribute('open');
    if (isOpen && !powerState.open) {
      powerState.open = true;
      powerState.on = false;
      powerState.off = false;
    }
    if (isOpen && !powerState.on) {
      let missed = false;
      if (dialog.classList.contains('is-powering-on')) {
        // Non-reduced-motion open: only play while crt-power-on is still running (slow chunk load -> skip).
        missed = !dialog.getAnimations().some((anim) => (anim as CSSAnimation).animationName === 'crt-power-on');
      }
      if (!missed) {
        powerState.on = true;
        playPowerOn();
      }
    }
    if (isOpen && !powerState.off && dialog.classList.contains('is-powering-off')) {
      powerState.off = true;
      playPowerOff();
    }
    if (!isOpen && powerState.open) {
      powerState.open = false;
      if (!powerState.off) {
        // Reduced-motion close (no power-off animation) still gets the click-off sound.
        powerState.off = true;
        playPowerOff();
      } else {
        // Animated close finished: whatever is left of the sound must not outlive the dialog.
        stopCrtNodes();
      }
    }
  }

  // ---------- Dialog close / suspend ----------
  function halt(): void {
    stopTimer();
    pendingDirs = [];
    swipeStart = null;
    if (audioCtx) {
      try {
        void audioCtx.suspend();
      } catch {
        // Audio teardown is best-effort.
      }
    }
  }

  function suspend(): void {
    halt();
    soundEnabled = false;
    if (soundBtn) {
      soundBtn.textContent = '声音：关';
      soundBtn.setAttribute('aria-pressed', 'false');
      soundBtn.setAttribute('aria-label', '开启声音');
    }
    resetRound();
    setState('standby');
    statusEl!.textContent = '待机';
  }

  // ---------- Init ----------
  setScoreDisplay();
  resetRound();
  setState('standby');
  showOverlay('fallback', false);
  root.dataset.snakeReady = 'true';

  if (dialog) {
    const powerObserver = new MutationObserver(syncPowerSound);
    powerObserver.observe(dialog, { attributes: true, attributeFilter: ['open', 'class'] });
    dialog.addEventListener('close', syncPowerSound);
    // First open: the dialog was already switched on while this chunk was loading.
    syncPowerSound();
  }

  return { halt, suspend };
}
