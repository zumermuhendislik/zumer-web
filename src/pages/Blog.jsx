import React, { useState, useMemo } from 'react';
import { useSeo, breadcrumbSchema } from '../seo/useSeo';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blog';

export default function Blog() {
  useSeo({
    title: 'Blog ve Teknik Rehber | Zümer Mühendislik',
    description:
      'Tahliye krokisi, laboratuvar altyapısı, kurşun kaplama, zemin ve parke seçimi gibi konularda uygulamaya dönük teknik rehber yazıları.',
    path: '/blog',
    schema: [
      breadcrumbSchema([
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]),
    ],
  });
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'all') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <header className="relative w-full min-h-[50vh] flex items-end overflow-hidden bg-primary pt-[120px] pb-16 md:pb-24">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/hero_construction.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/70" />
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />

        <div className="max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop relative z-10 animate-fade-in-up">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[1px] bg-on-primary/50" />
              <span className="font-label-lg text-xs md:text-sm text-on-primary/80 uppercase tracking-[0.2em]">
                Bilgi Merkezi
              </span>
            </div>
            <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary mb-5 leading-tight">
              Teknik Rehber &amp; Blog
            </h1>
            <p className="font-body-lg text-base md:text-lg text-inverse-on-surface/90 max-w-2xl leading-relaxed">
              İSG tahliye planlamasından radyasyon zırhlamaya, laboratuvar altyapısından kurumsal zemin revizyonuna saha deneyimine dayalı teknik içerikler.
            </p>
          </div>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="sticky top-[80px] z-30 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant/25">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-primary text-on-primary border-primary shadow-sm'
                      : 'bg-surface text-on-surface-variant border-outline-variant/40 hover:border-primary/40 hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <main className="py-16 md:py-24 bg-background bg-structural-grid">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group relative cursor-pointer bg-surface-container-lowest border border-outline-variant/25 rounded-xl overflow-hidden flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/35 transition-all duration-300"
              >
                <div
                  className={`relative aspect-[16/9] overflow-hidden ${
                    post.imageFit === 'contain' ? 'bg-white p-3' : 'bg-surface-container'
                  }`}
                >
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    style={
                      post.imagePosition ? { objectPosition: post.imagePosition } : undefined
                    }
                    className={`w-full h-full ${
                      post.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                    } group-hover:scale-105 transition-transform duration-500`}
                    loading="lazy"
                  />
                  {post.imageFit !== 'contain' && (
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                  )}
                  <span className="absolute bottom-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-primary/85 backdrop-blur-sm text-on-primary text-xs font-semibold">
                    {post.categoryLabel}
                  </span>
                </div>

                <div className="p-7 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-secondary mb-3">
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">calendar_today</span>
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">schedule</span>
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="text-xl md:text-[22px] font-bold text-primary group-hover:text-secondary transition-colors duration-300 leading-snug mb-3">
                      <a href={`/blog/${post.id}`} className="after:absolute after:inset-0">
                        {post.title}
                      </a>
                    </h2>
                    <p className="font-body-md text-sm md:text-[15px] text-on-surface-variant leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                    <span className="text-xs font-medium text-secondary">Zümer Mühendislik Teknik Ekibi</span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Yazıyı Oku
                      <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

    </div>
  );
}
