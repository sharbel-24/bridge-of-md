# Bridge of Minds — Option D "Fluid" single-page template

Open `index.html` through a local server (e.g. `npx serve .`).

- `scss/main.scss` — source styles; brand tokens at the top ($blue #1e3fe1, $black, $white, $grey #f4f4f4).
- `css/main.css` — compiled. Recompile with Dart Sass or `python3 tools/scssc.py scss/main.scss css/main.css`.
- `js/main.js` — all interactions (GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13, Three.js r128 from CDN). Content arrays are at the top.
- `media/` — original chrome renders made for this mock-up. Regenerate or restyle with `python3 tools/render.py <scene> <out> [--video secs] [--w W --h H]` (needs numpy, Pillow, ffmpeg).
- Case-study copy, service descriptions and the contact form are placeholders.
