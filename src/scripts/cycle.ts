const bar = document.querySelector<HTMLElement>('#cycle-bar');
const inEl = document.querySelector<HTMLElement>('#cycle-in');
const outEl = document.querySelector<HTMLElement>('#cycle-out');
const nodes = Array.from(document.querySelectorAll<HTMLButtonElement>('.step'));

const PHASE_SECONDS = 4.5;
const JUMP_MS = 900;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

let t = 0;
let hold = false;
let current = -1;
let last = 0;
let prevTarget = 0;
let width = 0;
let from = 0;
let jumpStart: number | null = null;

const ease = (p: number): number => -(Math.cos(Math.PI * p) - 1) / 2;

function render(now: number): void {
  if (!bar || !inEl || !outEl) return;
  const k = Math.floor(t) % 4;
  const target = (hold || still ? k + 1 : t) * 25;

  if (Math.abs(target - prevTarget) > 2 && !still) {
    from = width;
    jumpStart = now;
  }
  prevTarget = target;

  if (jumpStart === null) {
    width = target;
  } else {
    const p = Math.min(1, Math.max(0, (now - jumpStart) / JUMP_MS));
    width = from + (target - from) * ease(p);
    if (p === 1) jumpStart = null;
  }
  bar.style.width = `${width}%`;

  if (k !== current) {
    current = k;
    const node = nodes[k];
    inEl.textContent = node?.dataset.in ?? '';
    outEl.textContent = node?.dataset.out ?? '';
    nodes.forEach((n, i) => {
      n.classList.toggle('on', i === k);
      n.setAttribute('aria-pressed', String(i === k));
    });
  }
}

nodes.forEach((node, i) => {
  const pause = (): void => {
    t = i;
    hold = true;
    render(performance.now());
  };
  const resume = (): void => {
    hold = false;
  };
  node.addEventListener('pointerenter', pause);
  node.addEventListener('focus', pause);
  node.addEventListener('click', pause);
  node.addEventListener('pointerleave', resume);
  node.addEventListener('blur', resume);
});

function tick(now: number): void {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!still && !hold) t = (t + dt / PHASE_SECONDS) % 4;
  render(now);
  requestAnimationFrame(tick);
}

if (bar) requestAnimationFrame(tick);
export {};
