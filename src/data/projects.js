export const CATEGORIES = [
  { id: 'all', label: 'Tümü', icon: 'apps' },
  { id: 'education', label: 'Eğitim & Laboratuvar', icon: 'school' },
  { id: 'health', label: 'Sağlık', icon: 'local_hospital' },
  { id: 'public', label: 'Kamu & Savunma', icon: 'account_balance' },
  { id: 'safety', label: 'Tahliye Krokisi & İSG', icon: 'emergency' },
];

export const CATEGORY_META = {
  education: { label: 'Eğitim & Laboratuvar', icon: 'school' },
  health: { label: 'Sağlık', icon: 'local_hospital' },
  public: { label: 'Kamu & Savunma', icon: 'account_balance' },
  safety: { label: 'Tahliye Krokisi & İSG', icon: 'emergency' },
};

export const PROJECTS = [
  {
    id: 1,
    title: 'Yıldız Teknik Üniversitesi Makine Fakültesi Temiz Su ve Atık Su Altyapı Sistemleri İmalat ve Montaj İşleri',
    institution: 'Yıldız Teknik Üniversitesi',
    scope: 'Mekanik & Sıhhi Tesisat',
    category: 'education',
    images: [],
  },
  {
    id: 2,
    title: 'Yıldız Teknik Üniversitesi Mimarlık Fakültesi Laboratuvarı Altyapısı Yapımı',
    institution: 'Yıldız Teknik Üniversitesi',
    scope: 'Laboratuvar Altyapısı',
    category: 'education',
    images: [
      {
        src: '/images/projects/ytu-mimarlik-lab-1.jpg',
        alt: 'Yıldız Teknik Üniversitesi Mimarlık Fakültesi Laboratuvarı Altyapısı Yapımı - Kanal ve hizalama uygulaması',
      },
    ],
  },
  {
    id: 3,
    title: 'Tübitak-Slovakya Saas Laboratuvarı Yapımı',
    institution: 'TÜBİTAK',
    scope: 'Laboratuvar Yapımı',
    category: 'education',
    images: [
      {
        src: '/images/projects/tubitak-slovakya-saas-1.jpg',
        alt: 'Tübitak-Slovakya Saas Laboratuvarı Yapımı',
      },
    ],
  },
  {
    id: 4,
    title: 'Yıldız Teknik Üniversitesi Kongre Merkezi Zemin Kaplama ve Parke Sistemleri İmalat ve Montaj İşleri',
    institution: 'Yıldız Teknik Üniversitesi',
    scope: 'Zemin & Parke Uygulaması',
    category: 'education',
    images: [
      {
        src: '/images/projects/ytu-kongre-merkezi-parke-1.jpg',
        alt: 'Yıldız Teknik Üniversitesi Kongre Merkezi Zemin Kaplama ve Parke Sistemleri İmalat ve Montaj İşleri',
      },
    ],
  },
  {
    id: 5,
    title: 'İstanbul Vergi Kaçakçılığı-4 Denetim Daire Başkanlığı Elektrik Altyapısı',
    institution: 'Vergi Denetim Kurulu Başkanlığı',
    scope: 'Elektrik Altyapısı',
    category: 'public',
    images: [],
  },
  {
    id: 6,
    title: 'Harbiye Orduevi Zemin ve Parke İmalatı',
    institution: 'Harbiye Orduevi',
    scope: 'Zemin & Parke İmalatı',
    category: 'public',
    images: [],
  },
  {
    id: 7,
    title: 'Türkiye Hudut ve Sahiller Sağlık Genel Müdürlüğü Muhtelif Tadilat ve Onarım İşleri',
    institution: 'Hudut ve Sahiller Sağlık GM',
    scope: 'Tadilat & Onarım',
    category: 'health',
    images: [],
  },
  {
    id: 8,
    title: 'Milli Savunma Bakanlığı Zemin Revizyonu',
    institution: 'Milli Savunma Bakanlığı',
    scope: 'Zemin Revizyonu & Parke',
    category: 'public',
    images: [
      {
        src: '/images/projects/msb-zemin-revizyonu-1.jpg',
        alt: 'Milli Savunma Bakanlığı Zemin Revizyonu',
      },
    ],
  },
  {
    id: 9,
    title: 'Yıldız Teknik Üniversitesi Gemi İnşaatı ve Denizcilik Fakültesi Acil Durum Tahliye Krokisi',
    institution: 'Yıldız Teknik Üniversitesi',
    scope: 'İSG & Tahliye Krokisi',
    category: 'safety',
    images: [],
  },
  {
    id: 10,
    title: 'Bahçelievler Vergi Dairesi Başkanlığı Sağlık Birimi ve Muayene Alanları İnşaat, Tadilat ve Dekorasyon Uygulamaları',
    institution: 'Hazine ve Maliye Bakanlığı',
    scope: 'İç Mekan & Yapım',
    category: 'public',
    images: [],
  },
  {
    id: 11,
    title: 'Muş İl Sağlık Müdürlüğü İhata Duvarı Yapımı',
    institution: 'Muş İl Sağlık Müdürlüğü',
    scope: 'Çevre & İhata Duvarı',
    category: 'health',
    images: [],
  },
  {
    id: 12,
    title: 'Ayhan Arı Borsa İstanbul Mesleki ve Teknik Anadolu Lisesi Sınıfların Bakım Onarım Tadilat İşleri',
    institution: 'Ayhan Arı Borsa İstanbul MTAL',
    scope: 'Bakım, Onarım & Tadilat',
    category: 'education',
    images: [],
  },
  {
    id: 13,
    title: 'Eyüp Güzeltepe ASM Bina Geneli Boya ve Tadilat İşleri',
    institution: 'Eyüp Güzeltepe ASM',
    scope: 'Boya & Tadilat',
    category: 'health',
    images: [
      {
        src: '/images/projects/eyup-guzeltepe-asm-1.jpg',
        alt: 'Eyüp Güzeltepe ASM Bina Geneli Boya ve Tadilat İşleri',
      },
    ],
  },
  {
    id: 14,
    title: 'Prof. Dr. Mazhar Osman Ruh Sağlığı ve Sinir Hastalıkları E.A.H. – Psikiyatri Acil Islak Hacim Yenileme ve Sıhhi Tesisat Uygulamaları',
    institution: 'Prof. Dr. Mazhar Osman E.A.H.',
    scope: 'Islak Hacim Yenileme',
    category: 'health',
    images: [],
  },
  {
    id: 15,
    title: 'Prof. Dr. Mazhar Osman Ruh Sağlığı ve Sinir Hastalıkları E.A.H. Diş Periapikal Görüntüleme Odası Kurşun Kaplama',
    institution: 'Prof. Dr. Mazhar Osman E.A.H.',
    scope: 'Radyasyon Zırhlama',
    category: 'health',
    images: [
      {
        src: '/images/projects/mazhar-osman-kursun-kaplama-1.jpg',
        alt: 'Prof. Dr. Mazhar Osman E.A.H. Diş Periapikal Görüntüleme Odası duvar kurşun kaplama uygulaması',
        position: 'center 35%',
      },
    ],
  },
  {
    id: 16,
    title: 'Türk-Alman Üniversitesi Otopark Elektrik Altyapısı ve Enerji Dağıtım Sistemleri İmalatı',
    institution: 'Türk-Alman Üniversitesi',
    scope: 'Elektrik Altyapısı',
    category: 'education',
    images: [
      {
        src: '/images/projects/turk-alman-otopark-1.jpg',
        alt: 'Türk-Alman Üniversitesi Otopark Elektrik Altyapısı ve Enerji Dağıtım Sistemleri İmalatı',
      },
    ],
  },
  {
    id: 17,
    title: 'Ataköy Sektörel-2 Vergi Dairesi Acil Durum Tahliye Krokisi',
    institution: 'Ataköy Sektörel-2 Vergi Dairesi',
    scope: 'İSG & Tahliye Krokisi',
    category: 'safety',
    images: [
      {
        src: '/images/projects/atakoy-sektorel-2-tahliye-krokisi-1.jpg',
        alt: 'Vergi Denetim Kurulu Başkanlığı İstanbul Sektörel-2 Denetim Daire Başkanlığı Acil Durum Tahliye Krokisi',
        position: 'center 38%',
      },
    ],
  },
  {
    id: 18,
    title: 'Yıldız Teknik Üniversitesi Beşiktaş Kampüsü Geneli Acil Durum Tahliye Krokisi',
    institution: 'Yıldız Teknik Üniversitesi',
    scope: 'İSG & Tahliye Krokisi',
    category: 'safety',
    images: [
      {
        src: '/images/projects/ytu-besiktas-tahliye-krokisi-1.jpg',
        alt: 'Yıldız Teknik Üniversitesi Beşiktaş Kampüsü A Blok Braille Destekli Acil Durum ve Yangın Tahliye Krokisi',
        fit: 'contain',
      },
    ],
  },
];

export const REFERENCE_INSTITUTIONS = [
  'Yıldız Teknik Üniversitesi',
  'TÜBİTAK',
  'Milli Savunma Bakanlığı',
  'Hazine ve Maliye Bakanlığı',
  'Türk-Alman Üniversitesi',
  'Harbiye Orduevi',
  'Sağlık Bakanlığı',
  'Muş İl Sağlık Müdürlüğü',
];
