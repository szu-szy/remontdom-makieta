// Loader w marce: ok. 1 s, raz na sesję. Animacja w CSS, tu tylko sprzątanie.
import { REDUCED } from './motion.js';

const KEY = 'rd-loader';

/** Ustawia --intro-delay: kiedy panele hero zaczynają wjeżdżać. */
export function initLoader() {
  const loader = document.querySelector('[data-loader]');
  let seen = false;
  try { seen = sessionStorage.getItem(KEY) === '1'; } catch { seen = false; }
  if (!loader || seen || REDUCED) {
    loader?.remove();
    document.documentElement.style.setProperty('--intro-delay', '0.1s');
    return;
  }
  try { sessionStorage.setItem(KEY, '1'); } catch { /* tryb prywatny: loader i tak zniknie */ }
  loader.addEventListener('animationend', (event) => {
    if (event.animationName === 'loader-out') loader.remove();
  });
  setTimeout(() => loader.remove(), 1700);
}
