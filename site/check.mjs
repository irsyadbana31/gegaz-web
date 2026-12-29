import sharp from "sharp";
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8');
const paths = ['/', '/products', '/business-package', '/factory', '/contact'];
const pages = new Map(paths.map(path => [path, read('dist' + (path === '/' ? '/index' : path) + '.html')]));
const origin = 'https://gegazgokart.com';
const files = readdirSync('dist', { recursive: true });
assert.equal(files.filter(file => file.endsWith('.html')).length, 6);
assert(!files.some(file => /optional-racing|\/(3419|4114)-|Logo_Master/.test(file)));
const shared = read('main.js').split('const SHARED_COPY = ')[1].split('};')[0];
const languages = text => text.split(/\ben: \{/);

for (const [path, html] of pages) {
  assert.match(html, /<script type="module" blocking="render"/, path + ' translated first paint');
  assert.match(html, /class="scroll-rail" aria-hidden="true"/);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  assert(html.includes('<link rel="canonical" href="' + origin + path + '">'));
  for (const tag of ['title', 'description', 'url', 'image']) {
    assert(html.includes('property="og:' + tag + '" content="'), path + ' OG ' + tag);
  }
  const image = html.match(/property="og:image" content="([^"]+)"/)[1];
  assert.equal(image, origin + "/og-cover.jpg");
  assert(html.includes('name="twitter:image" content="' + image + '"'));
  assert(existsSync('dist' + new URL(image).pathname), image);
  assert.doesNotMatch(html, /Terkonfirmasi owner|Owner.confirmed|#(?:3139|3178|2541|1901|1902)|19\x399|\u2014|\u2013|\u2019|band-dark|brand-wordmark/i, path + ' forbidden token');
  const mainHtml = html.split('<main')[1].split('</main>')[0];
  const photoStems = [...mainHtml.matchAll(/<img\b[^>]*?src="\/images\/(?!logo\/|clients\/)[^"]*\/(\d+)-[^"]+\.webp"/g)].map(m => m[1]);
  assert.equal(new Set(photoStems).size, photoStems.length, path + ' duplicate image stems: ' + photoStems.join(','));
  const copy = languages(html.split('window.GEGAZ_PAGE_COPY = ')[1]);
  const keys = [...html.matchAll(/data-i18n(?:-[a-z]+)?="(\w+)"/g)].map(m => m[1]);
  for (const i of [0, 1]) {
    const dictionary = languages(shared)[i] + '\n' + copy[i];
    for (const key of keys) {
      assert(new RegExp('\\b' + key + ':\\s*"[^"]+').test(dictionary), path + ' translation ' + key);
    }
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    for (const attr of ['width', 'height', 'srcset', 'sizes', 'alt']) assert(tag.includes(attr + '="'), tag);
    for (const [file] of tag.matchAll(/\/images\/[^ ,"\n]+\.webp/g)) assert(existsSync('dist' + file), file);
  }
  const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
  for (const link of links) {
    const url = new URL(link, origin + path);
    if (url.origin === origin) {
      if (url.pathname.startsWith('/images/')) {
        assert(existsSync('dist' + url.pathname) && html.includes('src="' + url.pathname + '"'), link);
        continue;
      }
      assert(pages.has(url.pathname), link);
      if (url.hash) assert(pages.get(url.pathname).includes('id="' + url.hash.slice(1) + '"'), link);
    } else if (url.hostname === 'wa.me') assert.equal(url.pathname, '/6281511977397');
    else assert(['tel:+6281511977397', 'mailto:icad.albanna@gegazgokart.com',
      'mailto:antok.suryanto@gmail.com', 'https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac',
      'https://www.instagram.com/gegazkarting/', 'https://www.youtube.com/@gegazkarting2753',
      'https://www.facebook.com/gegazmanufactura/'].includes(link), link);
  }
  console.log(path, new Set(keys).size, 'translation keys,', links.length, 'links checked');
}
const products = pages.get('/products');
assert.equal(products.match(/class="spec-table /g)?.length, 4);
assert.equal(products.match(/data-i18n="thStatus"/g)?.length, 1, 'Only table 01 keeps Note column');
assert.equal(products.match(/data-i18n="stConf"/g)?.length || 0, 0);
assert.equal(products.match(/data-i18n="stEst"/g)?.length, 2);
const iconSizes = {
  'favicon-32x32.png': 32, 'favicon-48x48.png': 48,
  'apple-touch-icon.png': 180, 'icon-192.png': 192, 'icon-512.png': 512
};
for (const [file, size] of Object.entries(iconSizes)) {
  const { format, width, height } = await sharp('dist/' + file).metadata();
  assert.deepEqual([format, width, height], ['png', size, size], file);
}
const ico = readFileSync('dist/favicon.ico');
assert.equal(ico.readUInt16LE(4), 3);
for (const [i, size] of [16, 32, 48].entries()) {
  const entry = 6 + i * 16;
  assert.deepEqual([ico[entry], ico[entry + 1]], [size, size], 'favicon.ico frame');
}
const manifest = JSON.parse(read('dist/site.webmanifest'));
assert.deepEqual(manifest.icons.map(icon => icon.src), ['/icon-192.png', '/icon-512.png']);
for (const [path, html] of pages) {
  for (const file of ['favicon.ico', 'favicon-32x32.png', 'favicon-48x48.png', 'apple-touch-icon.png', 'site.webmanifest']) {
    assert(html.includes('href="/' + file + '"'), path + ' missing ' + file);
  }
}
const cover = await sharp('dist/og-cover.jpg').metadata();
assert.deepEqual([cover.format, cover.width, cover.height], ['jpeg', 1200, 630]);
assert.equal(read('dist/_headers'), read('public/_headers'));
assert(read('dist/_headers').includes('Permissions-Policy:'));
assert(!read('dist/sitemap.xml').includes('/404'));
const missing = read('dist/404.html');
assert.match(missing, /name="robots" content="noindex"/);
assert.match(missing, /404 \/ BATAS LINTASAN/);
assert.match(missing, /404 \/ TRACK LIMITS/);
for (const path of ['/', '/products']) assert(missing.split('<main')[1].split('</main>')[0].includes('href="' + path + '"'));
const home = pages.get('/');
const hero = home.match(/<img[^>]*src="\/images\/circuit\/157-20230305_111224.webp"[^>]*>/)[0];
assert(hero.includes('loading="eager"') && hero.includes('fetchpriority="high"'));
assert.equal(home.match(/data-story-scene="/g)?.length, 5, 'Home Build Story 5 scenes');
assert.match(home, /id="story-step-1"[\s\S]*?loading="eager"[\s\S]*?decoding="sync"/, 'Build Story scene 01 eager + sync');
for (const m of home.matchAll(/<span[^>]*class="tele-val[^"]*"[^>]*>/g)) assert(m[0].includes('data-no-count'), 'tele-val no count-up');
assert.match(home, /class="case-big-num[^"]*"[^>]*data-no-count/, 'case-big-num no count-up');
assert.doesNotMatch(read('theme.css'), /100vh|band-dark/, 'No 100vh or band-dark in theme.css');
assert.match(read('theme.css'), /\.ui-icon\[hidden\]\s*\{\s*display:\s*none\s*!important;/, 'hidden overrides ui-icon');
assert.match(read('theme.css'), /min-width:\s*1024px\)\s*and\s*\(orientation:\s*landscape\)\s*and\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)/, 'strict cinema query');
assert.match(home, /id="site-preloader"/, 'Session preloader present');
assert.match(home, /id="hero-webgl-canvas"/, 'WebGL hero canvas present');
assert.match(home, /data-kinetic-track/, 'Kinetic ribbon present');
assert.match(home, /class="manifesto-list"/, 'Borderless manifesto present');
assert.match(home, /id="arsitektur-kart"/, '3D Kart Architecture section present');
assert.match(home, /id="kart3d-canvas"/, '3D Kart canvas present');
assert.equal(home.match(/data-kart3d-chapter="/g)?.length, 4, '4 3D architecture chapters');
assert(existsSync('dist/models/gegaz-kart.glb'), 'gegaz-kart.glb bundled');
assert(readFileSync('dist/models/gegaz-kart.glb').length <= 3 * 1024 * 1024, 'gegaz-kart.glb <= 3 MB');
assert(existsSync('dist/images/models/gegaz-kart-fallback.webp'), 'gegaz-kart-fallback.webp bundled');
assert.match(home, /data-garage/, 'Interactive Garage present');
assert.match(home, /id="motorsport-cursor"/, 'Custom motorsport cursor present');
assert.match(home, /id="page-shutter"/, 'Page shutter present');
assert.match(home, /g2Tag:\s*"[^"]+"/, 'Garage model 3 tag translated');
assert.doesNotMatch(pages.get('/factory'), /heritage-crest/, 'No floating crest in /factory');
assert.match(pages.get('/factory'), /data-pullback-frame/, 'Factory pull-back showcase');
assert.match(pages.get('/factory'), /3431-IMG_3234\.webp"[^>]*loading="eager"/, 'Factory pullback 3431 eager');
assert.match(pages.get('/factory'), /3353-IMG_7422\.webp"[^>]*loading="eager"/, 'Factory pullback 3353 eager');
assert.match(pages.get('/products'), /data-rim-compare/, 'Products wheel rim wipe');
// The browser must preload precisely the candidate that picture will select.
const preload = home.match(/<link [^>]*as="image"[^>]*>/)[0];
const mobileSrc = home.match(/<source [^>]*type="image\/avif"[^>]*>/)[0];
const attr = (tag, key) => tag.match(new RegExp(' ' + key + '="([^"]+)"'))[1];
assert.equal(attr(preload, 'media'), attr(mobileSrc, 'media'));
assert.equal(attr(preload, 'imagesizes'), attr(mobileSrc, 'sizes'));
assert.equal(attr(preload, 'imagesrcset'), attr(mobileSrc, 'srcset'));
for (const candidate of attr(mobileSrc, 'srcset').split(', ')) {
  const [file, descriptor] = candidate.split(' ');
  const { width, height } = await sharp('dist' + file).metadata();
  assert.equal(width + 'w', descriptor);
  assert(Math.abs(width / height - 4 / 3) < 0.02, '4:3 mobile crop expected');
  assert(readFileSync('dist' + file).length < readFileSync('dist' + attr(hero, 'src')).length);
}
const clients = [...home.matchAll(/<img[^>]*src="(\/images\/clients\/[^"]+.webp)"[^>]*>/g)];
assert.equal(new Set(clients.map(m => m[1])).size, 6);
for (const [tag, file] of clients) {
  const { format, width, height } = await sharp('dist' + file).metadata();
  assert.equal(format, 'webp');
  assert(Math.max(width, height) <= 600 && /alt="[^"]+"/.test(tag));
}
assert.doesNotMatch(home, /Lihat Detail/i);
const reel = pages.get('/factory').split('id="reel"')[1].split('</div>')[0];
assert.equal(reel.match(/aria-haspopup="dialog"/g)?.length, 5);
assert.match(pages.get('/business-package'), /id="fleet" type="range" min="10" max="50" step="5" value="10"/);
