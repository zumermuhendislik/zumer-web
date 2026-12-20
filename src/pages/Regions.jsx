import React from 'react';
import { REGIONS } from '../data/regions';
import { SERVICES } from '../data/services';
import { useSeo, breadcrumbSchema } from '../seo/useSeo';

export default function Regions({ onOpenQuote }) {
  useSeo({
    title: 'Hizmet Bölgeleri | İstanbul, Marmara ve Türkiye Geneli | Zümer Mühendislik',
    description:
      'Zümer Mühendislik öncelikli olarak İstanbul ve Marmara bölgesinde, ayrıca Türkiye genelinde proje, taahhüt, altyapı, tadilat ve tahliye krokisi hizmeti verir.',
    path: '/hizmet-bolgeleri',
    schema: [
      breadcrumbSchema([
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Hizmet Bölgeleri', path: '/hizmet-bolgeleri' },
      ]),
    ],
  });

  const istanbul = REGIONS.find((r) => r.slug === 'istanbul');
  const others = REGIONS.filter((r) => !r.primary);

  return (
    <div className="w-full bg-background">
      <header className="relative w-full min-h-[44vh] flex items-end overflow-hidden bg-primary pt-[120px] pb-14 md:pb-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/images/hero_architecture.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/70" />
        <div className="max-w-container-max w-full mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary mb-4">Hizmet Bölgelerimiz</h1>
          <p className="font-body-lg text-body-lg text-inverse-on-surface/90 max-w-2xl">
            Öncelikli olarak İstanbul ve çevre illerde, Türkiye'nin diğer illerinde ise proje bazlı çalışıyoruz.
          </p>
        </div>
      </header>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-20 space-y-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-headline-md text-2xl md:text-headline-md text-primary">İstanbul</h2>
            <p className="text-on-surface-variant leading-relaxed">
              İstanbul'da üniversiteler, kamu kurumları ve sağlık tesisleri için altyapı, laboratuvar, zemin ve parke, tadilat ve acil durum tahliye krokisi çalışmaları gerçekleştirdik. Keşif ve saha koordinasyonu en hızlı bu bölgede yapılır.
            </p>
            <a href="/hizmet-bolgeleri/istanbul" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              İstanbul hizmetleri ve referanslarımız <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </a>
          </div>
          <div className="lg:col-span-5 bg-surface-container-low border border-outline-variant/20 rounded-xl p-6">
            <h3 className="font-bold text-primary mb-3">Marmara ve çevre iller</h3>
            <ul className="flex flex-wrap gap-2">
              {others.map((r) => (
                <li key={r.slug} className="px-3 py-1 rounded-full bg-surface-container text-sm text-on-surface">{r.name}</li>
              ))}
            </ul>
            <p className="text-sm text-on-surface-variant mt-4 leading-relaxed">
              Bu illerde keşif ve teklif talebinizi iletin, projenin kapsamına göre planlama yapalım.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-4">Türkiye Geneli</h2>
          <p className="text-on-surface-variant leading-relaxed max-w-3xl">
            Çalışmalarımız tek bir bölgeyle sınırlı değildir. Örneğin Muş İl Sağlık Müdürlüğü için ihata duvarı yapımı gibi İstanbul dışındaki işleri de projeler sayfamızda görebilirsiniz. Tahliye krokisi, proje çizimi ve zemin etüdü gibi hizmetler uzaktan koordinasyonla da yürütülebilir.
          </p>
        </section>

        <section>
          <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-5">Her Bölgede Sunduğumuz Hizmetler</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a href={`/hizmetler/${s.slug}`} className="flex items-center gap-3 bg-surface-container-lowest border border-outline-variant/20 rounded-lg p-4 hover:border-primary/40">
                  <span className="material-symbols-outlined text-primary">{s.icon}</span>
                  <span className="text-on-surface">{s.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="text-center">
          <button onClick={onOpenQuote} className="bg-primary text-on-primary font-semibold px-8 py-4 rounded-DEFAULT hover:bg-secondary cursor-pointer">
            BÖLGENİZ İÇİN TEKLİF ALIN
          </button>
        </div>
      </div>
    </div>
  );
}
