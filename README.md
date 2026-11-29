# DJKalimba.com

Website for **DJ Kalimba** — DJ entertainment, photo booths and special event experiences in
Los Angeles, California, and surrounding areas. Built with [Astro](https://astro.build) as a fast,
static, search-engine-friendly site.

## Run it locally

Requires [Node.js](https://nodejs.org) 22.23 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
```

```bash
npm run build      # production site in dist/
npm run preview    # serve the built site
```

## Pages

| URL | Page |
|---|---|
| `/` | Homepage: hero, then three tabs (DJ / Photo Booths / Experiences, in `src/scripts/tabs.ts`), Instagram, booking |
| `/dj-services` | DJ entertainment and event types |
| `/photo-booths` | 360° Aerial Photo Booth, glass floor, dome add-on, selfie and inflatable booths, prints, background selection |
| `/experiences` | Dancing on the Clouds, Sparks effect, XV and Mr. & Mrs. marquee letters |
| `/quote` | Request-a-quote form and contact details |
| `/privacy` | Privacy policy (text in `src/data/privacy.ts`), linked at the bottom of every page |

Every page also exists in Spanish under `/es/` (for example `/es/quote`). The globe switcher in
the header moves between the two versions of the same page.

## Where to edit things

The site is bilingual: each piece of text has an English (`en`) and a Spanish (`es`) version, so
update both when you change wording.

- **Headings, buttons, form labels and other page text:** `src/i18n.ts`
- **Phone, email, Instagram, service area, menu:** `src/data/site.ts`
- **Event types, booths, experiences, quote form options:** `src/data/services.ts`
- **Photo booth backgrounds:** `src/data/backgrounds.ts` (sample tiles: replace before publishing)
- **Photo booth prints:** `src/data/prints.ts`
- **Colors, fonts, spacing:** `src/styles/global.css` (variables at the top)

## Look and motion

- **Colors and fonts:** set once at the top of `src/styles/global.css` (warm black, ivory and champagne gold;
  Cormorant Garamond for headings, Jost for text).
- **Animation:** `src/scripts/motion.ts` uses [GSAP](https://gsap.com) for the hero entrance, scroll reveals,
  parallax and the header that tucks away, and [Lenis](https://lenis.darkroom.engineering) for smooth
  mouse-wheel scrolling. Visitors whose device asks for reduced motion get no animation.

## Quote form

Quote requests and DJ Chat messages are sent through Formspree (form `xppdeovr`) and arrive at
DJKalimba@icloud.com. The form address lives in `src/data/site.ts` (`formEndpoint`); if it is emptied,
submitting opens the visitor's email app with the request filled in instead. Formspree's free plan
covers 50 submissions a month.

## Images

The logo, the video clips (`public/videos/`), their stills and the prints are real DJ Kalimba media.
The browser icons (`public/favicon.png`, `public/apple-touch-icon.png`) are made from the logo.
The other pictures are illustrated placeholders, not photos of real events. See
`public/images/README.md` for how to replace them and how to compress new videos.

## Deploying

`npm run build` produces a static site in `dist/` that can be hosted on Netlify, Vercel,
Cloudflare Pages or GitHub Pages. Point the DJKalimba.com domain at the host.
