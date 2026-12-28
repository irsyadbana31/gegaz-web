# GEGAZ Karting

Vite builds the five HTML entry points with a shared layout and bundles the site controls without a framework runtime.

Run from this directory with Node 22.23 or Node 24.

```sh
npm ci
npm run build
npm run check
npm run preview
```

Cloudflare Pages settings are root `site`, build command `npm run build && npm run check`, output `dist`. The files use extensionless navigation. Preview the production build locally before release.

Edit the header, dialog, footer and metadata template in `layout.html`. Each route contains Indonesian markup followed by the corresponding ID and EN strings. Keep translation keys aligned. Shared strings, WhatsApp messages and interactions live in `main.js`.

The build prepares a temporary `.pages/` directory from referenced WebPs in `public/images` and local Fontsource dependencies. Restart the dev server after adding media. Only the contents of `dist/` are release assets.
