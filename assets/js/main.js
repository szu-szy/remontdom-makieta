// Remontdom - makieta 4.1.0. Moduły ES, bez zależności.
import { initLoader } from './modules/loader.js?v=4.1.0';
import { initHeader, initScrollSpy } from './modules/header.js?v=4.1.0';
import { initDrawer } from './modules/drawer.js?v=4.1.0';
import { initCompare } from './modules/compare.js?v=4.1.0';
import { initReveal } from './modules/reveal.js?v=4.1.0';
import { initParallax } from './modules/parallax.js?v=4.1.0';
import { initQuote } from './modules/quote.js?v=4.1.0';
import { initPanels } from './modules/panels.js?v=4.1.0';
import { initBuild } from './modules/build.js?v=4.1.0';
import { initTowns } from './modules/towns.js?v=4.1.0';
import { initMarquee } from './modules/marquee.js?v=4.1.0';
import { initForm } from './modules/form.js?v=4.1.0';
import { initTabs } from './modules/tabs.js?v=4.1.0';
import { initMobileBar } from './modules/mobile-bar.js?v=4.1.0';

document.documentElement.classList.add('js');

initLoader();
initHeader();
initScrollSpy();
initDrawer();
initPanels();
initCompare();
initBuild();
initReveal();
initParallax();
initQuote();
initTowns();
initMarquee();
initTabs();
initForm();
initMobileBar();
