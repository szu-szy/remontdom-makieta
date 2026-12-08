// Pasek szybkiego kontaktu na telefonie: po hero, chowa się przy formularzu.
export function initMobileBar() {
  const bar = document.querySelector('[data-mobile-bar]');
  const hero = document.querySelector('.hero');
  const quote = document.querySelector('#kontakt');
  if (!bar || !hero || !quote || !('IntersectionObserver' in window)) return;
  let pastHero = false;
  let atQuote = false;
  const update = () => bar.classList.toggle('is-visible', pastHero && !atQuote);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }, { threshold: 0.15 }).observe(hero);
  new IntersectionObserver(([e]) => { atQuote = e.isIntersecting; update(); }).observe(quote);
}
