import React, { useState, useEffect, useMemo } from 'react';
import { useSeo } from '../seo/useSeo';
import { CATEGORIES, CATEGORY_META, PROJECTS } from '../data/projects';

export default function Projects({ onOpenQuote }) {
  useSeo({
    title: 'Referans Projeler | Zümer Mühendislik',
    description: 'Yıldız Teknik Üniversitesi, TÜBİTAK, MSB ve sağlık kuruluşları için gerçekleştirdiğimiz altyapı, laboratuvar, zemin, tadilat ve tahliye krokisi projeleri.',
    path: '/projeler',
  });
  const [activeCategory, setActiveCategory] = useState('all');
  const [selected, setSelected] = useState(null); // { project, index }

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { all: PROJECTS.length };
    PROJECTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  useEffect(() => {
    if (!selected) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null);
      } else if (e.key === 'ArrowRight' && selected.project.images.length > 1) {
        setSelected((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.project.images.length,
              }
            : null
        );
      } else if (e.key === 'ArrowLeft' && selected.project.images.length > 1) {
        setSelected((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.project.images.length) %
                  prev.project.images.length,
              }
            : null
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selected]);

  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <header className="relative w-full min-h-[54vh] flex items-end overflow-hidden bg-primary pt-[120px] pb-16 md:pb-24">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: "url('/images/hero_architecture.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/70" />
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />

        <div className="max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 animate-fade-in-up">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-[1px] bg-on-primary/50" />
                <span className="font-label-lg text-xs md:text-sm text-on-primary/80 uppercase tracking-[0.2em]">
                  Referanslar &amp; Portföy
                </span>
              </div>
              <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary mb-5 leading-tight">
                Projelerimiz
              </h1>
              <p className="font-body-lg text-base md:text-lg text-inverse-on-surface/90 max-w-xl leading-relaxed">
                Üniversiteler, sağlık kuruluşları ve kamu kurumları için mühendislik disiplini ve yüksek kalite standartlarıyla tamamladığımız seçili çalışmalarımız.
              </p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-6 md:gap-10 border-t lg:border-t-0 lg:border-l border-on-primary/20 pt-6 lg:pt-0 lg:pl-10">
              <div>
                <p className="font-display-lg text-2xl md:text-4xl font-bold text-on-primary">200+</p>
                <p className="text-xs text-inverse-on-surface/75 uppercase tracking-wider mt-1">
                  Tamamlanan İş
                </p>
              </div>
              <div>
                <p className="font-display-lg text-2xl md:text-4xl font-bold text-on-primary">{PROJECTS.length}</p>
                <p className="text-xs text-inverse-on-surface/75 uppercase tracking-wider mt-1">
                  Öne Çıkan
                </p>
              </div>
              <div>
                <p className="font-display-lg text-2xl md:text-4xl font-bold text-on-primary">4</p>
                <p className="text-xs text-inverse-on-surface/75 uppercase tracking-wider mt-1">
                  Ana Sektör
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="sticky top-[80px] z-30 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant/25">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => {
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
                  <span className="material-symbols-outlined text-[18px]">
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-on-primary/20 text-on-primary'
                        : 'bg-surface-container text-secondary'
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <main className="py-16 md:py-24 bg-background bg-structural-grid">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project) => {
              const meta = CATEGORY_META[project.category];
              const hasImages = project.images && project.images.length > 0;
              const num = project.id.toString().padStart(2, '0');

              return (
                <article
                  key={project.id}
                  onClick={() => setSelected({ project, index: 0 })}
                  className="group cursor-pointer bg-surface-container-lowest border border-outline-variant/25 rounded-xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/35 transition-all duration-300"
                >
                  {hasImages && (
                    <div
                      className={`relative w-full aspect-[16/10] overflow-hidden ${
                        project.images[0].fit === 'contain' ? 'bg-white p-2' : 'bg-surface-container'
                      }`}
                    >
                      <img
                        src={project.images[0].src}
                        alt={project.images[0].alt || project.title}
                        style={
                          project.images[0].position
                            ? { objectPosition: project.images[0].position }
                            : undefined
                        }
                        className={`w-full h-full ${
                          project.images[0].fit === 'contain' ? 'object-contain' : 'object-cover'
                        } group-hover:scale-105 transition-transform duration-500`}
                        loading="lazy"
                      />
                      {project.images[0].fit !== 'contain' && (
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                      )}
                      <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded bg-primary/85 backdrop-blur-sm text-on-primary text-xs font-semibold tracking-wider">
                        {num}
                      </span>
                      {project.images.length > 1 && (
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/85 backdrop-blur-sm text-on-primary text-xs font-medium">
                          <span className="material-symbols-outlined text-[14px]">photo_library</span>
                          {project.images.length} Fotoğraf
                        </span>
                      )}
                      <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="w-11 h-11 rounded-full bg-surface/90 text-primary flex items-center justify-center shadow-lg">
                          <span className="material-symbols-outlined text-xl">open_in_full</span>
                        </span>
                      </span>
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="p-6 md:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-surface-container px-2.5 py-1 rounded-full">
                          <span className="material-symbols-outlined text-[15px]">
                            {meta.icon}
                          </span>
                          {meta.label}
                        </span>
                        {!hasImages && (
                          <span className="font-display-md text-2xl font-bold text-primary/25 group-hover:text-primary/70 transition-colors duration-300 leading-none select-none">
                            {num}
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg md:text-[19px] font-semibold text-on-surface group-hover:text-primary transition-colors duration-300 leading-snug mb-4">
                        {project.title}
                      </h2>
                    </div>

                    <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between gap-3 text-xs text-on-surface-variant">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <span className="material-symbols-outlined text-[16px] text-surface-tint flex-shrink-0">
                          domain
                        </span>
                        <span className="truncate">{project.institution}</span>
                      </span>
                      <span className="text-secondary font-medium flex-shrink-0 text-right">
                        {project.scope}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* +200 Proje Signature Section */}
          <div className="mt-16 md:mt-24 pt-12 pb-14 px-6 md:px-12 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 shadow-sm flex flex-col items-center justify-center text-center group">
            <span
              className="inline-flex flex-col items-center justify-center gap-2 select-none mb-5"
              aria-hidden="true"
            >
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors duration-300" />
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors duration-300" />
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors duration-300" />
            </span>
            <h2 className="font-display-lg text-3xl md:text-5xl text-primary font-bold tracking-tight mb-3">
              +200 Proje
            </h2>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-lg mb-8 leading-relaxed">
              Türkiye genelinde kamu kurumları, eğitim yapıları ve sağlık tesislerinde başarıyla tamamladığımız yüzlerce mühendislik ve uygulama projesi.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {onOpenQuote && (
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-DEFAULT bg-primary text-on-primary font-label-lg text-sm font-medium hover:bg-primary-container transition-colors duration-300 cursor-pointer"
                >
                  Teklif Talep Et
                  <span className="material-symbols-outlined text-[18px]">request_quote</span>
                </button>
              )}
              <a
                href="/iletisim"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-DEFAULT border border-primary text-primary font-label-lg text-sm font-medium hover:bg-surface-container transition-colors duration-300"
              >
                İletişime Geçin
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Project Detail & Gallery Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[200] bg-primary/88 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selected.project.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-outline-variant/20"
            onClick={(e) => e.stopPropagation()}
          >
            {selected.project.images.length > 0 && (
              <div className="relative bg-primary flex items-center justify-center">
                <img
                  src={selected.project.images[selected.index].src}
                  alt={
                    selected.project.images[selected.index].alt ||
                    selected.project.title
                  }
                  className="max-h-[60vh] w-full object-contain"
                />
                {selected.project.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelected((prev) => ({
                          ...prev,
                          index:
                            (prev.index - 1 + prev.project.images.length) %
                            prev.project.images.length,
                        }))
                      }
                      className="absolute left-3 w-10 h-10 rounded-full bg-primary/75 hover:bg-primary text-on-primary flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Önceki fotoğraf"
                    >
                      <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelected((prev) => ({
                          ...prev,
                          index: (prev.index + 1) % prev.project.images.length,
                        }))
                      }
                      className="absolute right-3 w-10 h-10 rounded-full bg-primary/75 hover:bg-primary text-on-primary flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Sonraki fotoğraf"
                    >
                      <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-primary/80 text-on-primary text-xs font-medium">
                      {selected.index + 1} / {selected.project.images.length}
                    </span>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-primary/75 hover:bg-primary text-on-primary flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Kapat"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            )}

            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-surface-container px-3 py-1 rounded-full">
                  <span className="material-symbols-outlined text-[15px]">
                    {CATEGORY_META[selected.project.category].icon}
                  </span>
                  {CATEGORY_META[selected.project.category].label}
                </span>
                {selected.project.images.length === 0 && (
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-variant text-primary flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Kapat"
                  >
                    <span className="material-symbols-outlined text-lg">close</span>
                  </button>
                )}
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-primary leading-snug mb-6">
                {selected.project.title}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-surface border border-outline-variant/20 mb-6">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-secondary mb-1">
                    Referans No
                  </p>
                  <p className="text-sm font-semibold text-on-surface">
                    #{selected.project.id.toString().padStart(2, '0')}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-secondary mb-1">
                    Kurum / İdare
                  </p>
                  <p className="text-sm font-semibold text-on-surface">
                    {selected.project.institution}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-secondary mb-1">
                    İş Kapsamı
                  </p>
                  <p className="text-sm font-semibold text-on-surface">
                    {selected.project.scope}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-secondary">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    check_circle
                  </span>
                  Tamamlanmış Referans Proje
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {onOpenQuote && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(null);
                        onOpenQuote();
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      Benzer Proje İçin Teklif Al
                      <span className="material-symbols-outlined text-[18px]">
                        arrow_forward
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
