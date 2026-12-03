// Bewegung für alle Seiten. Die Startseite hat zusätzlich ihre eigene Regie in home.ts.
// Bausteine in src/fx/ (GSAP, Lenis, three.js). "Bewegung reduzieren" im System = keine Animationen.
import { tier } from '../fx/quality.js';
import { gsap, ScrollTrigger, initSmoothScroll } from '../fx/core.js';
import { revealText, scrubHighlight } from '../fx/text.js';
import { revealImages, parallax } from '../fx/scenes.js';
import { initCursor } from '../fx/cursor.js';

const isHome = document.body.dataset.page === 'home';

initSmoothScroll();

// Bilder mit Link bekommen im Cursor ein "Ansehen"
document.querySelectorAll<HTMLAnchorElement>('main a').forEach((a) => {
  if (a.querySelector('.frame') && !a.dataset.cursor) a.dataset.cursor = 'Ansehen';
});
initCursor();

// Header: beim Runterscrollen weg, beim Hochscrollen wieder da
const header = document.querySelector<HTMLElement>('.site-header');
if (header && tier !== 'low') {
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (s) => {
      const menuOpen = document.documentElement.classList.contains('menu-open');
      header.classList.toggle('is-hidden', !menuOpen && s.direction === 1 && s.scroll() > 240);
    },
  });
}

/** Reveals für Überschriften, Bilder und Lese-Texte. Startseite ruft das nach dem Preloader auf. */
export function pageMotion() {
  if (!isHome) revealText('main h1:not([data-no-reveal])', { immediate: true, delay: 0.15 });
  revealText('main h2:not([data-no-reveal]), [data-reveal]');
  scrubHighlight('[data-highlight]');
  revealImages(
    [...document.querySelectorAll<HTMLElement>('main .frame, [data-img-reveal]')].filter(
      (el) => !el.closest('.hero, .pl, [data-no-reveal], .story'),
    ),
  );
  parallax('[data-speed]');

  // Ruhige Elemente: Karten und Listen steigen leicht auf
  if (tier !== 'low') {
    gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
      gsap.from(el.children, {
        y: 40, opacity: 0, duration: 1, stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });
  }
  ScrollTrigger.refresh();
}

if (!isHome) pageMotion();
