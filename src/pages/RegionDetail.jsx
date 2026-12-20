import React from 'react';
import { useParams } from 'react-router-dom';
import { getRegion } from '../data/regions';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { useSeo, breadcrumbSchema } from '../seo/useSeo';
import { SITE, abs } from '../seo/site';
import NotFound from './NotFound';

export default function RegionDetail({ onOpenQuote }) {
  const { slug } = useParams();
  const region = getRegion(slug);
  const path = `/hizmet-bolgeleri/${slug}`;

  useSeo(
    region
      ? {
          title: `${region.name} Mühendislik, Tadilat ve Altyapı Hizmetleri | Zümer Mühendislik`,
          description: `${region.name}'da üniversite, kamu ve sağlık yapıları için proje, altyapı, zemin-parke, tadilat, kurşun kaplama ve acil durum tahliye krokisi hizmetleri. Referans projelerimizi inceleyin.`,
          path,
          schema: [
            {
              '@type': 'Service',
              name: `${region.name} mühendislik ve taahhüt hizmetleri`,
              url: abs(path),
              provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
              areaServed: { '@type': 'AdministrativeArea', name: region.name },
            },
            breadcrumbSchema([
              { name: 'Ana Sayfa', path: '/' },
              { name: 'Hizmet Bölgeleri', path: '/hizmet-bolgeleri' },
              { name: region.name, path },
            ]),
          ],
        }
      : { title: 'Sayfa Bulunamadı | Zümer Mühendislik', description: '', path, noindex: true }
  );

  if (!region) return <NotFound />;

  const projects = PROJECTS.filter((p) => region.projectInstitutions?.includes(p.institution));

  return (
    <div className="w-full bg-background">
      <header className="relative w-full min-h-[44vh] flex items-end overflow-hidden bg-primary pt-[120px] pb-14 md:pb-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/images/hero_structure.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/70" />
        <div className="max-w-container-max w-full mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <nav aria-label="Sayfa yolu" className="text-xs md:text-sm text-on-primary/75 mb-5 flex flex-wrap items-center gap-2">
            <a href="/" className="hover:text-on-primary">Ana Sayfa</a><span>/</span>
            <a href="/hizmet-bolgeleri" className="hover:text-on-primary">Hizmet Bölgeleri</a><span>/</span>
            <span className="text-on-primary">{region.name}</span>
          </nav>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary mb-4">
            {region.name} Mühendislik ve Taahhüt Hizmetleri
          </h1>
          <p className="font-body-lg text-body-lg text-inverse-on-surface/90 max-w-2xl">
            {region.name}'da üniversiteler, kamu kurumları ve sağlık tesisleri için proje, altyapı, tadilat ve güvenlik çözümleri üretiyoruz.
          </p>
        </div>
      </header>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-20 space-y-16">
        <section>
          <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-5">{region.name}'da Sunduğumuz Hizmetler</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s) => (
              <a key={s.slug} href={`/hizmetler/${s.slug}`} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-6 hover:border-primary/40 hover:shadow-md transition-all">
                <span className="material-symbols-outlined text-primary text-3xl">{s.icon}</span>
                <h3 className="mt-3 font-bold text-primary group-hover:underline">{s.title}</h3>
                <p className="mt-2 text-sm text-on-surface-variant leading-relaxed">{s.desc}</p>
              </a>
            ))}
          </div>
        </section>

        {projects.length > 0 && (
          <section>
            <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-5">{region.name} Referanslarımız</h2>
            <ul className="space-y-3">
              {projects.map((p) => (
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

        <section className="bg-primary text-on-primary rounded-xl p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-2">{region.name}'da projeniz için teklif alın</h2>
            <p className="text-on-primary/80">Keşif ve teklif için bizimle iletişime geçin, en kısa sürede dönüş yapalım.</p>
          </div>
          <button onClick={onOpenQuote} className="bg-on-primary text-primary font-semibold px-8 py-3 rounded-DEFAULT hover:bg-on-primary/90 cursor-pointer flex-shrink-0">
            TEKLİF AL
          </button>
        </section>

        <p className="text-sm text-on-surface-variant">
          Marmara bölgesindeki diğer iller ve Türkiye geneli için <a href="/hizmet-bolgeleri" className="text-primary underline">hizmet bölgeleri</a> sayfamıza bakın.
        </p>
      </div>
    </div>
  );
}
