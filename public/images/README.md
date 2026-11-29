# Site images

All pictures on the site live in this folder. The `.webp` files are real DJ Kalimba photos, prints and
video stills. The `.svg` files are **illustrated placeholders** (drawn by `scripts/make-placeholders.mjs`),
not photos of real events. Videos live in `public/videos/`.

| Folder | What it's for | Used in |
|---|---|---|
| `hero/` | Big homepage photo (DJ Kalimba at the booth) | `src/components/Hero.astro` |
| `logo/` | DJ Kalimba logo (header, footer, DJ section, link previews) | `src/components/Logo.astro`, `DjSection.astro`, `BaseLayout.astro` |
| `photo-booths/` | One picture per booth, plus video still frames | `src/data/services.ts` → `photoBooths` |
| `experiences/` | Dancing on the Clouds, Sparks, XV and Mr. & Mrs. letters | `src/data/services.ts` → `experiences` |
| `prints/` | Photo booth prints (2x6 strips, 4x6 prints) | `src/data/prints.ts` |
| `backgrounds/` | Photo booth background choices (50+ supported) | `src/data/backgrounds.ts` |

## Swapping in a real photo

1. Save your photo here with a descriptive name, e.g. `photo-booths/360-photo-booth.jpg`.
   Landscape 4:3 works best for cards (1600×1200 or larger); the hero works best at 1920×1080.
   Use `.jpg` or `.webp` and keep files under about 400 KB so the site stays fast.
2. Update the path where it's used (table above), e.g. change
   `/images/photo-booths/360-photo-booth.svg` to `/images/photo-booths/360-photo-booth.jpg`.
3. Update the `alt` text to describe the real photo.

## Adding videos

Videos play muted, on a loop, and only while on screen. Shrink phone videos first with FFmpeg
(this keeps the centered 3:4 part of a vertical 1080×1920 clip, keeps 14 seconds and drops the sound).
The site shows clips whole and centered, with a blurred copy filling the sides:

```sh
ffmpeg -i input.mp4 -t 14 -an -vf "crop=1080:1440:0:240,scale=540:720" -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart public/videos/my-clip.mp4
ffmpeg -ss 1 -i input.mp4 -frames:v 1 -vf "crop=1080:1440:0:240,scale=600:800" -c:v libwebp -quality 78 public/images/photo-booths/my-clip.webp
```

Each clip comes out at about 1–2 MB. MP4 is used instead of GIF because a GIF of the same clip is
several times larger and lower quality.

> Running `npm run images:placeholders` rewrites the placeholder files listed above. Give real
> photos different names (or a different extension) so they are never overwritten.
