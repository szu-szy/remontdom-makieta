// Pas referencji: duplikat listy dla płynnej pętli; pauza poza widokiem, przy najechaniu i fokusie.
import { REDUCED } from './motion.js';

export function initMarquee() {
  const root = document.querySelector('[data-marquee]');
  const track = root?.querySelector('[data-marquee-track]');
  if (!root || !track || REDUCED) return;
  const list = track.querySelector('ul');
  const copy = list.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  track.append(copy);
  root.classList.add('is-looping');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => root.classList.toggle('is-paused', !e.isIntersecting)).observe(root);
  }
}
