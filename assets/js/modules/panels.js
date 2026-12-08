// Hero: 5 paneli usług. Od 1024 px otwarty jest jeden panel (hover, fokus, klik). Na telefonie pasek kart bez rozwijania.
const WIDE = window.matchMedia('(min-width: 1024px)');

export function initPanels() {
  const list = document.querySelector('[data-panels]');
  if (!list) return;
  const panels = [...list.querySelectorAll('[data-panel]')];
  const open = (panel) => panels.forEach((p) => p.classList.toggle('is-open', p === panel));
  const canHover = window.matchMedia('(hover: hover)');
  // Szerokość otwartego panelu: zdjęcie i opis mają ją od razu, więc nie przeskakują w trakcie rozwijania.
  const GROW = 4.6;
  const measure = () => {
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const free = list.clientWidth - gap * (panels.length - 1);
    list.style.setProperty('--open-w', `${Math.round((free * GROW) / (GROW + panels.length - 1))}px`);
  };
  measure();
  new ResizeObserver(measure).observe(list);

  panels.forEach((panel) => {
    panel.addEventListener('pointerenter', (e) => { if (WIDE.matches && e.pointerType === 'mouse' && canHover.matches) open(panel); });
    panel.addEventListener('focusin', () => open(panel));
    // Dotyk na szerokim ekranie: pierwsze stuknięcie otwiera panel, drugie prowadzi do usługi.
    panel.querySelector('.hp__link')?.addEventListener('click', (e) => {
      if (WIDE.matches && !panel.classList.contains('is-open')) { e.preventDefault(); open(panel); }
    });
  });
}
