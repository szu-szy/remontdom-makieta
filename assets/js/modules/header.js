// Nagłówek: tło po scrollu, chowanie przy przewijaniu w dół, aktywny link menu.
import { onScrollFrame } from './motion.js';

export function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  let lastY = window.scrollY;
  onScrollFrame(() => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    const focusInside = header.contains(document.activeElement);
    if (goingDown && y > window.innerHeight * 0.9 && !focusInside) header.classList.add('is-hidden');
    else if (goingUp || y < 120) header.classList.remove('is-hidden');
    if (goingDown || goingUp) lastY = y;
  });
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
}

export function initScrollSpy() {
  const links = [...document.querySelectorAll('[data-spy]')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const visible = new Set();
  const ids = links.map((a) => a.hash.slice(1));
  const update = () => {
    const current = ids.filter((id) => visible.has(id)).pop();
    links.forEach((a) => {
      if (a.hash.slice(1) === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
    update();
  }, { rootMargin: '-40% 0px -55% 0px' });
  ids.forEach((id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}
