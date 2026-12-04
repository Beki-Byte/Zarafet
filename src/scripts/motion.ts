// Bewegung für alle Seiten. Richtung "Luxus & Stille": langsam, weich, nur dort, wo man schaut.
// Keine Effekte in Formularen, im Planer oder bei Filtern. "Bewegung reduzieren" = alles steht sofort da.
import { tier } from '../fx/quality.js';
import { gsap, ScrollTrigger } from '../fx/core.js';
import { revealText } from '../fx/text.js';

const root = document.documentElement;
const moving = tier !== 'low';
const isHome = !!document.querySelector('.hero-collage');

if (moving) {
  root.classList.add('motion'); // CSS-Einblendungen (.rise) übernimmt jetzt GSAP

  // Seitenkopf: Überschrift steigt Wort für Wort auf, danach Logo, Einleitung und Buttons
  const h1 = document.querySelector<HTMLElement>('main h1');
  if (h1) {
    revealText(h1, { immediate: true, delay: 0.25, stagger: 0.07 });
    gsap.set(h1, { opacity: 1 });
  }
  gsap.fromTo('main .rise:not(h1)', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, delay: 0.2, clearProps: 'transform' });

  // Überschriften der Abschnitte beim Hineinscrollen
  revealText('main h2:not([data-no-reveal])', { start: 'top 88%' });

  // Bilder öffnen sich langsam von unten, das Foto setzt sich dabei leicht
  gsap.utils.toArray<HTMLElement>('main .frame').forEach((fr) => {
    if (fr.closest('.hero, .pl, [data-results], [data-no-reveal]')) return; // Filterlisten nie verdecken
    if (fr.getBoundingClientRect().top < window.innerHeight) return; // was beim Laden schon zu sehen ist, steht sofort da
    const img = fr.querySelector('img');
    gsap.set(fr, { clipPath: 'inset(100% 0% 0% 0%)' });
    ScrollTrigger.create({
      trigger: fr, start: 'top 92%', once: true,
      onEnter: () => {
        gsap.to(fr, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'power3.inOut', clearProps: 'clipPath' });
        if (img) gsap.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 2.6, ease: 'power2.out', clearProps: 'transform' });
      },
    });
  });

  // Listen und Karten: Einträge kommen nacheinander
  ScrollTrigger.batch('[data-rise] > *', {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.4, stagger: 0.08, clearProps: 'transform' }),
  });
}

// Abdeckung aus dem <head> lösen (Startseite macht das selbst, wenn ihr Auftritt vorbereitet ist)
if (!isHome) root.classList.remove('motion-pending');
