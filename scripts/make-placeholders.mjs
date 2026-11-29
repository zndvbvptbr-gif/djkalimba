// Draws the illustrated placeholder artwork in public/images.
// Run with: npm run images:placeholders
// These are stand-ins until real event photos (or AI-generated photos) are added.
// Replacing a file in public/images never requires re-running this script, but
// re-running it WILL overwrite files with these names, so rename real photos.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');

const C = {
  ink: '#0b0614',
  night: '#120a22',
  violet: '#8b5cf6',
  magenta: '#f0398b',
  orange: '#ff8a3d',
  gold: '#f7c873',
  cyan: '#3dd6f5',
  pink: '#ff9ccf',
  white: '#fff8ef',
};

function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

function defs(p) {
  const lin = (id, a, b, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const glow = (id, c, o = 0.8) =>
    `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const beam = (id, c) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;
  return [
    lin('bg', p.top, p.bottom),
    glow('gA', p.a), glow('gB', p.b), glow('gC', p.c), glow('gW', C.white, 0.9),
    beam('bA', p.a), beam('bB', p.b), beam('bC', p.c),
    lin('led', p.a, p.c, 1, 0),
    lin('booth', '#22163a', '#0b0716'),
    lin('gold', '#fff1c9', '#e9a948'),
    '<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>',
    '<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>',
  ].join('');
}

const doc = (w, h, title, p, body, extraDefs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${title.replace(/&/g, "&amp;")}</title><defs>${defs(p)}${extraDefs}</defs><rect width="${w}" height="${h}" fill="url(#bg)"/>${body}</svg>\n`;

const glowAt = (cx, cy, rx, ry, id) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;

function sparkles(n, w, h, rand, colors = [C.white, C.gold, C.pink]) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const r = r1(0.8 + rand() * 2.8);
    out += `<circle cx="${r1(rand() * w)}" cy="${r1(rand() * h)}" r="${r}" fill="${colors[i % colors.length]}" opacity="${r1(0.35 + rand() * 0.6)}"/>`;
  }
  return out;
}

function person(x, foot, s, fill, { pose = 'stand', dress = false } = {}) {
  const top = foot - 150 * s;
  const sw = r1(9 * s);
  const line = (x1, y1, x2, y2) =>
    `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${fill}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const head = `<circle cx="${r1(x)}" cy="${r1(foot - 172 * s)}" r="${r1(17 * s)}" fill="${fill}"/>`;
  const body = dress
    ? `<path d="M${r1(x - 17 * s)} ${r1(top)}Q${r1(x)} ${r1(top - 8 * s)} ${r1(x + 17 * s)} ${r1(top)}L${r1(x + 12 * s)} ${r1(foot - 95 * s)}L${r1(x + 64 * s)} ${r1(foot)}L${r1(x - 64 * s)} ${r1(foot)}L${r1(x - 12 * s)} ${r1(foot - 95 * s)}Z" fill="${fill}"/>`
    : `<path d="M${r1(x - 23 * s)} ${r1(top)}Q${r1(x)} ${r1(top - 10 * s)} ${r1(x + 23 * s)} ${r1(top)}L${r1(x + 19 * s)} ${r1(foot - 72 * s)}L${r1(x + 14 * s)} ${r1(foot)}L${r1(x + 3 * s)} ${r1(foot)}L${r1(x)} ${r1(foot - 60 * s)}L${r1(x - 3 * s)} ${r1(foot)}L${r1(x - 14 * s)} ${r1(foot)}L${r1(x - 19 * s)} ${r1(foot - 72 * s)}Z" fill="${fill}"/>`;
  let arms;
  if (pose === 'up') arms = line(x - 19 * s, top + 6 * s, x - 44 * s, top - 70 * s) + line(x + 19 * s, top + 6 * s, x + 46 * s, top - 66 * s);
  else if (pose === 'one') arms = line(x + 19 * s, top + 6 * s, x + 40 * s, top - 74 * s) + line(x - 20 * s, top + 8 * s, x - 28 * s, foot - 82 * s);
  else arms = line(x - 20 * s, top + 8 * s, x - 28 * s, foot - 82 * s) + line(x + 20 * s, top + 8 * s, x + 28 * s, foot - 82 * s);
  return head + arms + body;
}

function crowd(w, foot, rand, fill, s, step) {
  let out = '';
  for (let x = -30; x < w + 40; x += step * (0.75 + rand() * 0.5)) {
    const roll = rand();
    const pose = roll < 0.35 ? 'up' : roll < 0.6 ? 'one' : 'stand';
    out += person(x, foot + rand() * 24, s * (0.88 + rand() * 0.24), fill, { pose, dress: rand() < 0.3 });
  }
  return out;
}

// Kalimba-tine mark: bars that are tallest in the middle.
function tines(cx, baseY, h, fill) {
  const heights = [0.45, 0.65, 0.85, 1, 0.85, 0.65, 0.45];
  return heights
    .map((k, i) => {
      const bh = h * k;
      return `<rect x="${r1(cx + (i - 3) * h * 0.2 - h * 0.06)}" y="${r1(baseY - bh)}" width="${r1(h * 0.12)}" height="${r1(bh)}" rx="${r1(h * 0.06)}" fill="${fill}"/>`;
    })
    .join('');
}

function djBooth(cx, top, w) {
  const h = 230;
  const dj = `
    <circle cx="${cx}" cy="${top - 150}" r="27" fill="${C.ink}"/>
    <path d="M${cx - 31} ${top - 150}a31 31 0 0 1 62 0" fill="none" stroke="${C.ink}" stroke-width="8"/>
    <rect x="${cx - 40}" y="${top - 162}" width="13" height="26" rx="6" fill="${C.ink}"/>
    <rect x="${cx + 27}" y="${top - 162}" width="13" height="26" rx="6" fill="${C.ink}"/>
    <path d="M${cx - 46} ${top - 108}Q${cx} ${top - 128} ${cx + 46} ${top - 108}L${cx + 56} ${top + 4}L${cx - 56} ${top + 4}Z" fill="${C.ink}"/>
    <line x1="${cx - 42}" y1="${top - 100}" x2="${cx - 96}" y2="${top - 22}" stroke="${C.ink}" stroke-width="15" stroke-linecap="round"/>
    <line x1="${cx + 42}" y1="${top - 102}" x2="${cx + 92}" y2="${top - 196}" stroke="${C.ink}" stroke-width="15" stroke-linecap="round"/>`;
  const booth = `
    <rect x="${cx - w / 2 - 8}" y="${top - 16}" width="${w + 16}" height="18" rx="5" fill="#1a1030"/>
    <ellipse cx="${cx - w * 0.3}" cy="${top - 18}" rx="52" ry="10" fill="#2a1b46" stroke="url(#led)" stroke-width="3"/>
    <ellipse cx="${cx + w * 0.3}" cy="${top - 18}" rx="52" ry="10" fill="#2a1b46" stroke="url(#led)" stroke-width="3"/>
    <rect x="${cx - 34}" y="${top - 30}" width="68" height="16" rx="4" fill="#2a1b46"/>
    <path d="M${cx - w / 2} ${top}L${cx + w / 2} ${top}L${cx + w / 2 - 26} ${top + h}L${cx - w / 2 + 26} ${top + h}Z" fill="url(#booth)" stroke="url(#led)" stroke-width="3"/>
    <rect x="${cx - w / 2 + 14}" y="${top + 34}" width="${w - 28}" height="12" rx="6" fill="url(#led)"/>
    ${tines(cx, top + 170, 92, 'url(#led)')}`;
  return dj + booth;
}

function stringLights(w, y, sag, rand) {
  const pts = [];
  const q = (p0, p1, p2, t) => (1 - t) ** 2 * p0 + 2 * (1 - t) * t * p1 + t ** 2 * p2;
  const segs = [[0, w / 2], [w / 2, w]];
  let path = '';
  for (const [x0, x1] of segs) {
    const mx = (x0 + x1) / 2;
    path += `<path d="M${x0} ${y}Q${mx} ${y + sag * 2} ${x1} ${y}" fill="none" stroke="#3a2a55" stroke-width="2"/>`;
    for (let t = 0.04; t < 1; t += 0.06) pts.push([q(x0, mx, x1, t), q(y, y + sag * 2, y, t)]);
  }
  const bulbs = pts
    .map(([x, by]) => `<circle cx="${r1(x)}" cy="${r1(by + 6)}" r="${r1(4 + rand() * 2)}" fill="${C.gold}"/>`)
    .join('');
  return path + `<g filter="url(#soft)" opacity=".9">${bulbs}</g>` + bulbs;
}

const W = 1200;
const H = 900;

const scenes = {
  'photo-booths/inflatable-photo-booth.svg': () => {
    const rand = rng(61);
    const p = { top: '#0d0718', bottom: '#2b0f2f', a: C.orange, b: C.magenta, c: C.cyan };
    const extra = `<linearGradient id="puff" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.magenta}"/><stop offset=".55" stop-color="${C.violet}"/><stop offset="1" stop-color="${C.orange}"/></linearGradient>`;
    let bumps = '';
    for (let i = 0; i < 6; i++) bumps += `<circle cx="${290 + i * 124}" cy="200" r="70" fill="url(#puff)"/>`;
    const body = `
      ${glowAt(600, 460, 560, 380, 'gB')}
      ${bumps}
      <rect x="230" y="190" width="740" height="590" rx="120" fill="url(#puff)"/>
      <rect x="230" y="330" width="740" height="40" fill="${C.white}" opacity=".18"/>
      <rect x="230" y="560" width="740" height="40" fill="${C.white}" opacity=".18"/>
      <path d="M440 780V470a160 160 0 0 1 320 0V780Z" fill="#12081f"/>
      ${glowAt(600, 600, 180, 200, 'gC')}
      ${person(560, 776, 1.25, '#05030a', { pose: 'up' })}
      ${person(645, 778, 1.25, '#05030a', { pose: 'one', dress: true })}
      <rect x="0" y="780" width="${W}" height="${H - 780}" fill="#0c0614"/>
      ${sparkles(90, W, 760, rand, [C.white, C.gold, C.cyan])}`;
    return doc(W, H, 'Illustration of a colorful inflatable photo booth', p, body, extra);
  },
  'experiences/mr-and-mrs-letters.svg': () => {
    const rand = rng(91);
    const p = { top: '#140a18', bottom: '#33162e', a: C.gold, b: C.pink, c: C.white };
    const extra = `<pattern id="bulbs" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="5" fill="${C.white}"/></pattern>`;
    const text = (fill, extraAttr = '') =>
      `<text x="600" y="520" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="200" fill="${fill}" ${extraAttr}>Mr &amp; Mrs</text>`;
    const body = `
      ${glowAt(600, 420, 620, 380, 'gB')}
      ${sparkles(120, W, 900, rand, [C.white, C.gold, C.pink])}
      ${text(C.gold, 'filter="url(#blur)" opacity=".8"')}
      ${text('url(#gold)', `stroke="#fff3d6" stroke-width="5"`)}
      ${text('url(#bulbs)', 'opacity=".85"')}
      <rect x="0" y="640" width="${W}" height="${H - 640}" fill="#150a17"/>
      ${glowAt(600, 650, 520, 60, 'gA')}
      ${person(555, 900, 1.65, C.ink, { pose: 'stand', dress: true })}
      ${person(650, 900, 1.7, C.ink, { pose: 'one' })}`;
    return doc(W, H, 'Illustration of illuminated Mr. & Mrs. marquee letters', p, body, extra);
  },
  'experiences/sparks-effect.svg': () => {
    const rand = rng(101);
    const p = { top: '#07040d', bottom: '#2a1020', a: C.orange, b: C.gold, c: C.magenta };
    const floor = 760;
    const fountain = (x) => {
      let s = '';
      for (let i = 0; i < 70; i++) {
        const angle = (rand() - 0.5) * 0.7;
        const len = 180 + rand() * 480;
        const x2 = x + Math.sin(angle) * len;
        const y2 = floor - 20 - Math.cos(angle) * len;
        const color = [C.gold, C.white, C.orange][i % 3];
        s += `<line x1="${x}" y1="${floor - 20}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${color}" stroke-width="${r1(1 + rand() * 2)}" stroke-linecap="round" opacity="${r1(0.25 + rand() * 0.5)}"/>`;
        s += `<circle cx="${r1(x2)}" cy="${r1(y2)}" r="${r1(1.5 + rand() * 3)}" fill="${color}"/>`;
      }
      return `${glowAt(x, floor - 40, 200, 260, 'gA')}<g filter="url(#soft)">${s}</g>${s}<rect x="${x - 34}" y="${floor - 22}" width="68" height="40" rx="6" fill="#1b1022" stroke="${C.gold}" stroke-width="2"/>`;
    };
    const body = `
      ${glowAt(600, 420, 600, 400, 'gB')}
      ${sparkles(60, W, 600, rand, [C.gold, C.white])}
      <rect x="0" y="${floor}" width="${W}" height="${H - floor}" fill="#120914"/>
      ${fountain(260)}${fountain(940)}
      ${glowAt(600, floor, 320, 50, 'gB')}
      ${person(560, floor + 10, 1.6, C.ink, { pose: 'stand', dress: true })}
      ${person(650, floor + 10, 1.65, C.ink, { pose: 'up' })}`;
    return doc(W, H, 'Illustration of a sparks effect around a couple on the dance floor', p, body);
  },
};

for (const [file, draw] of Object.entries(scenes)) {
  const out = join(root, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, draw());
  console.log('wrote', file);
}
