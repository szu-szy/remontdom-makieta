// Obszar działania: nazwa miejscowości podświetla punkt na mapie i odwrotnie; dopisek o realizacji w jednej linii.
export function initTowns() {
  const map = document.querySelector('[data-map]');
  const note = document.querySelector('[data-town-note]');
  if (!map) return;
  const base = note?.innerHTML ?? '';
  const buttons = [...document.querySelectorAll('[data-town]')];
  const points = new Map([...map.querySelectorAll('[data-pt]')].map((g) => [g.dataset.pt, g]));
  const set = (key) => {
    map.classList.toggle('has-active', Boolean(key));
    points.forEach((g, k) => g.classList.toggle('is-active', k === key));
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.town === key)));
    if (note) note.innerHTML = buttons.find((b) => b.dataset.town === key)?.dataset.note ?? base;
  };
  buttons.forEach((btn) => {
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('pointerenter', () => set(btn.dataset.town));
    btn.addEventListener('focus', () => set(btn.dataset.town));
    btn.addEventListener('click', () => set(btn.dataset.town));
  });
  points.forEach((g, key) => {
    g.addEventListener('pointerenter', () => set(key));
    g.addEventListener('pointerleave', () => set(''));
  });
  const list = document.querySelector('[data-towns]');
  list?.addEventListener('pointerleave', () => set(''));
  list?.addEventListener('focusout', (e) => { if (!list.contains(e.relatedTarget)) set(''); });
}
