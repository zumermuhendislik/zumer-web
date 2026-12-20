import React from 'react';
import { useSeo } from '../seo/useSeo';

export default function NotFound() {
  useSeo({
    title: 'Sayfa Bulunamadı | Zümer Mühendislik',
    description: 'Aradığınız sayfa bulunamadı.',
    path: '/404',
    noindex: true,
  });
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-margin-mobile pt-[120px] pb-20 bg-background">
      <div className="text-center max-w-xl space-y-6">
        <span className="material-symbols-outlined text-6xl text-primary">search_off</span>
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">Sayfa bulunamadı</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Aradığınız sayfa taşınmış ya da kaldırılmış olabilir. Ana sayfaya dönebilir veya hizmetlerimize göz atabilirsiniz.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="/" className="px-6 py-3 rounded-DEFAULT bg-primary text-on-primary font-label-lg">Ana Sayfa</a>
          <a href="/hizmetler" className="px-6 py-3 rounded-DEFAULT border border-primary text-primary font-label-lg">Hizmetlerimiz</a>
        </div>
      </div>
    </section>
  );
}
