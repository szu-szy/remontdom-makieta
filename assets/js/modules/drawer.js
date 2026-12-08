// Menu mobilne: wysuwany panel, pułapka fokusu, Escape, powrót fokusu.
import { REDUCED } from './motion.js';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

export function initDrawer() {
  const drawer = document.querySelector('[data-drawer]');
  const opener = document.querySelector('[data-drawer-open]');
  if (!drawer || !opener) return;
  const panel = drawer.querySelector('[data-drawer-panel]');
  const outside = ['main', '.site-footer', '[data-mobile-bar]'].map((s) => document.querySelector(s));
  let lastFocus = null;
  drawer.querySelectorAll('.drawer__list li, .drawer__bottom > *').forEach((el, i) => el.style.setProperty('--i', String(i)));

  const focusables = () => [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);

  const onKeydown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusables();
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  function open() {
    lastFocus = document.activeElement;
    drawer.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    outside.forEach((el) => el?.setAttribute('inert', ''));
    requestAnimationFrame(() => requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      focusables()[0]?.focus();
    }));
    document.addEventListener('keydown', onKeydown);
  }

  function close({ restoreFocus = true } = {}) {
    if (drawer.hidden) return;
    drawer.classList.remove('is-open');
    opener.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    outside.forEach((el) => el?.removeAttribute('inert'));
    document.removeEventListener('keydown', onKeydown);
    const finish = () => { drawer.hidden = true; };
    if (REDUCED) finish();
    else {
      panel.addEventListener('transitionend', (e) => { if (e.target === panel) finish(); }, { once: true });
      setTimeout(finish, 700);
    }
    if (restoreFocus) (lastFocus ?? opener).focus();
  }

  opener.addEventListener('click', open);
  drawer.querySelectorAll('[data-drawer-close]').forEach((el) => el.addEventListener('click', () => close()));
  drawer.querySelectorAll('[data-drawer-link]').forEach((el) => el.addEventListener('click', () => close({ restoreFocus: false })));
  window.matchMedia('(min-width: 1200px)').addEventListener('change', (event) => {
    if (event.matches) close({ restoreFocus: false });
  });
}
