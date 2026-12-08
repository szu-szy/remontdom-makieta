// Proces: rysunek kamienicy powstaje przy przewijaniu, od przedmiaru (osie, wymiary) do odbioru (dach).
import { REDUCED, onScrollFrame } from './motion.js';

export function initBuild() {
  const band = document.querySelector('[data-build]');
  if (!band) return;
  const stage = band.querySelector('[data-build-stage]');
  const labels = [...document.querySelectorAll('#jak-pracujemy .step__title')].map((h) => h.innerHTML);
  const set = (b) => {
    band.style.setProperty('--b', b.toFixed(3));
    band.classList.toggle('is-built', b >= 1);
    const i = Math.min(labels.length - 1, Math.floor(b * labels.length * 0.999));
    if (stage && labels[i] && stage.innerHTML !== labels[i]) stage.innerHTML = labels[i];
  };
  if (REDUCED) { set(1); return; }
  onScrollFrame(() => {
    const box = band.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 gdy rysunek wchodzi od dołu, 1 gdy cały jest w widoku (dół na 85% wysokości ekranu)
    const b = (vh - box.top) / (vh * 0.15 + box.height);
    set(Math.max(0, Math.min(1, b)));
  });
}
