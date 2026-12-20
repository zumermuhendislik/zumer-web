import React from 'react';
import { useSeo } from '../seo/useSeo';
import { SITE, abs } from '../seo/site';
import { SERVICES } from '../data/services';
import Slider from '../components/Slider';
import AnimatedCounter from '../components/AnimatedCounter';
import ScrollReveal from '../components/ScrollReveal';
import { PROJECTS, CATEGORY_META, REFERENCE_INSTITUTIONS } from '../data/projects';
import { BLOG_POSTS } from '../data/blog';

const STATS = [
  { target: 200, suffix: '+', label: 'Tamamlanan İş' },
  { target: 5, suffix: '+', label: 'Yıllık Tecrübe' },
  { target: 4, suffix: '', label: 'Ana Sektör' },
  { target: PROJECTS.length, suffix: '', label: 'Seçili Referans' },
];

const EXPERTISE_AREAS = [
  {
    icon: 'architecture',
    slug: 'mimari-ve-statik-proje',
    title: 'Mimari ve Statik Proje',
    desc: 'Yönetmeliklere tam uyumlu uygulama, detay projeleri ve mühendislik hesapları.',
  },
  {
    icon: 'foundation',
    slug: 'anahtar-teslim-insaat',
    title: 'Anahtar Teslim İnşaat',
    desc: 'Planlamadan kabule kadar disiplinli saha yönetimi ve eksiksiz teslim.',
  },
  {
    icon: 'plumbing',
    slug: 'laboratuvar-ve-altyapi-isleri',
    title: 'Mekanik & Elektrik Altyapı',
    desc: 'Temiz/atık su tesisatı, laboratuvar altyapısı ve enerji dağıtım sistemleri.',
  },
  {
    icon: 'layers',
    slug: 'zemin-parke-ve-tadilat',
    title: 'Zemin, Parke & Tadilat',
    desc: 'Kurumsal yapılar için zemin revizyonu, parke imalatı ve iç mekan yenileme.',
  },
  {
    icon: 'emergency',
    slug: 'acil-durum-tahliye-krokisi',
    title: 'Tahliye Krokisi & İSG',
    desc: 'Yangın ve iş güvenliği standartlarına uygun mimari tabanlı tahliye planları.',
  },
  {
    icon: 'engineering',
    slug: 'sondaj-zemin-etut',
    title: 'Sondaj & Zemin Etüdü',
    desc: 'Jeolojik-jeoteknik etüt, numune alımı ve laboratuvar analiz raporlaması.',
  },
];

const STANDARDS = [
  {
    icon: 'health_and_safety',
    title: 'Sıfır Kaza Odaklı İSG',
    desc: 'Tüm şantiye ve uygulama sahalarında iş sağlığı ve güvenliği protokollerini tavizsiz uyguluyoruz.',
  },
  {
    icon: 'verified_user',
    title: 'Şartname ve Mevzuat Uyumu',
    desc: 'Kamu ihale teknik şartnamelerine, TSE ve ilgili yapı yönetmeliklerine birebir uyum sağlıyoruz.',
  },
  {
    icon: 'schedule',
    title: 'Zamanında ve Eksiksiz Teslim',
    desc: 'Disiplinli iş programı takibi ve kalite kontrol süreçleriyle projeleri taahhüt edilen sürede teslim ediyoruz.',
  },
];

export default function Home({ onOpenQuote }) {
  useSeo({
    title: 'Zümer Mühendislik | Proje, Taahhüt ve Altyapı Çözümleri',
    description:
      'Kamu kurumları, üniversiteler ve sağlık tesisleri için mimari ve statik proje, anahtar teslim inşaat, zemin etüdü, altyapı, tadilat ve tahliye krokisi hizmetleri.',
    path: '/',
    schema: [
      {
        '@type': 'WebSite',
        name: SITE.name,
        url: SITE.url,
        inLanguage: 'tr-TR',
      },
      {
        '@type': 'ItemList',
        name: 'Hizmetlerimiz',
        itemListElement: SERVICES.map((srv, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: srv.title,
          url: abs(`/hizmetler/${srv.slug}`),
        })),
      },
    ],
  });
  const featuredProjects = PROJECTS.filter((p) => p.images && p.images.length > 0);
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[90vh] md:h-screen flex items-center justify-center overflow-hidden bg-primary">
        <Slider />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-primary/20 z-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/25 to-transparent z-10 pointer-events-none"></div>
        <div className="relative z-20 grid grid-cols-4 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop w-full max-w-container-max mx-auto">
          <div className="col-span-4 md:col-span-9 lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-[1px] bg-on-primary/60"></span>
              <span className="font-label-lg text-xs md:text-sm text-on-primary/85 uppercase tracking-[0.22em]">
                Zümer Mühendislik İnşaat
              </span>
            </div>
            <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary leading-[1.08]">
              Geleceği İnşa Eden Mühendislik
            </h1>
            <p className="font-body-lg text-base md:text-body-lg text-surface-variant max-w-xl opacity-95 leading-relaxed">
              Kamu kurumları, üniversiteler ve sağlık tesisleri için teknik disiplin, sürdürülebilir mimari çözümler ve yüksek kaliteli altyapı uygulamaları geliştiriyoruz.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <a
                href="/projeler"
                className="bg-surface text-primary font-label-lg text-label-lg px-8 py-4 rounded-DEFAULT hover:bg-surface-variant transition-colors duration-300 text-center font-semibold"
              >
                Projeleri İncele
              </a>
              <a
                href="/kurumsal"
                className="border border-surface/80 text-on-primary font-label-lg text-label-lg px-8 py-4 rounded-DEFAULT hover:bg-surface/10 transition-colors duration-300 flex items-center gap-2 text-center"
              >
                Kurumsal Profil
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Figures Band (Animated Counters) */}
      <section className="bg-primary text-on-primary border-t border-on-primary/10">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-on-primary/15">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start lg:items-center lg:text-center lg:px-8"
              >
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  className="font-display-lg text-3xl md:text-5xl font-bold tracking-tight text-on-primary"
                />
                <span className="font-label-sm text-xs uppercase tracking-[0.16em] text-inverse-on-surface/75 mt-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Kurumsal Vizyon */}
      <section className="relative py-24 md:py-32 px-margin-mobile md:px-margin-desktop bg-surface bg-structural-grid">
        <ScrollReveal>
          <div className="max-w-container-max mx-auto grid grid-cols-4 md:grid-cols-12 gap-gutter items-center">
            <div className="col-span-4 md:col-span-5 flex flex-col gap-7">
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-outline"></div>
                <span className="font-label-lg text-xs md:text-sm text-on-surface-variant uppercase tracking-[0.2em]">
                  Kurumsal Vizyon
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary leading-tight">
                Stratejik Çözümler, Kusursuz İcraat.
              </h2>
              <p className="font-body-lg text-base md:text-body-lg text-on-surface-variant leading-relaxed">
                Zümer Mühendislik olarak, yalnızca yapılar değil, uzun yıllar güvenle hizmet verecek güçlü altyapı ve üstyapı sistemleri geliştiriyoruz. Her projeyi mühendislik hassasiyeti ve şeffaf iş disipliniyle yönetiyoruz.
              </p>
              <ul className="flex flex-col gap-4 mt-2 border-l-2 border-primary/20 pl-6">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    architecture
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Mimari Tasarım ve Projelendirme
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    foundation
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Anahtar Teslim Yapı İnşaatı
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    home_work
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Kentsel Dönüşüm Danışmanlığı
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    engineering
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Zemin Sondajı ve Etüt
                  </span>
                </li>
              </ul>
              <div className="pt-2">
                <a
                  href="/kurumsal"
                  className="inline-flex items-center gap-2 text-primary font-label-lg text-sm font-semibold uppercase tracking-wider hover:gap-3 transition-all duration-300"
                >
                  Kurumsal Yapımızı Tanıyın
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </a>
              </div>
            </div>

            <div className="col-span-4 md:col-span-6 md:col-start-7 mt-12 md:mt-0 relative">
              <img
                className="w-full aspect-[4/3] object-cover rounded-DEFAULT shadow-lg"
                alt="Tamamlanmış Modern Kurumsal Yapı ve Mühendislik Uygulaması"
                src="/images/corporate_vision.jpg"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary p-7 md:p-8 rounded-DEFAULT border border-on-primary/15 shadow-2xl">
                <p className="font-display-lg text-3xl md:text-4xl font-bold text-on-primary">200+</p>
                <p className="font-label-sm text-xs text-surface-variant uppercase tracking-widest mt-1">
                  Tamamlanan İş
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Reference Institutions Band */}
      <section className="py-16 md:py-20 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-y border-outline-variant/20">
        <ScrollReveal>
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-10">
              <span className="font-label-lg text-xs text-secondary uppercase tracking-[0.22em]">
                Hizmet Verdiğimiz Seçili Kurumlar
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {REFERENCE_INSTITUTIONS.map((name, idx) => (
                <div
                  key={idx}
                  className="group border border-outline-variant/25 bg-surface px-5 py-6 rounded-DEFAULT flex items-center justify-center text-center min-h-[82px] hover:border-primary/40 hover:bg-surface-container-low/50 transition-all duration-300"
                >
                  <span className="font-label-lg text-xs md:text-[13px] font-semibold uppercase tracking-wider text-on-surface-variant group-hover:text-primary transition-colors duration-300 leading-snug">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Featured Projects Showcase */}
      <section className="py-24 md:py-32 px-margin-mobile md:px-margin-desktop bg-background bg-structural-grid">
        <ScrollReveal>
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-outline"></div>
                  <span className="font-label-lg text-xs md:text-sm text-secondary uppercase tracking-[0.2em]">
                    Referans Projeler
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary leading-tight">
                  Öne Çıkan Uygulamalarımız
                </h2>
              </div>
              <a
                href="/projeler"
                className="inline-flex items-center gap-2 self-start md:self-auto px-6 py-3.5 border border-primary text-primary font-label-lg text-sm font-semibold rounded-DEFAULT hover:bg-primary hover:text-on-primary transition-colors duration-300"
              >
                Tüm Projeleri İncele ({PROJECTS.length})
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {featuredProjects.map((project) => {
                const meta = CATEGORY_META[project.category];
                return (
                  <a
                    key={project.id}
                    href="/projeler"
                    className="group bg-surface-container-lowest border border-outline-variant/25 rounded-xl overflow-hidden flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/35 transition-all duration-300"
                  >
                    <div
                      className={`relative aspect-[16/10] overflow-hidden ${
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
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-transparent to-transparent" />
                      )}
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-on-primary bg-primary/80 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <span className="material-symbols-outlined text-[14px]">{meta.icon}</span>
                        {meta.label}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                      <h3 className="text-[17px] font-semibold text-on-surface group-hover:text-primary transition-colors duration-300 leading-snug line-clamp-2">
                        {project.title}
                      </h3>
                      <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between gap-3 text-xs text-on-surface-variant">
                        <span className="truncate">{project.institution}</span>
                        <span className="text-primary font-semibold flex items-center gap-1 flex-shrink-0">
                          İncele
                          <span className="material-symbols-outlined text-[15px] group-hover:translate-x-0.5 transition-transform">
                            arrow_forward
                          </span>
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. Expertise / Services Summary */}
      <section className="py-24 md:py-28 px-margin-mobile md:px-margin-desktop bg-surface-container-low border-t border-outline-variant/20">
        <ScrollReveal>
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-outline"></div>
                  <span className="font-label-lg text-xs md:text-sm text-secondary uppercase tracking-[0.2em]">
                    Faaliyet Alanlarımız
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary leading-tight">
                  Uçtan Uca Mühendislik Hizmetleri
                </h2>
              </div>
              <a
                href="/hizmetler"
                className="inline-flex items-center gap-2 self-start md:self-auto text-primary font-label-lg text-sm font-semibold uppercase tracking-wider hover:gap-3 transition-all duration-300"
              >
                Tüm Hizmetler
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {EXPERTISE_AREAS.map((area, idx) => (
                <a
                  key={idx}
                  href={`/hizmetler/${area.slug}`}
                  className="group bg-surface-container-lowest border border-outline-variant/20 p-7 rounded-xl hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-surface-container text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                    <span className="material-symbols-outlined text-2xl">{area.icon}</span>
                  </div>
                  <h3 className="font-headline-sm text-xl font-semibold text-primary">
                    {area.title}
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                    {area.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 7. Quality, HSE & Delivery Standards */}
      <section className="py-24 md:py-28 px-margin-mobile md:px-margin-desktop bg-surface">
        <ScrollReveal>
          <div className="max-w-container-max mx-auto">
            <div className="max-w-2xl mb-14">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-[1px] bg-outline"></div>
                <span className="font-label-lg text-xs md:text-sm text-secondary uppercase tracking-[0.2em]">
                  Kalite ve İSG Politikamız
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary leading-tight">
                Her Aşamada Tavizsiz Standartlar
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {STANDARDS.map((item, idx) => (
                <div
                  key={idx}
                  className="border-t-2 border-primary pt-7 flex flex-col gap-4"
                >
                  <span className="material-symbols-outlined text-3xl text-surface-tint">
                    {item.icon}
                  </span>
                  <h3 className="font-headline-sm text-xl font-semibold text-primary">
                    {item.title}
                  </h3>
                  <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 8. Technical Guides / Blog Preview */}
      <section className="py-24 md:py-28 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-t border-outline-variant/20">
        <ScrollReveal>
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-outline"></div>
                  <span className="font-label-lg text-xs md:text-sm text-secondary uppercase tracking-[0.2em]">
                    Bilgi Merkezi
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary leading-tight">
                  Teknik Rehber &amp; Yazılar
                </h2>
              </div>
              <a
                href="/blog"
                className="inline-flex items-center gap-2 self-start md:self-auto text-primary font-label-lg text-sm font-semibold uppercase tracking-wider hover:gap-3 transition-all duration-300"
              >
                Tüm Yazılar ({BLOG_POSTS.length})
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {latestPosts.map((post) => (
                <a
                  key={post.id}
                  href={`/blog/${post.id}`}
                  className="group bg-surface border border-outline-variant/20 rounded-xl overflow-hidden flex flex-col hover:shadow-lg hover:-translate-y-1 hover:border-primary/35 transition-all duration-300"
                >
                  <div
                    className={`aspect-[16/10] overflow-hidden ${
                      post.imageFit === 'contain' ? 'bg-white p-2' : 'bg-surface-container'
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
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-secondary mb-2.5">
                        <span className="font-semibold text-primary">{post.categoryLabel}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-[17px] font-bold text-primary leading-snug mb-2 group-hover:text-secondary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary uppercase tracking-wider">
                      Devamını Oku
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 9. Closing CTA Band */}
      <section className="relative overflow-hidden bg-primary text-on-primary py-20 md:py-24 px-margin-mobile md:px-margin-desktop">
        <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />
        <div className="max-w-container-max mx-auto relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <span className="font-label-lg text-xs text-on-primary/70 uppercase tracking-[0.22em] block mb-4">
              İş Birliği &amp; Teklif
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-4xl font-bold text-on-primary leading-tight mb-4">
              Yeni Projenizi Birlikte Planlayalım
            </h2>
            <p className="font-body-lg text-base text-inverse-on-surface/85 leading-relaxed">
              Teknik keşif, projelendirme ve anahtar teslim uygulama talepleriniz için uzman ekibimizle doğrudan iletişime geçebilirsiniz.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {onOpenQuote && (
              <button
                type="button"
                onClick={onOpenQuote}
                className="bg-surface text-primary font-label-lg text-sm font-semibold px-8 py-4 rounded-DEFAULT hover:bg-surface-variant transition-colors duration-300 cursor-pointer"
              >
                Teklif Talep Et
              </button>
            )}
            <a
              href="/iletisim"
              className="border border-on-primary/60 text-on-primary font-label-lg text-sm font-semibold px-8 py-4 rounded-DEFAULT hover:bg-on-primary/10 transition-colors duration-300 inline-flex items-center gap-2"
            >
              İletişim
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
