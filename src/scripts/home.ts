// Startseite: zwei besondere Momente, beide aus dem Thema.
//   1 Hero: Die Bilder der Feste gehen langsam ineinander über (Düğün → Nişan → Söz), mit leiser Bewegung im Bild.
//   2 Der Weg zur Hochzeit: Ein goldener Faden zieht sich beim Scrollen durch die vier Feste.
import { tier } from '../fx/quality.js';
import { gsap, ScrollTrigger } from '../fx/core.js';
import './motion';

const root = document.documentElement;
const moving = tier !== 'low';

if (moving) {
  // Collage öffnet sich nacheinander
  const frames = gsap.utils.toArray<HTMLElement>('.hero-collage .frame');
  gsap.set(frames, { clipPath: 'inset(100% 0% 0% 0%)' });
  gsap.to(frames, { clipPath: 'inset(0% 0% 0% 0%)', duration: 2, ease: 'power3.inOut', stagger: 0.22, delay: 0.3 });
  gsap.fromTo('.hero-collage .frame img', { scale: 1.12 }, { scale: 1, duration: 3, ease: 'power2.out', stagger: 0.22, delay: 0.3 });

  // 1 · Überblendung der Feste im großen Bild
  const slides = gsap.utils.toArray<HTMLElement>('.c1 [data-slide]');
  const labels = gsap.utils.toArray<HTMLElement>('.hero-fest [data-label]');
  if (slides.length > 1) {
    let i = 0;
    const show = (n: number) => {
      const prev = slides[i];
      i = n;
      const next = slides[i];
      gsap.set(next, { zIndex: 2 });
      gsap.set(prev, { zIndex: 1 });
      gsap.fromTo(next, { opacity: 0 }, { opacity: 1, duration: 2.6, ease: 'power1.inOut' });
      gsap.fromTo(next.querySelector('img'), { scale: 1.07 }, { scale: 1, duration: 9, ease: 'none' });
      labels.forEach((l, k) => l.classList.toggle('is-on', k === i));
    };
    labels.forEach((l, k) => l.classList.toggle('is-on', k === 0));
    // nur wechseln, wenn der Hero sichtbar ist
    // Anhalten-Knopf (WCAG 2.2.2): stoppt Wechsel und Bildbewegung
    let timer = 0;
    let paused = false;
    let inView = true;
    const loop = () => { timer = window.setTimeout(() => { show((i + 1) % slides.length); loop(); }, 6500); };
    const sync = () => { window.clearTimeout(timer); if (inView && !paused) loop(); };
    const btn = document.querySelector<HTMLButtonElement>('[data-pause]');
    btn?.addEventListener('click', () => {
      paused = !paused;
      btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'Bildwechsel fortsetzen' : 'Bildwechsel anhalten');
      slides.forEach((s) => gsap.getTweensOf([s, s.querySelector('img')]).forEach((t) => (paused ? t.pause() : t.resume())));
      sync();
    });
    ScrollTrigger.create({
      trigger: '.hero', start: 'top bottom', end: 'bottom top',
      onToggle: (s) => { inView = s.isActive; sync(); },
    });
  }

  // 2 · Goldener Faden durch die Feste
  const steps = document.querySelector<HTMLElement>('.journey .steps');
  // nur auf breiten Bildschirmen: mobil wird quer gewischt, dort gibt es keinen Faden
  if (steps && window.matchMedia('(min-width: 961px)').matches) {
    const nums = gsap.utils.toArray<HTMLElement>('.journey .num');
    gsap.fromTo('.journey .steps-line', { scaleX: 0 }, {
      scaleX: 1, ease: 'none',
      scrollTrigger: {
        trigger: steps, start: 'top 80%', end: 'bottom 55%', scrub: 1.2,
        onUpdate: (s) => nums.forEach((n, k) => n.classList.toggle('is-on', s.progress >= k / nums.length + 0.02)),
      },
    });
  }
}

root.classList.remove('motion-pending');
