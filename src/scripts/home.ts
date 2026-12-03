// Regie der Startseite. Reihenfolge = Reihenfolge auf der Seite.
//   1 Preloader (Vorhang in Espresso)       2 Hero: Seiden-Shader in Moodboard-Farben + Auftritt
//   3 Laufband der Feste                    4 Gepinnte Geschichte: Partikel Söz → Nişan → Kına → Düğün
//   5 Reveals, Lese-Text, Bilder (pageMotion)
import { tier } from '../fx/quality.js';
import { gsap, ScrollTrigger } from '../fx/core.js';
import { createShaderBackdrop } from '../fx/shader-backdrop.js';
import { createParticleMorph } from '../fx/particle-morph.js';
import { split, scrollMarquee } from '../fx/text.js';
import { runPreloader } from '../fx/preloader.js';
import { pageMotion } from './motion';
import blume from '../assets/brand/blume.png?url';

const root = document.documentElement;
const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T | null;
const moving = tier !== 'low';

// 2 · Hero-Bühne: helle Seide (Champagner → Weiß), Muster wandert beim Scrollen
const heroBg = $('.hero-bg');
if (heroBg) {
  createShaderBackdrop(heroBg, {
    look: 'silk',
    colors: ['#D9B898', '#E8D1BA', '#F2E3D4', '#F8EEE4'],
    intensity: 0.55, speed: 0.45, grain: 0.03,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top' },
  });
}

// Hero vorbereiten (unsichtbar, bis der Vorhang aufgeht)
const heroTl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
if (moving) {
  const h1 = $('.hero h1');
  const chars = h1 ? split(h1, 'chars') : [];
  gsap.set(chars, { yPercent: 115 });
  gsap.set(['.hero-logo', '.hero .lead', '.hero-cta', '.hero-search'], { opacity: 0, y: 30 });
  gsap.set('.hero-collage .frame', { clipPath: 'inset(100% 0% 0% 0%)' });
  gsap.set('.hero-collage .frame img', { scale: 1.3 });

  heroTl
    .to('.hero-logo', { opacity: 1, y: 0, duration: 1.4 }, 0)
    .to(chars, { yPercent: 0, duration: 1.1, stagger: 0.022 }, 0.15)
    .to('.hero-collage .frame', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut', stagger: 0.14 }, 0.1)
    .to('.hero-collage .frame img', { scale: 1, duration: 2.2, ease: 'power3.out', stagger: 0.14 }, 0.1)
    .to('.hero .lead', { opacity: 1, y: 0, duration: 1 }, 0.7)
    .to('.hero-cta', { opacity: 1, y: 0, duration: 1 }, 0.85)
    .to('.hero-search', { opacity: 1, y: 0, duration: 1 }, 1);

  // Beim Wegscrollen: Text gleitet langsamer, Collage driftet
  gsap.to('.hero-text', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.utils.toArray<HTMLElement>('.hero-collage [data-depth]').forEach((el) => {
    gsap.to(el, { yPercent: -Number(el.dataset.depth) * 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });
}

// 3 · Laufband
scrollMarquee('.feste-band', { speed: 40, skew: false });

// 4 · Geschichte
const story = $('[data-story]');
let particlesReady: Promise<unknown> = Promise.resolve();
if (story && moving) {
  particlesReady = createParticleMorph(story.querySelector('.story-particles')!, {
    shapes: [
      { type: 'scatter' },                                  // Söz: zwei Familien, noch verstreut
      { type: 'ring' },                                     // Nişan: der Ring
      { type: 'galaxy' },                                   // Kına: Henna-Spirale
      { type: 'image', src: blume, mode: 'light', fit: 0.74 }, // Düğün: die ZARAFET-Blume
    ],
    colors: ['#C68A51', '#F2E3D4'],
    size: 2.6,
    scrollTrigger: { trigger: story, start: 'top top', end: 'bottom bottom' },
  }).catch(() => {});

  const steps = gsap.utils.toArray<HTMLElement>('.story .step');
  const dots = gsap.utils.toArray<HTMLElement>('.story-dots span');
  let cur = -1;
  const show = (i: number) => {
    if (i === cur) return;
    const dir = i > cur ? 1 : -1;
    cur = i;
    steps.forEach((s, k) => {
      const on = k === i;
      gsap.to(s, { autoAlpha: on ? 1 : 0, y: on ? 0 : dir * (k < i ? -40 : 40), duration: on ? 0.9 : 0.5, delay: on ? 0.15 : 0, overwrite: true });
      if (on) gsap.fromTo(s.querySelector('.num'), { yPercent: 40 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, delay: 0.1 });
    });
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
  };
  show(0);
  ScrollTrigger.create({
    trigger: story, start: 'top top', end: 'bottom bottom',
    onUpdate: (s) => show(Math.min(steps.length - 1, Math.floor(s.progress * steps.length * 0.999))),
  });
}

// 1 · Auftritt
(async () => {
  const pl = runPreloader({ word: 'ZARAFET · The Art of Turkish Weddings', wait: [particlesReady], color: '#F2E3D4', bg: '#744927', minTime: 1.8 });
  root.classList.remove('fx-preload');   // Abdeckung aus dem <head> wird jetzt vom Preloader ersetzt
  await pl;
  heroTl.play();
  pageMotion();
})();
