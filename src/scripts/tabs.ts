// Homepage tabs: DJ | Photo Booths & Experiences.
// GSAP slides the gold underline and brings the new panel in; Lenis glides back to the top of the panels.
// Follows the ARIA tabs pattern: arrow keys, Home and End move between tabs.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lenis } from './motion';

const list = document.querySelector<HTMLElement>('[data-tabs]');

if (list) {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')!)!);
  const indicator = list.querySelector<HTMLElement>('.tab-indicator')!;
  const start = document.getElementById('services-start')!;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');

  const placeIndicator = (animate: boolean) => {
    const tab = tabs[current];
    const to = { x: tab.offsetLeft, width: tab.offsetWidth };
    if (animate && !reduce()) gsap.to(indicator, { ...to, duration: 0.6, ease: 'power3.inOut' });
    else gsap.set(indicator, to);
  };

  const select = (i: number, { animate = true, focus = false, scroll = true } = {}) => {
    if (i === current) return;
    current = i;
    tabs.forEach((tab, j) => {
      const on = j === i;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[j].classList.toggle('is-active', on);
    });
    lenis.resize(); // the page length just changed; Lenis must know before scrolling anywhere
    if (focus) tabs[i].focus();
    placeIndicator(animate);

    if (animate && !reduce()) {
      gsap.fromTo(panels[i], { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity' });
    }
    // The shown panel's scroll animations need fresh positions; refresh only after any glide ends so it isn't interrupted.
    const refresh = () => ScrollTrigger.refresh();
    // If the visitor had scrolled past the tab bar, glide back so the tab bar sits right under the header.
    const top = start.getBoundingClientRect().top;
    if (scroll && top < 0) {
      const headerH = document.querySelector<HTMLElement>('.site-header')!.offsetHeight;
      lenis.scrollTo(window.scrollY + top - headerH, { duration: 1.1, onComplete: refresh });
    } else {
      refresh();
    }
  };

  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
  list.addEventListener('keydown', (e) => {
    const last = tabs.length - 1;
    const next = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select((next + tabs.length) % tabs.length, { focus: true });
  });

  // A link or address pointing inside the hidden panel (e.g. #prints) opens that panel first.
  const openPanelFor = (hash: string) => {
    if (hash.length < 2) return false;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    const i = panels.findIndex((p) => target && p.contains(target));
    if (i < 0) return false;
    select(i, { animate: false, scroll: false });
    return true;
  };
  // Capture phase: runs before Lenis scrolls to the link, so the target is visible by then.
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (a) openPanelFor(a.hash);
    },
    true,
  );
  // Lenis owns the scroll position, so jumps go through it (it honours each section's scroll-margin-top).
  const followHash = (immediate: boolean) => {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && openPanelFor(location.hash)) {
      ScrollTrigger.refresh();
      lenis.scrollTo(target, { immediate });
    }
  };
  followHash(true);
  window.addEventListener('hashchange', () => followHash(false));

  placeIndicator(false);
  new ResizeObserver(() => placeIndicator(false)).observe(list);
}
