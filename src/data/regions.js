// Hizmet bölgeleri. `page: true` olan bölgeler kendi sayfasını alır (/hizmet-bolgeleri/<slug>).
// Yeni bir ile gerçek proje referansı ekledikçe o ili `page: true` yapıp `projectInstitutions` doldurun.
// Referanssız, yalnızca şehir adı değişen sayfalar açmayın (Google bunları düşük kaliteli sayar).

export const REGIONS = [
  {
    slug: 'istanbul',
    name: 'İstanbul',
    primary: true,
    page: true,
    // Projeler listesinden İstanbul'daki işleri seçmek için kurum adları
    projectInstitutions: [
      'Yıldız Teknik Üniversitesi',
      'Vergi Denetim Kurulu Başkanlığı',
      'Harbiye Orduevi',
      'Hazine ve Maliye Bakanlığı',
      'Ayhan Arı Borsa İstanbul MTAL',
      'Eyüp Güzeltepe ASM',
      'Prof. Dr. Mazhar Osman E.A.H.',
      'Türk-Alman Üniversitesi',
      'Ataköy Sektörel-2 Vergi Dairesi',
    ],
  },
  { slug: 'tekirdag', name: 'Tekirdağ', page: false },
  { slug: 'canakkale', name: 'Çanakkale', page: false },
  { slug: 'kocaeli', name: 'Kocaeli', page: false },
  { slug: 'edirne', name: 'Edirne', page: false },
  { slug: 'kirklareli', name: 'Kırklareli', page: false },
  { slug: 'sakarya', name: 'Sakarya', page: false },
  { slug: 'bursa', name: 'Bursa', page: false },
  { slug: 'balikesir', name: 'Balıkesir', page: false },
];

export const getRegion = (slug) => REGIONS.find((r) => r.slug === slug && r.page);
