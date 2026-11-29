// Revolving 3D rings for photo booth prints and backgrounds (markup: [data-ring] > .ring-orbit > .ring > .ring-item).
// Each item carries data-w, its width measured in item heights (a 2x6 strip is 1/3, a square backdrop is 1).
// Items are shuffled on every visit. With reduced motion they stay in a wrapped row, still shuffled.
const GAP = 0.14;
const SECONDS_PER_HEIGHT = 7; // keeps every ring turning at the same walking pace

document.querySelectorAll<HTMLElement>('[data-ring]').forEach((stage) => {
  const list = stage.querySelector<HTMLElement>('.ring')!;
  const items = [...list.querySelectorAll<HTMLElement>('.ring-item')];

  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  list.append(...items);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || items.length < 4) return;

  // Space items around the ring by their real widths, so none overlap.
  const widthOf = (el: HTMLElement) => Number(el.dataset.w) + GAP;
  const total = items.reduce((sum, el) => sum + widthOf(el), 0);
  let pos = 0;
  items.forEach((el) => {
    el.style.setProperty('--a', String(((pos + widthOf(el) / 2) / total) * 360));
    pos += widthOf(el);
  });
  stage.style.setProperty('--r', String(total / (2 * Math.PI)));
  stage.style.setProperty('--spin', `${Math.round(total * SECONDS_PER_HEIGHT)}s`);
  stage.classList.add('is-ring');

  // Pause control: moving content needs a way to stop it.
  const wrap = stage.nextElementSibling as HTMLElement | null;
  const btn = wrap?.querySelector('button');
  if (!wrap || !btn) return;
  wrap.hidden = false;
  btn.addEventListener('click', () => {
    const paused = stage.classList.toggle('is-paused');
    btn.setAttribute('aria-pressed', String(paused));
    btn.textContent = (paused ? btn.dataset.play : btn.dataset.pause) ?? '';
  });
});
