import React from 'react';
import { useParams } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blog';
import { SERVICES } from '../data/services';
import { useSeo, breadcrumbSchema } from '../seo/useSeo';
import { SITE, abs, trDateToIso } from '../seo/site';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.id === slug);
  const path = `/blog/${slug}`;
  const iso = post ? trDateToIso(post.date) : undefined;

  useSeo(
    post
      ? {
          title: `${post.title} | Zümer Mühendislik`,
          description: post.excerpt,
          path,
          image: post.image,
          type: 'article',
          schema: [
            {
              '@type': 'Article',
              headline: post.title,
              description: post.excerpt,
              image: abs(post.image),
              datePublished: iso,
              dateModified: iso,
              mainEntityOfPage: abs(path),
              author: { '@type': 'Organization', name: SITE.name },
              publisher: {
                '@type': 'Organization',
                name: SITE.name,
                logo: { '@type': 'ImageObject', url: SITE.logo },
              },
            },
            breadcrumbSchema([
              { name: 'Ana Sayfa', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: post.title, path },
            ]),
          ],
        }
      : { title: 'Yazı Bulunamadı | Zümer Mühendislik', description: '', path, noindex: true }
  );

  if (!post) return <NotFound />;

  const relatedServices = SERVICES.filter((s) => s.relatedBlog === post.id);
  const others = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="w-full bg-background">
      <header className="relative w-full bg-primary pt-[120px] pb-12 md:pb-16">
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-margin-mobile md:px-0">
          <nav aria-label="Sayfa yolu" className="text-xs md:text-sm text-on-primary/75 mb-5 flex flex-wrap items-center gap-2">
            <a href="/" className="hover:text-on-primary">Ana Sayfa</a>
            <span>/</span>
            <a href="/blog" className="hover:text-on-primary">Blog</a>
          </nav>
          <div className="flex flex-wrap items-center gap-3 text-xs text-on-primary/85 mb-4">
            <span className="px-2.5 py-0.5 rounded-full bg-on-primary/20 font-semibold">{post.categoryLabel}</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-on-primary leading-tight">{post.title}</h1>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-margin-mobile md:px-0 py-12 md:py-16 space-y-8">
        <figure
          className={`w-full overflow-hidden rounded-xl border border-outline-variant/25 ${
            post.imageFit === 'contain' ? 'bg-white p-3' : 'bg-surface-container'
          }`}
        >
          <img
            src={post.image}
            alt={post.imageAlt}
            style={post.imagePosition ? { objectPosition: post.imagePosition } : undefined}
            className={`w-full max-h-[460px] ${post.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
          />
        </figure>

        <p className="text-base md:text-lg text-on-surface font-medium leading-relaxed border-l-2 border-primary pl-4">
          {post.excerpt}
        </p>

        {post.sections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-primary">{sec.heading}</h2>
            {sec.body && <p className="text-base text-on-surface-variant leading-relaxed">{sec.body}</p>}
            {sec.bullets && (
              <ul className="space-y-2.5 pt-1">
                {sec.bullets.map((item, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-base text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-[19px] mt-0.5 flex-shrink-0">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {sec.image && (
              <figure className="pt-3">
                <img
                  src={sec.image}
                  alt={sec.imageAlt || sec.heading}
                  className="w-full max-h-[460px] object-contain rounded-xl bg-surface-container border border-outline-variant/25"
                  loading="lazy"
                />
                {sec.imageCaption && <figcaption className="text-xs text-secondary mt-2 text-center">{sec.imageCaption}</figcaption>}
              </figure>
            )}
          </section>
        ))}

        {relatedServices.length > 0 && (
          <div className="bg-surface-container-low border border-outline-variant/20 rounded-xl p-6">
            <p className="text-xs uppercase tracking-widest text-secondary mb-2">İlgili hizmet</p>
            {relatedServices.map((s) => (
              <a key={s.slug} href={`/hizmetler/${s.slug}`} className="block text-lg font-bold text-primary hover:underline">
                {s.title}
              </a>
            ))}
          </div>
        )}

        <div className="pt-6 border-t border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-on-surface-variant">Bu konuda teknik keşif veya teklif almak ister misiniz?</p>
          <a
            href="/iletisim"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-DEFAULT bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors"
          >
            İletişime Geçin
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
        </div>

        <div className="pt-8">
          <h2 className="text-lg font-bold text-primary mb-4">Diğer yazılar</h2>
          <ul className="space-y-2">
            {others.map((p) => (
              <li key={p.id}>
                <a href={`/blog/${p.id}`} className="text-on-surface-variant hover:text-primary hover:underline">{p.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}
