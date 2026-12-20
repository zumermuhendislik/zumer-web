import React from 'react';
import { useParams } from 'react-router-dom';
import { SERVICES, getService } from '../data/services';
import { PROJECTS } from '../data/projects';
import { BLOG_POSTS } from '../data/blog';
import { useSeo, breadcrumbSchema, faqSchema } from '../seo/useSeo';
import { SITE, abs } from '../seo/site';
import NotFound from './NotFound';

export default function ServiceDetail({ onOpenQuote }) {
  const { slug } = useParams();
  const service = getService(slug);

  const path = `/hizmetler/${slug}`;
  useSeo(
    service
      ? {
          title: service.metaTitle,
          description: service.metaDescription,
          path,
          image: '/images/hero_construction.jpg',
          schema: [
            {
              '@type': 'Service',
              name: service.title,
              description: service.metaDescription,
              url: abs(path),
              serviceType: service.title,
              areaServed: { '@type': 'Country', name: 'Türkiye' },
              provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
            },
            faqSchema(service.faqs),
            breadcrumbSchema([
              { name: 'Ana Sayfa', path: '/' },
              { name: 'Hizmetler', path: '/hizmetler' },
              { name: service.title, path },
            ]),
          ],
        }
      : { title: 'Sayfa Bulunamadı | Zümer Mühendislik', description: '', path, noindex: true }
  );

  if (!service) return <NotFound />;

  const relatedProjects = PROJECTS.filter((p) => p.category === service.projectCategory).slice(0, 3);
  const relatedPost = BLOG_POSTS.find((p) => p.id === service.relatedBlog);
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="w-full bg-background">
      {/* Hero */}
      <header className="relative w-full min-h-[48vh] flex items-end overflow-hidden bg-primary pt-[120px] pb-14 md:pb-20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/hero_construction.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/70" />
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
        <div className="max-w-container-max w-full mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <nav aria-label="Sayfa yolu" className="text-xs md:text-sm text-on-primary/75 mb-5 flex flex-wrap items-center gap-2">
            <a href="/" className="hover:text-on-primary">Ana Sayfa</a>
            <span>/</span>
            <a href="/hizmetler" className="hover:text-on-primary">Hizmetler</a>
            <span>/</span>
            <span className="text-on-primary">{service.title}</span>
          </nav>
          <div className="flex items-start gap-5 max-w-3xl">
            <div className="hidden sm:flex w-14 h-14 rounded-full bg-on-primary/15 items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-3xl text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                {service.icon}
              </span>
            </div>
            <div>
              <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary leading-tight mb-4">
                {service.title}
              </h1>
              <p className="font-body-lg text-base md:text-lg text-inverse-on-surface/90 leading-relaxed">{service.desc}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main column */}
        <div className="lg:col-span-8 space-y-14">
          <section>
            <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-4">Hizmete Genel Bakış</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">{service.intro}</p>
            <p className="mt-4 text-on-surface-variant"><strong className="text-primary">Kimler için:</strong> {service.audience}</p>
          </section>

          <section>
            <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-5">Kapsam</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {service.scope.map((item) => (
                <li key={item} className="flex items-start gap-3 bg-surface-container-lowest border border-outline-variant/20 rounded-lg p-4">
                  <span className="material-symbols-outlined text-primary text-xl mt-0.5">check_circle</span>
                  <span className="text-on-surface-variant">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-5">Çalışma Sürecimiz</h2>
            <ol className="space-y-4">
              {service.process.map((step, i) => (
                <li key={step.title} className="flex gap-4 items-start">
                  <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold flex-shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-primary">{step.title}</h3>
                    <p className="text-on-surface-variant leading-relaxed">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {relatedProjects.length > 0 && (
            <section>
              <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-5">İlgili Referans Projeler</h2>
              <ul className="space-y-3">
                {relatedProjects.map((p) => (
                  <li key={p.id} className="border-l-2 border-primary pl-4 text-on-surface-variant">
                    <span className="block font-semibold text-primary">{p.institution}</span>
                    {p.title}
                  </li>
                ))}
              </ul>
              <a href="/projeler" className="inline-flex items-center gap-1 mt-5 font-semibold text-primary hover:underline">
                Tüm projeleri gör <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </a>
            </section>
          )}

          <section>
            <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-5">Sık Sorulan Sorular</h2>
            <div className="space-y-3">
              {service.faqs.map((f) => (
                <details key={f.q} className="group bg-surface-container-lowest border border-outline-variant/25 rounded-lg p-5 open:shadow-sm">
                  <summary className="cursor-pointer font-semibold text-primary list-none flex justify-between items-center gap-4">
                    {f.q}
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <p className="mt-3 text-on-surface-variant leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {relatedPost && (
            <section className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/20">
              <p className="text-xs uppercase tracking-widest text-secondary mb-2">Teknik rehber</p>
              <a href={`/blog/${relatedPost.id}`} className="text-lg font-bold text-primary hover:underline">
                {relatedPost.title}
              </a>
              <p className="mt-2 text-on-surface-variant text-sm">{relatedPost.excerpt}</p>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-primary text-on-primary rounded-xl p-7 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold mb-3">Ücretsiz Keşif ve Teklif</h2>
            <p className="text-on-primary/80 text-sm leading-relaxed mb-6">
              {service.title} için ihtiyacınızı anlatın, size en kısa sürede dönüş yapalım.
            </p>
            <button
              onClick={onOpenQuote}
              className="w-full bg-on-primary text-primary font-semibold py-3 rounded-DEFAULT hover:bg-on-primary/90 cursor-pointer"
            >
              TEKLİF AL
            </button>
            <a href="tel:+905321532178" className="mt-3 flex items-center justify-center gap-2 text-sm text-on-primary/90 hover:text-on-primary">
              <span className="material-symbols-outlined text-lg">call</span> +90 532 153 21 78
            </a>
          </div>

          <div>
            <h2 className="text-lg font-bold text-primary mb-4">Diğer Hizmetlerimiz</h2>
            <ul className="space-y-2">
              {others.map((s) => (
                <li key={s.slug}>
                  <a href={`/hizmetler/${s.slug}`} className="flex items-center gap-2 text-on-surface-variant hover:text-primary">
                    <span className="material-symbols-outlined text-lg text-primary">{s.icon}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
