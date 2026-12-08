// Suwak przed i po: mysz, dotyk (pan-y zostaje dla scrolla), klawiatura. Podpowiedź ruchem raz.
import { REDUCED } from './motion.js';

const clamp = (v) => Math.min(100, Math.max(0, v));
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - ((-2 * p + 2) ** 3) / 2);

function setup(root) {
  const knob = root.querySelector('[data-ba-knob]');
  const before = knob.dataset.baBefore ?? 'Przed remontem';
  const after = knob.dataset.baAfter ?? 'po remoncie';
  let value = 50;
  let touched = false;

  const set = (v) => {
    value = clamp(v);
    root.style.setProperty('--p', value.toFixed(2));
    const r = Math.round(value);
    knob.setAttribute('aria-valuenow', String(r));
    knob.setAttribute('aria-valuetext', `${before} ${r}%, ${after} ${100 - r}%`);
  };
  const fromPointer = (event) => {
    const box = root.getBoundingClientRect();
    set(((event.clientX - box.left) / box.width) * 100);
  };

  // Przeciąganie: start dopiero po ruchu w poziomie (żeby pionowy swipe przewijał stronę)
  let start = null;
  let dragging = false;
  root.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('a, button')) return;
    touched = true;
    start = { x: event.clientX, y: event.clientY, id: event.pointerId, onKnob: event.target.closest('[data-ba-knob]') !== null };
    if (event.pointerType === 'mouse' || start.onKnob) {
      dragging = true;
      root.classList.add('is-dragging');
      root.setPointerCapture(event.pointerId);
      if (!start.onKnob) fromPointer(event);
    }
  });
  root.addEventListener('pointermove', (event) => {
    if (!start || event.pointerId !== start.id) return;
    if (!dragging) {
      const dx = Math.abs(event.clientX - start.x);
      const dy = Math.abs(event.clientY - start.y);
      if (dy > 10 && dy > dx) { start = null; return; }
      if (dx < 8) return;
      dragging = true;
      root.classList.add('is-dragging');
      root.setPointerCapture(event.pointerId);
    }
    fromPointer(event);
  });
  const end = (event) => {
    if (!start || event.pointerId !== start.id) return;
    if (!dragging && event.type === 'pointerup' && event.pointerType !== 'mouse') fromPointer(event);
    start = null;
    dragging = false;
    root.classList.remove('is-dragging');
  };
  root.addEventListener('pointerup', end);
  root.addEventListener('pointercancel', end);

  knob.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 10 : 2;
    const moves = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step, PageDown: -10, PageUp: 10 };
    let next = null;
    if (event.key in moves) next = value + moves[event.key];
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 100;
    if (next === null) return;
    event.preventDefault();
    touched = true;
    set(next);
  });

  const hint = () => {
    if (REDUCED || touched) return;
    const frames = [[0, 50], [650, 30], [1500, 70], [2150, 50]];
    const t0 = performance.now();
    const tick = (now) => {
      if (touched) return;
      // Znacznik rAF bywa wcześniejszy niż t0, stąd max(0, …)
      const t = Math.max(0, now - t0);
      const k = frames.findIndex(([ms]) => ms > t);
      if (k === -1) { set(50); return; }
      const [ta, va] = frames[k - 1];
      const [tb, vb] = frames[k];
      set(va + (vb - va) * ease((t - ta) / (tb - ta)));
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  set(50);
  return { hint };
}

export function initCompare() {
  const observer = !REDUCED && 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        setTimeout(() => entry.target.baHint?.(), 450);
      });
    }, { threshold: 0.6 })
    : null;

  document.querySelectorAll('[data-ba]').forEach((root) => {
    const { hint } = setup(root);
    root.baHint = hint;
    observer?.observe(root);
  });
}
