// Wspólne ustawienia ruchu.
export const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Woła fn co klatkę przy scrollu (rAF, bez nadmiarowych wywołań). */
export function onScrollFrame(fn) {
  let ticking = false;
  const run = () => { fn(); ticking = false; };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(run); }
  }, { passive: true });
  window.addEventListener('resize', run, { passive: true });
  run();
}
