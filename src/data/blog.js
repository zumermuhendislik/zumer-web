export const BLOG_CATEGORIES = [
  { id: 'all', label: 'Tümü', icon: 'apps' },
  { id: 'safety', label: 'İSG & Tahliye', icon: 'emergency' },
  { id: 'health', label: 'Sağlık Yapıları', icon: 'local_hospital' },
  { id: 'infrastructure', label: 'Altyapı & Tesisat', icon: 'engineering' },
  { id: 'renovation', label: 'Zemin & Tadilat', icon: 'layers' },
];

export const BLOG_POSTS = [
  {
    id: 'acil-durum-tahliye-krokisi-rehberi',
    title: 'Acil Durum Tahliye Krokisi Nasıl Hazırlanır? Mevzuat ve Uygulama Rehberi',
    excerpt:
      'Üniversiteler, kamu binaları ve kurumsal tesislerde Binaların Yangından Korunması Hakkında Yönetmelik ile İSG standartlarına uygun tahliye krokisi çiziminin temel kuralları.',
    category: 'safety',
    categoryLabel: 'İSG & Tahliye',
    readTime: '5 dk okuma',
    date: 'Aralık 2026',
    image: '/images/projects/ytu-besiktas-tahliye-krokisi-1.jpg',
    imageAlt: 'Yıldız Teknik Üniversitesi A Blok Braille destekli acil durum ve yangın tahliye krokisi örneği',
    imageFit: 'contain',
    sections: [
      {
        heading: 'Neden Profesyonel Tahliye Krokisi Gereklidir?',
        body: 'Acil durum tahliye krokileri; yangın, deprem veya tahliye gerektiren herhangi bir olayda bina kullanıcılarının en güvenli ve en kısa çıkış rotasına yönelmesini sağlar. Eksik, güncel olmayan veya ölçek dışı krokiler hem can güvenliği riski doğurur hem de denetimlerde uygunsuzluk oluşturur.',
      },
      {
        heading: 'Krokide Mutlaka Yer Alması Gereken Öğeler',
        bullets: [
          'Kullanıcının bulunduğu konumu net gösteren “Buradasınız” işareti',
          'Ana ve alternatif kaçış yolları ile acil çıkış kapıları',
          'Yangın söndürme tüpleri, yangın dolapları, butonlar ve alarm noktaları',
          'Elektrik panoları, doğalgaz ve su ana vanalarının konumları',
          'İlk yardım dolabı, sedye ve toplanma alanı yönlendirmeleri',
        ],
      },
      {
        heading: 'Uygulama ve Montaj Standartları',
        body: 'Krokiler, asıldığı duvarın yönüne göre doğru oryantasyonda (bakış açısıyla uyumlu) hazırlanmalı; her katın ana giriş, koridor kavşağı ve merdiven holleri gibi görünür noktalarına göz hizasında yerleştirilmelidir. Büyük kampüslerde bina bazlı ve kampüs geneli planların birbirini tamamlaması gerekir.',
      },
    ],
  },
  {
    id: 'dis-goruntuleme-odasi-kursun-kaplama',
    title: 'Diş ve Radyoloji Görüntüleme Odalarında Kurşun Kaplama (Radyasyon Zırhlama)',
    excerpt:
      'Periapikal ve panoramik röntgen odalarında radyasyon güvenliği sağlamak için duvar, kapı ve cam bölmelerde doğru kurşun kaplama uygulama adımları.',
    category: 'health',
    categoryLabel: 'Sağlık Yapıları',
    readTime: '4 dk okuma',
    date: 'Kasım 2026',
    image: '/images/projects/mazhar-osman-kursun-kaplama-1.jpg',
    imageAlt: 'Prof. Dr. Mazhar Osman E.A.H. diş periapikal görüntüleme odası kurşun kaplama saha uygulaması',
    imagePosition: 'center 35%',
    sections: [
      {
        heading: 'Radyasyon Zırhlama Neden Kritik?',
        body: 'Sağlık kuruluşlarındaki diş periapikal ve radyoloji görüntüleme odaları, çevresinde görev yapan personel ve bekleyen hastalar açısından sızıntı radyasyona karşı projeye uygun şekilde zırhlanmalıdır. Doğru hesaplanmamış veya ek yerlerinde boşluk bırakılmış kaplamalar beklenen korumayı sağlamaz.',
      },
      {
        heading: 'Uygulamada Dikkat Edilmesi Gereken Teknik Noktalar',
        bullets: [
          'Kurşun levha kalınlığının cihaz tipi ve teknik şartnameye göre belirlenmesi',
          'Levha birleşim noktalarının sızdırmaz bindirmeyle kapatılması',
          'Kapı kasası, kanat ve eşik bölgelerinde kesintisiz zırhlama sürekliliği',
          'Gözlem camlarında eşdeğer koruma sağlayan kurşunlu cam kullanımı',
          'Elektrik buat ve tesisat geçişlerinin koruyucu plakalarla desteklenmesi',
        ],
        image: '/images/projects/mazhar-osman-kursun-kaplama-1.jpg',
        imageAlt: 'Prof. Dr. Mazhar Osman E.A.H. duvar kurşun kaplama (radyasyon zırhlama) saha uygulaması',
        imageCaption: 'Saha uygulaması: Prof. Dr. Mazhar Osman E.A.H. diş periapikal görüntüleme odasında bindirmeli kurşun levha montajı.',
      },
      {
        heading: 'Teslim Öncesi Kontrol',
        body: 'Uygulama tamamlandıktan sonra yüzey kaplamaları yapılmadan önce tüm birleşim ve montaj noktalarının gözle ve ölçümle doğrulanması gerekir. Böylece hem yönetmelik uyumu hem de uzun yıllar güvenli işletme garanti altına alınır.',
      },
    ],
  },
  {
    id: 'laboratuvar-altyapi-ve-tesisat-planlamasi',
    title: 'Üniversite ve Ar-Ge Laboratuvarlarında Altyapı Planlamasının 5 Altın Kuralı',
    excerpt:
      'Temiz su, atık su giderleri, enerji dağıtımı ve kanalizasyon sistemlerinin laboratuvar güvenliği ve esnekliği açısından doğru tasarlanması.',
    category: 'infrastructure',
    categoryLabel: 'Altyapı & Tesisat',
    readTime: '6 dk okuma',
    date: 'Kasım 2026',
    image: '/images/projects/tubitak-slovakya-saas-1.jpg',
    imageAlt: 'Modern araştırma laboratuvarı altyapısı ve çalışma tezgahları',
    sections: [
      {
        heading: 'Standart Ofis Tesisatından Farkı',
        body: 'Eğitim ve araştırma laboratuvarları, standart yapılara göre çok daha yüksek güvenlik, kimyasal dayanım ve bakım erişilebilirliği gerektirir. Temiz su, gider, enerji ve zayıf akım hatlarının bir arada ve çakışmadan planlanması projenin ömrünü doğrudan uzatır.',
      },
      {
        heading: 'Başarılı Bir Laboratuvar Altyapısı İçin 5 Kriter',
        bullets: [
          'Kimyasal ve termal dayanımlı boru ve ekipman seçimi',
          'Gelecekteki cihaz değişimlerine uyum sağlayan modüler kanal ve buat sistemleri',
          'Islak ve elektrik hatlarının yönetmeliklere uygun güvenli ayrımı',
          'Kolay müdahale edilebilir kesme vanaları ve sigorta grupları',
          'Etiketleme ve güncel uygulama (as-built) projesi teslimi',
        ],
      },
      {
        heading: 'Saha Koordinasyonu',
        body: 'Mekanik ve elektrik ekiplerinin aynı çizim üzerinden, lazer hizalama ve milimetrik montaj disipliniyle çalışması; teslim sonrası sızıntı, arıza ve tekrar imalat maliyetlerini ortadan kaldırır.',
      },
    ],
  },
  {
    id: 'kurumsal-yapilarda-zemin-ve-parke-secimi',
    title: 'Kongre Merkezleri ve Kamu Binalarında Zemin Kaplama ve Parke Seçimi',
    excerpt:
      'Yüksek yaya trafiğine sahip salonlarda dayanıklılık, akustik konfor ve uzun ömürlü bakım için doğru zemin ve parke sistemi kriterleri.',
    category: 'renovation',
    categoryLabel: 'Zemin & Tadilat',
    readTime: '4 dk okuma',
    date: 'Ekim 2026',
    image: '/images/projects/msb-zemin-revizyonu-1.jpg',
    imageAlt: 'Kurumsal konferans salonu zemin ve parke revizyonu',
    sections: [
      {
        heading: 'Yüksek Trafikli Alanlarda Doğru Malzeme',
        body: 'Kongre merkezleri, konferans salonları ve kamu hizmet binalarında zeminler yoğun kullanıma maruz kalır. Seçilecek malzemenin yalnızca estetik açıdan değil; aşınma sınıfı, darbe dayanımı, temizlik kolaylığı ve akustik performansı açısından da değerlendirilmesi gerekir.',
      },
      {
        heading: 'Uygulama Kalitesini Belirleyen Adımlar',
        bullets: [
          'Alt zemin nem ölçümü ve şap yüzey düzgünlüğünün sağlanması',
          'Doğru şilte veya yapıştırıcı sistemiyle ses ve titreşim yalıtımı',
          'Genleşme paylarının salon ölçülerine göre hassas bırakılması',
          'Geçiş profilleri ve süpürgelik detaylarında kusursuz işçilik',
        ],
      },
      {
        heading: 'Revizyon ve Uzun Ömür',
        body: 'Mevcut ahşap veya lamine zeminlerin doğru zamanda zımparalanıp yenilenmesi veya bölgesel revizyonu, komple yenileme maliyetini düşürürken mekanın ilk günkü kurumsal görünümünü geri kazandırır.',
      },
    ],
  },
];
