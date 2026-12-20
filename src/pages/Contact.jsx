import React from 'react';
import { useSeo } from '../seo/useSeo';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  useSeo({
    title: 'İletişim ve Teklif | Zümer Mühendislik',
    description: 'Projeniz için keşif ve teklif almak üzere Zümer Mühendislik ile iletişime geçin. Telefon, e-posta ve WhatsApp ile ulaşın.',
    path: '/iletisim',
  });
  return (
    <div className="w-full bg-background">
      {/* Unified Corporate Hero */}
      <header className="relative w-full min-h-[48vh] flex items-end overflow-hidden bg-primary pt-[120px] pb-16 md:pb-24">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/hero_architecture.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/70" />
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
        <div className="max-w-container-max w-full mx-auto px-margin-mobile md:px-margin-desktop relative z-10 animate-fade-in-up">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[1px] bg-on-primary/50" />
              <span className="font-label-lg text-xs md:text-sm text-on-primary/80 uppercase tracking-[0.2em]">
                Zümer Mühendislik
              </span>
            </div>
            <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary tracking-tight mb-5 leading-tight">
              Bizimle İletişime Geçin
            </h1>
            <p className="font-body-lg text-base md:text-lg text-inverse-on-surface/90 max-w-2xl leading-relaxed">
              Kurumsal talepleriniz, teknik keşif ve proje teklifleri hakkında uzman ekibimizle görüşmek için formu doldurun veya doğrudan iletişim kanallarımızdan ulaşın.
            </p>
          </div>
        </div>
      </header>

      {/* Contact Section Split Layout */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter">
          {/* Left Column: Contact Details & Visual Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="bg-surface-container-lowest border border-outline-variant/20 p-8 rounded-xl shadow-sm">
              <h2 className="font-headline-md text-2xl md:text-headline-md text-primary mb-8 border-b border-outline-variant/20 pb-4">
                İletişim Bilgileri
              </h2>
              <ul className="space-y-7">
                <li className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-on-primary text-primary transition-colors">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-on-surface mb-1 uppercase tracking-widest text-xs">
                      Telefon
                    </h3>
                    <a
                      href="tel:+905321532178"
                      className="font-body-lg text-body-lg text-on-surface-variant hover:text-primary transition-colors"
                    >
                      +90 532 153 21 78
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-on-primary text-primary transition-colors">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-on-surface mb-1 uppercase tracking-widest text-xs">
                      E-Posta
                    </h3>
                    <a
                      href="mailto:muhendislikzumer@gmail.com"
                      className="font-body-lg text-body-lg text-on-surface-variant hover:text-primary transition-colors break-all"
                    >
                      muhendislikzumer@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-lg bg-[#128C7E]/15 text-[#128C7E] flex items-center justify-center flex-shrink-0 group-hover:bg-[#128C7E] group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined">chat</span>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-on-surface mb-1 uppercase tracking-widest text-xs">
                      Hızlı Destek
                    </h3>
                    <a
                      href="https://wa.me/905321532178?text=Merhaba%20Z%C3%BCmer%20M%C3%BChendislik%2C%20bilgi%20almak%20istiyorum."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body-lg text-base font-medium text-[#128C7E] hover:underline"
                    >
                      WhatsApp ile Mesaj Gönder
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Visual Card */}
            <div className="relative w-full h-64 bg-surface-container overflow-hidden rounded-xl border border-outline-variant/20 shadow-sm">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                style={{
                  backgroundImage: "url('/images/corporate_vision.jpg')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent"></div>
              <a
                href="/projeler"
                className="absolute bottom-5 left-5 right-5 flex items-center justify-between z-10 text-on-primary group"
              >
                <div>
                  <span className="text-xs uppercase tracking-widest text-on-primary/75 block">
                    Portföy
                  </span>
                  <span className="font-label-lg text-base font-semibold">
                    Tamamlanan Projeleri İncele
                  </span>
                </div>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-12 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
            <div className="absolute -right-12 -bottom-16 opacity-[0.03] text-[220px] font-display-lg font-bold leading-none select-none pointer-events-none text-primary">
              Z
            </div>
            <h2 className="font-headline-sm text-headline-sm text-primary mb-8">
              Dijital İletişim Formu
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
