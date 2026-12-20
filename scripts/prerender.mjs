// Build sonrası: her rota için statik HTML üretir ve sitemap.xml yazar.
// Kullanım: npm run build  (vite build -> vite build --ssr -> bu script)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const { render } = await import(pathToFileURL(ssrEntry).href);
const { SERVICES } = await import(pathToFileURL(path.join(root, 'src/data/services.js')).href);
const { BLOG_POSTS } = await import(pathToFileURL(path.join(root, 'src/data/blog.js')).href);

const { REGIONS } = await import(pathToFileURL(path.join(root, 'src/data/regions.js')).href);

const SITE_URL = 'https://zumermuhendislik.com';

// [rota, sitemap önceliği, sıklık]
const ROUTES = [
  ['/', 1.0, 'weekly'],
  ['/hizmetler', 0.9, 'monthly'],
  ...SERVICES.map((s) => [`/hizmetler/${s.slug}`, 0.8, 'monthly']),
  ['/hizmet-bolgeleri', 0.7, 'monthly'],
  ...REGIONS.filter((r) => r.page).map((r) => [`/hizmet-bolgeleri/${r.slug}`, 0.8, 'monthly']),
  ['/projeler', 0.8, 'monthly'],
  ['/kurumsal', 0.6, 'yearly'],
  ['/blog', 0.7, 'weekly'],
  ...BLOG_POSTS.map((p) => [`/blog/${p.id}`, 0.7, 'monthly']),
  ['/kariyer', 0.4, 'monthly'],
  ['/iletisim', 0.8, 'yearly'],
  ['/gizlilik', 0.2, 'yearly'],
  ['/cerezler', 0.2, 'yearly'],
  ['/kullanim-kosullari', 0.2, 'yearly'],
  ['/kvkk', 0.2, 'yearly'],
];

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function headFor(seo) {
  const lines = [
    `<title>${esc(seo.title)}</title>`,
    ...seo.meta.map(([attr, key, content]) => `<meta ${attr}="${key}" content="${esc(content)}" />`),
    `<link rel="canonical" href="${esc(seo.canonical)}" />`,
    ...seo.schemas.map(
      (o) => `<script type="application/ld+json" data-seo="1">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`,
    ),
  ];
  return lines.join('\n    ');
}

// Şablondaki varsayılan başlık/meta etiketlerini temizle; sayfaya özel olanlar eklenecek.
const stripped = template
  .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
  .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
  .replace(/<meta\s+name="robots"[^>]*>\s*/gi, '')
  .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '')
  .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');

function writePage(route, html, seo) {
  const out = stripped
    .replace('</head>', `    ${headFor(seo)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const file =
    route === '/'
      ? path.join(dist, 'index.html')
      : route === '/404'
        ? path.join(dist, '404.html')
        : path.join(dist, route.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
}

let count = 0;
for (const [route] of ROUTES) {
  const { html, seo } = render(route);
  if (!seo) throw new Error(`SEO verisi üretilemedi: ${route}`);
  writePage(route, html, seo);
  count++;
}

// 404 sayfası
{
  const { html, seo } = render('/404');
  writePage('/404', html, seo);
}

// sitemap.xml (yasal sayfalar dahil, hepsi gerçek URL)
const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map(
  ([r, pr, freq]) =>
    `  <url>\n    <loc>${SITE_URL}${r === '/' ? '/' : r + '/'}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pr.toFixed(1)}</priority>\n  </url>`,
).join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`✓ ${count} sayfa prerender edildi + 404.html + sitemap.xml`);
