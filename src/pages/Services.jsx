import React from 'react';
import { SERVICES } from '../data/services';
import { useSeo, breadcrumbSchema } from '../seo/useSeo';
import { abs } from '../seo/site';

export default function Services() {
  useSeo({
    title: 'Hizmetlerimiz | Mühendislik, Proje ve Taahhüt | Zümer Mühendislik',
    description:
      'Mimari ve statik proje, anahtar teslim inşaat, zemin etüdü, tahliye krokisi, laboratuvar altyapısı, parke ve tadilat, kurşun kaplama ve kentsel dönüşüm hizmetleri.',
    path: '/hizmetler',
    image: '/images/hero_construction.jpg',
    schema: [
      breadcrumbSchema([
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Hizmetler', path: '/hizmetler' },
      ]),
      {
        '@type': 'ItemList',
        itemListElement: SERVICES.map((srv, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: srv.title,
          url: abs(`/hizmetler/${srv.slug}`),
        })),
      },
    ],
  });
  const services = SERVICES;

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[62vh] flex items-center justify-center overflow-hidden pt-[80px]">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero_construction.jpg')",
          }}
        />
        {/* Dark gradient overlay — ensures full readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/90" />
        {/* Subtle grid texture */}
        <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />

        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-20 animate-fade-in-up">
          <span className="inline-block font-label-lg text-label-lg text-on-primary/70 uppercase tracking-widest mb-4">
            Zümer Mühendislik
          </span>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary mb-6 leading-tight">
            Hizmetlerimiz
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary/80 max-w-2xl mx-auto">
            Geleceğin dünyasını şekillendiren mühendislik ve mimari mükemmeliyet.
          </p>
          {/* Divider accent */}
          <div className="w-16 h-1 bg-on-primary/40 mx-auto mt-8 rounded-full" />
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface">
        <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-8 flex flex-col justify-between hover:-translate-y-1 hover:shadow-md hover:border-primary/30 transition-all duration-300 group"
            >
              <div>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-container/10 text-primary mb-6 group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {srv.icon}
                  </span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-primary mb-4">
                  <a href={`/hizmetler/${srv.slug}`} className="hover:underline">{srv.title}</a>
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6">
                  {srv.desc}
                </p>
              </div>
              <div>
              <ul className="space-y-3 font-body-sm text-body-sm text-on-surface-variant border-t border-outline-variant/10 pt-4">
                {srv.bullets.map((bullet, bidx) => (
                  <li key={bidx} className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary text-lg mt-0.5">check_circle</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <a
                href={`/hizmetler/${srv.slug}`}
                className="mt-6 inline-flex items-center gap-1 font-semibold text-primary hover:underline"
              >
                Detaylı bilgi <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface-container-low border-t border-outline-variant/20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
            Projenizi Beraber Şekillendirelim
          </h3>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Uzman ekibimizle vizyonunuzu gerçeğe dönüştürmek için ilk adımı atın.
          </p>
          <a
            href="/iletisim"
            className="inline-flex items-center justify-center bg-primary text-on-primary font-label-lg text-label-lg px-8 py-4 rounded-DEFAULT hover:bg-secondary transition-colors duration-300"
          >
            BİZİMLE İLETİŞİME GEÇİN
          </a>
        </div>
      </section>
    </div>
  );
}
