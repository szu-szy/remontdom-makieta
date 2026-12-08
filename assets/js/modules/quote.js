// Przycisk „Zapytaj o wycenę” w kafelku oferty: ustawia rodzaj inwestycji w formularzu i przenosi do niego.
import { REDUCED } from './motion.js';

export function initQuote() {
  const select = document.querySelector('[data-type-select]');
  const target = document.querySelector('#kontakt');
  if (!select || !target) return;
  document.querySelectorAll('[data-quote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.quote;
      if ([...select.options].some((o) => o.value === value || o.text === value)) {
        select.value = value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      select.closest('.field')?.classList.add('is-preset');
      target.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
      setTimeout(() => document.querySelector('#f-name')?.focus({ preventScroll: true }), REDUCED ? 0 : 650);
    });
  });
}
