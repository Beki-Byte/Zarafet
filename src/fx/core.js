// Gemeinsamer Kern (aus den fx-Bausteinen, für ZARAFET ohne Lenis/Smooth-Scroll):
// GSAP + ScrollTrigger, ein Takt, eine Bewegungssprache. Richtung "Luxus & Stille": langsam und weich.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger.js';

gsap.registerPlugin(ScrollTrigger);

export const motion = { ease: 'power2.out', easeInOut: 'power2.inOut', dur: 1.6, stagger: 0.06 };
gsap.defaults({ ease: motion.ease, duration: motion.dur });

/** Aktuelle Scroll-Geschwindigkeit (px/Frame, geglättet). */
export const velocity = { value: 0 };
let lastY = window.scrollY;
gsap.ticker.add(() => {
  const y = window.scrollY;
  velocity.value += (y - lastY - velocity.value) * 0.2;
  lastY = y;
});

export { gsap, ScrollTrigger };
