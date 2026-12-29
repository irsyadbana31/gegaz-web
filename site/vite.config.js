import { defineConfig } from 'vite';
import { readFileSync, mkdirSync, copyFileSync, writeFileSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp';

const pages = ['index', 'products', 'business-package', 'factory', 'contact'];
const origin = 'https://gegazgokart.com';
const output = '.pages';
const read = file => readFileSync(file, 'utf8');
const route = page => page === 'index' ? '/' : '/' + page;

// Keep the full source photo collection outside the distribution.
async function prepareMedia(source) {
  rmSync(output, { recursive: true, force: true });
  mkdirSync(output + '/fonts', { recursive: true });
  for (const [family, weights] of [
    ['@fontsource/chakra-petch', [600, 700]],
    ['@fontsource-variable/plus-jakarta-sans', ['wght']]
  ]) {
    const base = 'node_modules/' + family;
    const name = family.split('/')[1];
    copyFileSync(base + '/LICENSE', output + '/fonts/' + name + '-OFL.txt');
    for (const weight of weights) {
      const file = name + '-latin-' + weight + '-normal.woff2';
      copyFileSync(base + '/files/' + file, output + '/fonts/' + file);
    }
  }
  const sets = new Map();
  const images = new Set([...source.matchAll(/(?:src|href|srcset)="(\/images\/[^"]+\.webp)"/g)].map(m => m[1]));
  for (const url of images) {
    if (!/^\/images\/(hero|factory|chassis-parts|shipping|circuit|logo|clients)\/[\w.-]+\.webp$/.test(url)
      || /\/(3419|4114)-|Logo_Master/.test(url)) throw Error('Unapproved image ' + url);
    const input = 'public' + url;
    mkdirSync(dirname(output + url), { recursive: true });
    copyFileSync(input, output + url);
    const { width } = await sharp(input).metadata();
    const sizes = url.includes('/logo/') ? [220, 440] : [400, 800, 1280];
    const candidates = [];
    for (const w of sizes.filter(w => w < width)) {
      const variant = url.replace('.webp', '-' + w + '.webp');
      await sharp(input).resize(w).webp({ quality: 82 }).toFile(output + variant);
      candidates.push(variant + ' ' + w + 'w');
    }
    sets.set(url, [...candidates, url + ' ' + width + 'w'].join(', '));
  }

  // Keep favicon webp available in dist even when small chrome uses the SVG wordmark.
  const favicon = '/images/logo/GEGAZ_KART_Logo_transparent.webp';
  if (!images.has(favicon)) {
    mkdirSync(dirname(output + favicon), { recursive: true });
    copyFileSync('public' + favicon, output + favicon);
  }

  // Mobile 4:3 hero crop from the track-ready rental kart fleet photo focused on Kart #08 and lineup.
  const hero = '/images/circuit/157-20230305_111224.webp';
  const photo = sharp('public' + hero);
  const { width, height } = await photo.metadata();
  const cropWidth = Math.round(height * 4 / 3);
  const mobileCrop = photo.extract({
    left: Math.min(width - cropWidth, Math.round((width - cropWidth) * 0.14)),
    top: 0,
    width: cropWidth,
    height
  });
  for (const w of [500, 820]) {
    const suffix = w === 820 ? '-mobile.avif' : '-mobile-500.avif';
    await mobileCrop.clone().resize(w).avif({ quality: 58, effort: 6 })
      .toFile(output + hero.replace('.webp', suffix));
  }
  return sets;
}

export default defineConfig(async ({ isPreview }) => {
  if (isPreview) return { appType: "mpa", publicDir: false };
  const input = [...pages, '404'].map(page => page + '.html');
  const readLayout = () => read('layout.html');
  const sets = await prepareMedia([readLayout(), ...input.map(read)].join('\n'));
  for (const file of ['_headers', 'og-cover.jpg']) {
    copyFileSync('public/' + file, output + '/' + file);
  }
  writeFileSync(output + '/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
  writeFileSync(output + '/sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages.map(p => '<url><loc>' + origin + route(p) + '</loc></url>').join('') + '</urlset>');
  return {
    publicDir: output,
    appType: 'mpa',
    build: { rollupOptions: { input } },
    plugins: [{
      // Vite recreates module tags. Keep the saved language in the first paint.
      name: 'gegaz-first-paint',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler: html => html.replace('<script type="module" crossorigin', '<script type="module" blocking="render" crossorigin')
      }
    }, {
      name: 'gegaz-pages',
      transformIndexHtml: {
        order: 'pre',
        handler(content, ctx) {
          const page = ctx.filename.split('/').pop().replace(/\.html$/, '');
          const path = route(page);
          const [metadata, body] = content.split('<!-- content -->');
          if (!body) throw Error('Missing content for ' + page);
          const title = metadata.match(/<title>(.*?)<\/title>/)[1];
          const desc = metadata.match(/name="description" content="([^"]+)"/)[1];
          return readLayout()
            .replace('{{page}}', page)
            .replace('<!-- metadata -->', metadata.trim())
            .replace('<!-- content -->', body.trim())
            .replaceAll('{{url}}', origin + path)
            .replaceAll('{{image}}', origin + '/og-cover.jpg')
            .replace('{{title}}', title)
            .replace('{{description}}', desc)
            .replace('id="produk-trigger"', 'id="produk-trigger" data-active="' + (page === 'products') + '"')
            .replaceAll('href="' + path + '"', 'href="' + path + '" aria-current="page"')
            .replace(/<img\b[^>]*?src="(\/images\/[^"]+)"/g, (tag, url) => {
              if (!sets.has(url)) throw Error('Restart Vite to prepare ' + url);
              return tag + ' srcset="' + sets.get(url) + '"';
            });
        }
      }
    }]
  };
});
