# Zümer Mühendislik web sitesi

React + Vite + Tailwind. Her sayfa build sırasında **statik HTML** olarak üretilir (arama motorları içeriği doğrudan görür), tarayıcıda ise React devralır.

## Komutlar
- `npm run dev` — geliştirme sunucusu
- `npm run build` — üretim derlemesi: `dist/` içinde her rota için `index.html` + `sitemap.xml` + `404.html`
- `npm run preview` — derlenmiş siteyi yerelde dene

## Yeni içerik eklemek
- **Hizmet:** `src/data/services.js` dosyasına bir kayıt ekleyin → `/hizmetler/<slug>` sayfası, sitemap ve footer bağlantısı otomatik oluşur.
- **Blog yazısı:** `src/data/blog.js` dosyasına kayıt ekleyin → `/blog/<id>` sayfası ve sitemap otomatik oluşur.
- **Proje:** `src/data/projects.js`
- Yeni bir sayfa türü eklerseniz `scripts/prerender.mjs` içindeki `ROUTES` listesine de ekleyin.

## SEO
Her sayfanın başlığı, açıklaması, canonical adresi ve JSON-LD verisi `useSeo(...)` ile sayfa dosyasında tanımlanır (`src/seo/`).
Yayın sunucusu için `nginx.conf` kullanılır (SPA fallback yoktur; bilinmeyen adres 404 döner).
