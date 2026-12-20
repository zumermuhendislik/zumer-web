import { useEffect } from 'react';
import { SITE, abs } from './site';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Bir sayfanın head verisini düz bir nesne olarak üretir (hem tarayıcı hem prerender kullanır). */
export function buildSeo({ title, description = '', path = '/', image, type = 'website', noindex = false, schema = [] }) {
  const fullTitle = title || `${SITE.name} | Mühendislik ve Taahhüt`;
  const img = image ? (image.startsWith('http') ? image : abs(image)) : SITE.defaultImage;
  return {
    title: fullTitle,
    canonical: abs(path),
    meta: [
      ['name', 'description', description],
      ['name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
      ['property', 'og:title', fullTitle],
      ['property', 'og:description', description],
      ['property', 'og:type', type],
      ['property', 'og:url', abs(path)],
      ['property', 'og:image', img],
      ['property', 'og:locale', SITE.locale],
      ['property', 'og:site_name', SITE.name],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', fullTitle],
      ['name', 'twitter:description', description],
      ['name', 'twitter:image', img],
    ],
    schemas: schema.map((obj) => ({ '@context': 'https://schema.org', ...obj })),
  };
}

function applySeo(seo) {
  document.title = seo.title;
  seo.meta.forEach(([attr, key, content]) => setMeta(attr, key, content));
  setLink('canonical', seo.canonical);
  document.head.querySelectorAll('script[data-seo]').forEach((n) => n.remove());
  seo.schemas.forEach((obj) => {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.setAttribute('data-seo', '1');
    s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  });
}

/**
 * Sayfa başına başlık, açıklama, canonical, Open Graph ve JSON-LD yönetir.
 * Sunucu tarafı üretimde (prerender) sonuç globalThis.__SEO__ içine yazılır.
 */
export function useSeo(opts) {
  const seo = buildSeo(opts);
  const key = JSON.stringify(seo);
  if (typeof document === 'undefined') {
    globalThis.__SEO__ = seo;
  }
  useEffect(() => {
    if (typeof document !== 'undefined') applySeo(JSON.parse(key));
  }, [key]);
}

export const breadcrumbSchema = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const faqSchema = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
