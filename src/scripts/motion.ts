// Site motion: smooth scrolling (Lenis) plus entrance, scroll-reveal and parallax animations (GSAP).
// Visitors whose device asks for reduced motion get none of the animations: the CSS in global.css
// only hides content for animating when motion is allowed, so they see everything at once.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

// Lenis smooths mouse-wheel and trackpad scrolling; phones keep their native touch scrolling.
// It switches its smoothing off by itself for reduced motion.
export const lenis = new Lenis({ autoRaf: false, anchors: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000)); // GSAP's ticker is the only frame driver
gsap.ticker.lagSmoothing(0);

// Lenis scrolls to in-page links itself, so the skip link must move keyboard focus by hand.
const main = document.getElementById('main');
document.querySelector('.skip-link')?.addEventListener('click', () => main?.focus({ preventScroll: true }));

// CSS hover transitions on transform would fight GSAP frame by frame, so pause them while a tween runs.
const pauseTransitions = (els: Element[]) => ({
  onStart: () => els.forEach((el) => ((el as HTMLElement).style.transition = 'none')),
  onComplete: () => els.forEach((el) => ((el as HTMLElement).style.transition = '')),
});

const ease = 'power3.out';
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Homepage hero: the photo settles in, then the headline rises line by line.
  const hero = document.querySelector('.hero');
  if (hero) {
    gsap
      .timeline({ defaults: { ease, duration: 1.2 } })
      .from('.hero-media img', { scale: 1.12, duration: 2.6, ease: 'power2.out' }, 0)
      .fromTo('.hero-content > .eyebrow', { opacity: 0, y: 18 }, { opacity: 1, y: 0 }, 0.25)
      .fromTo('.hero h1 > span', { opacity: 0, yPercent: 55 }, { opacity: 1, yPercent: 0, stagger: 0.15 }, 0.4)
      .fromTo('.hero-content > :not(h1):not(.eyebrow)', { opacity: 0, y: 22 }, { opacity: 1, y: 0, stagger: 0.12 }, 0.95);

    // The photo drifts slower than the page as the hero scrolls away.
    gsap.to('.hero-media img', {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  // Inner pages: title block rises in.
  const pageHero = gsap.utils.toArray<HTMLElement>('.page-hero .container > *');
  if (pageHero.length) {
    gsap.fromTo(pageHero, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.1, ease, stagger: 0.12, delay: 0.1 });
  }

  // Sections, cards and photos rise in as they scroll into view, a few at a time.
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) =>
      gsap.fromTo(
        els,
        { opacity: 0, y: 44 },
        { opacity: 1, y: 0, duration: 1.15, ease, stagger: 0.12, clearProps: 'transform', ...pauseTransitions(els) },
      ),
  });

  // Photos and clips inside cards ease out of a slight zoom as they appear.
  ScrollTrigger.batch('.offer-media > :is(img, video)', {
    start: 'top 92%',
    once: true,
    onEnter: (els) =>
      gsap.fromTo(els, { scale: 1.14 }, { scale: 1, duration: 1.6, ease: 'power2.out', stagger: 0.12, clearProps: 'transform', ...pauseTransitions(els) }),
  });

  // Gentle parallax on the large DJ section picture.
  gsap.utils.toArray<HTMLElement>('.split-media img').forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: 5 },
      { yPercent: -5, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });

  // Anything already scrolled past (for example after following a link to the middle of a page) shows at once.
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().bottom < 0) gsap.set(el, { opacity: 1 });
  });

  // The header slides away while scrolling down and comes back when scrolling up.
  // Near the top of the page it always stays visible.
  const header = document.querySelector('[data-header]');
  if (header) {
    const stopListening = lenis.on('scroll', ({ scroll, direction }) => {
      header.classList.toggle('is-tucked', scroll > 160 && direction === 1);
    });
    return () => {
      stopListening();
      header.classList.remove('is-tucked');
    };
  }
});
