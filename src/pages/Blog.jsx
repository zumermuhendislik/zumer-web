import React, { useState, useMemo, useEffect } from 'react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blog';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activePost, setActivePost] = useState(null);

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'all') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!activePost) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activePost]);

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
                onClick={() => setActivePost(post)}
                className="group cursor-pointer bg-surface-container-lowest border border-outline-variant/25 rounded-xl overflow-hidden flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/35 transition-all duration-300"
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
                      {post.title}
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

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-[200] bg-primary/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-outline-variant/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative aspect-[16/8] w-full overflow-hidden ${
                activePost.imageFit === 'contain' ? 'bg-white p-3 pb-0' : 'bg-surface-container'
              }`}
            >
              <img
                src={activePost.image}
                alt={activePost.imageAlt}
                style={
                  activePost.imagePosition
                    ? { objectPosition: activePost.imagePosition }
                    : undefined
                }
                className={`w-full h-full ${
                  activePost.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                }`}
              />
              {activePost.imageFit !== 'contain' && (
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" />
              )}
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/80 hover:bg-primary text-on-primary flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Kapat"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              {activePost.imageFit !== 'contain' && (
                <div className="absolute bottom-5 left-6 right-6 text-on-primary">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-on-primary/85 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-on-primary/20 backdrop-blur-sm font-semibold">
                      {activePost.categoryLabel}
                    </span>
                    <span>{activePost.date}</span>
                    <span>•</span>
                    <span>{activePost.readTime}</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold leading-snug">
                    {activePost.title}
                  </h2>
                </div>
              )}
            </div>

            <div className="p-6 md:p-10 space-y-7">
              {activePost.imageFit === 'contain' && (
                <div className="space-y-2 pb-2 border-b border-outline-variant/20">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-secondary">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary font-semibold">
                      {activePost.categoryLabel}
                    </span>
                    <span>{activePost.date}</span>
                    <span>•</span>
                    <span>{activePost.readTime}</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-primary leading-snug">
                    {activePost.title}
                  </h2>
                </div>
              )}
              <p className="text-base text-on-surface font-medium leading-relaxed border-l-2 border-primary pl-4">
                {activePost.excerpt}
              </p>

              {activePost.sections.map((sec, idx) => (
                <section key={idx} className="space-y-3">
                  <h3 className="text-lg md:text-xl font-bold text-primary">
                    {sec.heading}
                  </h3>
                  {sec.body && (
                    <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                      {sec.body}
                    </p>
                  )}
                  {sec.bullets && (
                    <ul className="space-y-2.5 pt-1">
                      {sec.bullets.map((item, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm md:text-base text-on-surface-variant"
                        >
                          <span className="material-symbols-outlined text-primary text-[19px] mt-0.5 flex-shrink-0">
                            check_circle
                          </span>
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
                      {sec.imageCaption && (
                        <figcaption className="text-xs text-secondary mt-2 text-center">
                          {sec.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </section>
              ))}

              <div className="pt-6 border-t border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-on-surface-variant">
                  Bu konuda teknik keşif veya teklif almak ister misiniz?
                </p>
                <a
                  href="#contact"
                  onClick={() => setActivePost(null)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-DEFAULT bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors"
                >
                  İletişime Geçin
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
