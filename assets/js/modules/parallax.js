// Paralaksa zdjęć i warstw. Tylko transform. Liczy wyłącznie elementy w pobliżu widoku (IO).
import { REDUCED, onScrollFrame } from './motion.js';

export function initParallax() {
  if (REDUCED || !('IntersectionObserver' in window)) return;
  const nodes = [...document.querySelectorAll('[data-parallax], [data-parallax-layer]')];
  if (!nodes.length) return;
  const active = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? active.add(e.target) : active.delete(e.target)));
  }, { rootMargin: '15% 0px 15% 0px' });
  nodes.forEach((el) => io.observe(el.parentElement));
  const byParent = new Map(nodes.map((el) => [el.parentElement, el]));

  onScrollFrame(() => {
    const vh = window.innerHeight;
    active.forEach((parent) => {
      const el = byParent.get(parent);
      const box = parent.getBoundingClientRect();
      // -1 gdy kadr wchodzi od dołu, 1 gdy wychodzi górą
      const p = Math.max(-1, Math.min(1, (vh / 2 - (box.top + box.height / 2)) / (vh / 2 + box.height / 2)));
      if (el.hasAttribute('data-parallax-layer')) {
        if (window.innerWidth < 1024) { el.style.transform = ''; return; }
        const k = Number(el.dataset.parallaxLayer);
        el.style.transform = `translate3d(0, ${(p * k * vh).toFixed(1)}px, 0)`;
      } else {
        const k = Number(el.dataset.parallax) || 0.08;
        el.style.transform = `translate3d(0, ${(p * k * 100).toFixed(2)}%, 0) scale(${(1 + k * 2).toFixed(3)})`;
      }
    });
  });
}
