import React from 'react';
import { SERVICES } from '../data/services';

export default function Footer() {
  const quickLinks = [
    { name: 'Hizmetler', hash: '/hizmetler' },
    { name: 'Projeler', hash: '/projeler' },
    { name: 'Hizmet Bölgeleri', hash: '/hizmet-bolgeleri' },
    { name: 'Kurumsal', hash: '/kurumsal' },
    { name: 'Blog & Teknik Rehber', hash: '/blog' },
    { name: 'Kariyer', hash: '/kariyer' },
    { name: 'İletişim', hash: '/iletisim' },
  ];

  const legalLinks = [
    { name: 'Gizlilik Politikası', hash: '/gizlilik' },
    { name: 'Kullanım Koşulları', hash: '/kullanim-kosullari' },
    { name: 'KVKK Aydınlatma Metni', hash: '/kvkk' },
    { name: 'Çerez Politikası', hash: '/cerezler' },
  ];

  return (
    <footer className="w-full bg-primary text-on-primary pt-16 pb-8 px-margin-mobile md:px-margin-desktop flex flex-col gap-12 mt-auto border-t border-outline-variant/10">
      {/* Top Footer Section */}
      <div className="max-w-container-max mx-auto w-full grid grid-cols-1 md:grid-cols-5 gap-12">
        {/* Brand Description */}
        <div className="col-span-1 md:col-span-2">
          <a className="flex items-center gap-3 font-display-lg text-headline-md font-black text-on-primary mb-4" href="/">
            <img 
              src="/logo.png" 
              alt="Zümer Mühendislik Logo" 
              className="h-14 w-14 object-contain drop-shadow-sm" 
            />
            <span>Zümer Mühendislik</span>
          </a>
          <p className="mt-4 font-body-md text-body-md text-surface-variant/70 max-w-sm">
            Geleceği İnşa Eden Mühendislik. Küresel ölçekte yenilikçi, sürdürülebilir ve kalıcı altyapı projeleri.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h4 className="font-headline-sm text-headline-sm text-on-primary">Hızlı Bağlantılar</h4>
          <nav className="flex flex-col gap-2">
            {quickLinks.map((link, idx) => (
              <a
                key={idx}
                className="font-body-md text-body-md text-surface-variant/70 hover:text-on-primary transition-colors duration-200"
                href={link.hash}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-4">
          <h4 className="font-headline-sm text-headline-sm text-on-primary">Hizmetlerimiz</h4>
          <nav className="flex flex-col gap-2">
            {SERVICES.map((srv) => (
              <a
                key={srv.slug}
                className="font-body-md text-body-md text-surface-variant/70 hover:text-on-primary transition-colors duration-200"
                href={`/hizmetler/${srv.slug}`}
              >
                {srv.title}
              </a>
            ))}
          </nav>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h4 className="font-headline-sm text-headline-sm text-on-primary">İletişim</h4>
          <div className="flex flex-col gap-2 font-body-md text-body-md text-surface-variant/75 leading-relaxed">
            <a href="mailto:muhendislikzumer@gmail.com" className="hover:text-on-primary transition-colors">
              muhendislikzumer@gmail.com
            </a>
            <a href="tel:+905321532178" className="hover:text-on-primary transition-colors">
              +90 532 153 21 78
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="max-w-container-max mx-auto w-full pt-8 border-t border-surface-variant/20 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <p className="font-body-md text-body-md text-surface-variant/70">
          © 2026 Zümer Mühendislik Tüm Hakları Saklıdır.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          {legalLinks.map((link, idx) => (
            <a
              key={idx}
              className="font-body-md text-body-md text-surface-variant/70 hover:text-on-primary hover:underline transition-colors"
              href={link.hash}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
