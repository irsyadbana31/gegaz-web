# GEGAZ Karting

Vite builds the five public routes and a themed 404 page with a shared layout and bundles the site controls without a framework runtime.

Run from this directory with Node 22.23 or Node 24.

```sh
npm ci
npm run build
npm run check
npm run preview
```

Cloudflare Pages settings are root `site`, build command `npm run build && npm run check`, output `dist`. The files use extensionless navigation. Preview the production build locally before release.

Edit the header, dialog, footer and metadata template in `layout.html`. Each route contains Indonesian markup followed by the corresponding ID and EN strings. Keep translation keys aligned. Shared strings, WhatsApp messages and the fleet estimator live in `main.js`. The entrance, counters, logo strip and scroll effects are in `motion.js`. The five factory frames and photo dialog use `reel.js`.

The build prepares a temporary `.pages/` directory from referenced WebPs in `public/images` and local Fontsource dependencies. Restart the dev server after adding media. Only the contents of `dist/` are release assets.

The build copies the shared social cover and Cloudflare header rules from `public/`. Use a new URL for replacement assets under `/fonts/`, `/images/` and `/assets/` because browsers can cache them for one year.

Home uses two mobile AVIF crops generated from the approved chassis WebP. At widths up to 639 px, the 4∶5 crop follows the photo's 78% horizontal position. The 40 px of vertical parallax overscan cancels the 32 px of horizontal gutters at this ratio, so the source needs one viewport width plus 5% for the entrance zoom. Keep the preload and picture candidates identical. Larger screens and browsers without AVIF support use the original WebP sources.
