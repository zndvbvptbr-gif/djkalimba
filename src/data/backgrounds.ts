// Photo booth background selection, shown on the Photo Booths page on a revolving ring.
// Any number of backgrounds works (50+ is fine: images load only as visitors scroll to them).
// To publish your real backgrounds:
//   1. Save each background in public/images/backgrounds/ (square images work best, about 640x640).
//   2. Add one line per background to the list below:
//      { name: 'Gold Sequin', nameEs: 'Lentejuela Dorada', src: '/images/backgrounds/gold-sequin.jpg' },

export interface Background {
  name: string;
  /** Spanish name; falls back to `name` when missing. */
  nameEs?: string;
  src: string;
  sample?: boolean;
}

// Names match the labels printed on each design. The site shows them in a random order on every visit.
export const backgrounds: Background[] = [
  { name: 'Floral Vibes', src: '/images/backgrounds/floral-vibes.webp' },
  { name: 'Glamour Garden', src: '/images/backgrounds/glamour-garden.webp' },
  { name: 'White Cushion', src: '/images/backgrounds/white-cushion.webp' },
  { name: 'Golden Hour', src: '/images/backgrounds/golden-hour.webp' },
  { name: 'Silver Sequin', src: '/images/backgrounds/silver-sequin.webp' },
  { name: 'Pretty in Pink', src: '/images/backgrounds/pretty-in-pink.webp' },
  { name: 'Pink Bokeh Sparkle', src: '/images/backgrounds/pink-bokeh-sparkle.webp' },
  { name: 'Gold Sequin', src: '/images/backgrounds/gold-sequin.webp' },
  { name: 'Black & Gold Geometric', src: '/images/backgrounds/black-and-gold-geometric.webp' },
  { name: 'Rustic Brick & Hanging Lights', src: '/images/backgrounds/rustic-brick-and-hanging-lights.webp' },
  { name: 'Golden Bokeh', src: '/images/backgrounds/golden-bokeh.webp' },
  { name: 'Neon Galaxy Triangles', src: '/images/backgrounds/neon-galaxy-triangles.webp' },
  { name: 'Rose Gold Glitter', src: '/images/backgrounds/rose-gold-glitter.webp' },
  { name: 'Pink & Gold Marble', src: '/images/backgrounds/pink-and-gold-marble.webp' },
  { name: 'Pastel Watercolor', src: '/images/backgrounds/pastel-watercolor.webp' },
  { name: 'Pink & Purple String Lights', src: '/images/backgrounds/pink-and-purple-string-lights.webp' },
  { name: 'Silver Bokeh', src: '/images/backgrounds/silver-bokeh.webp' },
  { name: 'Classic Red Brick Wall', src: '/images/backgrounds/classic-red-brick-wall.webp' },
  { name: 'Love Forever Rustic Wood', src: '/images/backgrounds/love-forever-rustic-wood.webp' },
  { name: 'Pink Rose Brick Wall', src: '/images/backgrounds/pink-rose-brick-wall.webp' },
  { name: 'Rustic Garden Lights', src: '/images/backgrounds/rustic-garden-lights.webp' },
  { name: 'White & Gold Geometric', src: '/images/backgrounds/white-and-gold-geometric.webp' },
  { name: 'Blue & White Rustic Wood', src: '/images/backgrounds/blue-and-white-rustic-wood.webp' },
  { name: 'Rustic String Lights', src: '/images/backgrounds/rustic-string-lights.webp' },
  { name: 'Hanging Edison Lights', src: '/images/backgrounds/hanging-edison-lights.webp' },
  { name: 'Color Pop Geometric', src: '/images/backgrounds/color-pop-geometric.webp' },
  { name: 'VIP Paparazzi Red Carpet', src: '/images/backgrounds/vip-paparazzi-red-carpet.webp' },
];
