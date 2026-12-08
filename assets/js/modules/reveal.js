// Wejścia sekcji: pojedyncze bloki, grupy ze staggerem, maski zdjęć, pasek procesu.
import { REDUCED } from './motion.js';

export function initReveal() {
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    [...group.children].forEach((child, i) => child.style.setProperty('--i', String(Math.min(i, 6))));
  });
  document.querySelectorAll('[data-draw]').forEach((el, i) => el.style.setProperty('--i', String(i % 5)));
  document.querySelectorAll('[data-steps] > *').forEach((step, i) => step.style.setProperty('--i', String(i)));
  const items = document.querySelectorAll('[data-reveal], [data-stagger], [data-mask], [data-steps], [data-draw]');
  if (REDUCED || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
  items.forEach((el) => observer.observe(el));
}
