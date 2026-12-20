// Hizmet sayfaları için içerik. Her kayıt /hizmetler/:slug adresinde ayrı bir sayfa üretir.
// NOT: Metinler genel mühendislik bilgisine dayanır; firma belgeleri, yetki ve süre gibi
// bağlayıcı beyanlar bilerek yazılmamıştır. Yayından önce gözden geçirin.

export const SERVICES = [
  {
    slug: 'mimari-ve-statik-proje',
    title: 'Mimari ve Statik Proje Çizimi',
    icon: 'architecture',
    metaTitle: 'Mimari ve Statik Proje Çizimi | Zümer Mühendislik',
    metaDescription:
      'Yönetmeliklere uygun mimari uygulama projesi, statik hesap raporu ve detay çizimleri. Kamu, eğitim ve sağlık yapıları için BIM destekli proje hizmeti.',
    desc: 'Modern mimari ve mühendislik prensiplerine uygun, güvenli, estetik ve işlevsel statik proje ve mimari çizimler gerçekleştiriyoruz.',
    bullets: [
      'BIM ve 3D Modelleme Uygulamaları',
      'Statik Hesap Raporları ve Analizler',
      'Uygulama ve Detay Projeleri',
    ],
    intro:
      'Bir yapının güvenliği ve maliyeti, büyük ölçüde proje aşamasında belirlenir. Mimari ve statik projeleri; yürürlükteki deprem yönetmeliği, ilgili TS standartları ve idarenin şartnamesiyle uyumlu, sahada uygulanabilir ve denetimden sorunsuz geçecek şekilde hazırlıyoruz.',
    scope: [
      'Mimari vaziyet planı, kat planları, kesit ve görünüşler',
      'Statik hesap raporu ve betonarme/çelik uygulama projeleri',
      'Uygulama detayları (kaplama, cephe, ıslak hacim, merdiven vb.)',
      'Mevcut yapılar için rölöve ve tadilat projeleri',
      '3D model ve BIM tabanlı çakışma kontrolü',
    ],
    process: [
      { title: 'İhtiyaç ve veri toplama', desc: 'İmar durumu, zemin verileri, idare şartnamesi ve kullanıcı ihtiyaçlarının netleştirilmesi.' },
      { title: 'Ön tasarım', desc: 'Yerleşim ve strüktürel sistem alternatiflerinin hazırlanması ve onaya sunulması.' },
      { title: 'Uygulama projesi', desc: 'Hesapların tamamlanması, detay ve metraj çizimlerinin üretilmesi.' },
      { title: 'Teslim ve saha desteği', desc: 'Projelerin teslimi, onay süreçleri ve uygulama sırasında teknik destek.' },
    ],
    audience: 'Kamu kurumları, üniversiteler, sağlık tesisleri, özel işletmeler ve yapı sahipleri.',
    faqs: [
      {
        q: 'Statik proje hangi aşamada hazırlanmalıdır?',
        a: 'Zemin etüdü tamamlandıktan ve mimari ön tasarım netleştikten sonra hazırlanır. Zemin verisi olmadan yapılan statik çözümler sonradan revizyon gerektirebilir.',
      },
      {
        q: 'Mevcut bir binanın tadilat projesini de çiziyor musunuz?',
        a: 'Evet. Mevcut yapının rölövesi çıkarılır, taşıyıcı sisteme müdahale olup olmadığı değerlendirilir ve tadilat projesi buna göre hazırlanır.',
      },
      {
        q: 'Proje süresi ne kadardır?',
        a: 'Süre; yapının büyüklüğüne, mevcut verilerin eksiksizliğine ve onay sürecine göre değişir. Keşif sonrasında size net bir takvim sunuyoruz.',
      },
    ],
    projectCategory: 'public',
  },
  {
    slug: 'acil-durum-tahliye-krokisi',
    title: 'Acil Durum Tahliye Kroki Çizimi',
    icon: 'draw',
    metaTitle: 'Acil Durum Tahliye Krokisi Çizimi | Zümer Mühendislik',
    metaDescription:
      'Yangın ve acil durum tahliye krokisi çizimi: mevzuata uygun, Braille destekli, bina ve kampüs ölçeğinde profesyonel kroki hizmeti.',
    desc: 'Yapılarınızın iş güvenliği ve yangın yönetmeliklerine tam uyumlu, anlaşılır ve profesyonel acil durum tahliye krokilerini çiziyoruz.',
    bullets: [
      'Yangın ve Kaçış Yolları Belirleme',
      'İş Sağlığı ve Güvenliği Standartları',
      'Mimari Plan Tabanlı Çizimler',
    ],
    intro:
      'Acil durum tahliye krokisi, bir olay anında bina kullanıcılarının en güvenli çıkışa yönelmesini sağlayan en önemli görsel araçtır. Kurumunuzun mimari planlarından yola çıkarak, her kata ve her bölüme özel, ölçeğe ve yönelime uygun krokiler hazırlıyoruz.',
    scope: [
      '“Buradasınız” noktası, ana ve alternatif kaçış yolları',
      'Yangın tüpü, yangın dolabı, alarm butonu ve acil çıkış işaretleri',
      'Toplanma alanı ve ilk yardım noktalarının gösterimi',
      'Braille destekli ve görme engelli kullanıcılara uygun krokiler',
      'Bina bazlı ve kampüs genelini kapsayan kroki setleri',
    ],
    process: [
      { title: 'Plan ve saha bilgisi', desc: 'Güncel mimari planların alınması, gerekirse sahada ekipman konumlarının kontrolü.' },
      { title: 'Çizim', desc: 'Her kat için doğru yönelimde, standart sembollerle kroki çizimi.' },
      { title: 'Onay', desc: 'İdare ve İSG uzmanı geri bildirimleriyle revizyon ve nihai onay.' },
      { title: 'Baskı ve montaj bilgisi', desc: 'Baskıya hazır dosyaların ve asılacak noktaların teslimi.' },
    ],
    audience: 'Üniversiteler, kamu binaları, hastaneler, okullar, fabrikalar ve iş yerleri.',
    faqs: [
      {
        q: 'Tahliye krokisi yasal olarak zorunlu mu?',
        a: 'İş sağlığı ve güvenliği ile yangından korunma mevzuatı, işyerlerinde acil durum planlarının ve yönlendirmelerin bulunmasını öngörür. Kurumunuz için kapsamı ilgili İSG uzmanınızla birlikte teyit etmenizi öneririz.',
      },
      {
        q: 'Kroki hangi sıklıkla güncellenmelidir?',
        a: 'Kat planında, kullanım amacında veya ekipman konumlarında değişiklik olduğunda güncellenmelidir. Bu nedenle krokilerin kaynak dosyalarını da size teslim ediyoruz.',
      },
      {
        q: 'Birden fazla binası olan kampüsler için çalışıyor musunuz?',
        a: 'Evet. Bina bazlı krokilerin yanında kampüs geneli planı da birbirini tamamlayacak şekilde hazırlıyoruz.',
      },
    ],
    projectCategory: 'safety',
    relatedBlog: 'acil-durum-tahliye-krokisi-rehberi',
  },
  {
    slug: 'mekan-planlama',
    title: 'Mekan Planlama',
    icon: 'space_dashboard',
    metaTitle: 'Mekan Planlama ve İç Mimari Yerleşim | Zümer Mühendislik',
    metaDescription:
      'Ofis, laboratuvar, eğitim ve sağlık alanları için kullanım analizi, ergonomi ve yerleşim planlaması. Verimli ve işlevsel mekan tasarımı.',
    desc: 'İç ve dış mekanları, kullanım amaçlarına en uygun şekilde analiz ederek ergonomik, estetik ve maksimum verimlilik sunacak tasarımlar yapıyoruz.',
    bullets: [
      'Kullanım Alanı Analizleri',
      'Ergonomi ve Fonksiyonellik Tasarımı',
      'İç Mimari ve Yerleşim Planları',
    ],
    intro:
      'İyi planlanmış bir mekan, kullanıcıların işini kolaylaştırır; kötü planlanmış bir mekan ise her gün küçük kayıplar yaratır. Kullanım senaryolarını, insan akışını ve teknik altyapı ihtiyaçlarını birlikte ele alarak işlevsel yerleşim planları hazırlıyoruz.',
    scope: [
      'Mevcut kullanım ve kapasite analizi',
      'Ofis, laboratuvar, derslik ve poliklinik yerleşim planları',
      'Ergonomi, erişilebilirlik ve sirkülasyon düzenlemesi',
      'Mobilya, donatı ve teknik altyapı koordinasyonu',
      'Uygulamaya hazır iç mimari detaylar',
    ],
    process: [
      { title: 'Analiz', desc: 'Kullanıcılar, faaliyetler ve mevcut sorunların belirlenmesi.' },
      { title: 'Alternatif yerleşimler', desc: 'Farklı düzen seçeneklerinin plan üzerinde karşılaştırılması.' },
      { title: 'Detaylandırma', desc: 'Seçilen çözümün ölçülü planlara ve donatı listelerine dönüştürülmesi.' },
      { title: 'Uygulama', desc: 'İstenirse uygulamanın da kurumunuz adına yürütülmesi.' },
    ],
    audience: 'Kamu kurumları, üniversiteler, sağlık kuruluşları ve işletmeler.',
    faqs: [
      {
        q: 'Mekan planlaması sadece yeni yapılar için mi yapılır?',
        a: 'Hayır. Mevcut bir alanın daha verimli kullanılması için de yapılır; çoğu zaman duvar yıkmadan yalnızca yerleşim değişikliğiyle ciddi kazanım sağlanabilir.',
      },
      {
        q: 'Tasarım sonrası uygulamayı da yapıyor musunuz?',
        a: 'Evet, tadilat ve altyapı uygulamalarını tasarımla birlikte yürütebiliyoruz. Bu, proje ile saha arasındaki kopukluğu önler.',
      },
    ],
    projectCategory: 'education',
  },
  {
    slug: 'anahtar-teslim-insaat',
    title: 'Anahtar Teslim İnşaat',
    icon: 'foundation',
    metaTitle: 'Anahtar Teslim İnşaat ve Taahhüt | Zümer Mühendislik',
    metaDescription:
      'Planlamadan teslime tek sorumlu: anahtar teslim inşaat, taahhüt, proje yönetimi, kalite kontrol ve iş güvenliği. Kamu ve kurumsal yapılar için.',
    desc: 'Planlama aşamasından teslime kadar tüm süreci titizlikle yönetiyor, söz verdiğimiz sürede ve en yüksek kalitede yaşam alanları inşa ediyoruz.',
    bullets: [
      'Proje Yönetimi ve Koordinasyon',
      'Kalite Kontrol ve Güvence',
      'İş Sağlığı ve Güvenliği Standartları',
    ],
    intro:
      'Anahtar teslim modelde proje, malzeme, işçilik ve koordinasyon tek bir sorumluluk altında toplanır. Böylece bütçe, takvim ve kalite açısından tek muhatabınız olur; birden fazla taşeron arasında kaybolan sorumlulukların önüne geçilir.',
    scope: [
      'Proje yönetimi, iş programı ve bütçe kontrolü',
      'Kaba inşaat, ince işler, mekanik ve elektrik tesisat koordinasyonu',
      'Malzeme seçimi, tedarik ve kalite kontrol',
      'İş sağlığı ve güvenliği planı ve saha denetimi',
      'Geçici ve kesin kabul süreçleri, teslim dokümanları',
    ],
    process: [
      { title: 'Keşif ve teklif', desc: 'Kapsamın, metrajların ve şartnamenin netleştirilerek şeffaf bir teklif sunulması.' },
      { title: 'Planlama', desc: 'İş programı, tedarik planı ve saha organizasyonunun hazırlanması.' },
      { title: 'Uygulama', desc: 'Kalite kontrol ve düzenli raporlama eşliğinde imalatın yürütülmesi.' },
      { title: 'Kabul ve teslim', desc: 'Eksik/kusur listesinin kapatılması ve belgelerle birlikte teslim.' },
    ],
    audience: 'Kamu kurumları, üniversiteler, sağlık tesisleri ve kurumsal yatırımcılar.',
    faqs: [
      {
        q: 'Anahtar teslim ile klasik taahhüt arasındaki fark nedir?',
        a: 'Anahtar teslimde proje, imalat ve koordinasyon tek yüklenici sorumluluğundadır. İşveren yalnızca hedefi ve bütçeyi belirler, süreç yüklenici tarafından yönetilir.',
      },
      {
        q: 'Kamu ihalelerine katılıyor musunuz?',
        a: 'Kamu kurumları ve üniversiteler için gerçekleştirdiğimiz projeleri referanslar sayfamızda görebilirsiniz. Güncel ihale ve teklif talepleriniz için bizimle iletişime geçebilirsiniz.',
      },
    ],
    projectCategory: 'public',
  },
  {
    slug: 'kentsel-donusum',
    title: 'Kentsel Dönüşüm',
    icon: 'location_city',
    metaTitle: 'Kentsel Dönüşüm ve Riskli Yapı Danışmanlığı | Zümer Mühendislik',
    metaDescription:
      'Riskli yapı sürecinin teknik yönetimi, deprem yönetmeliğine uygun yeni yapı projeleri ve yasal süreç danışmanlığı. Güvenli ve modern yapılar için.',
    desc: 'Eski ve riskli yapıları deprem yönetmeliğine uygun, güvenli ve modern yaşam komplekslerine dönüştürüyoruz.',
    bullets: [
      'Riskli Yapı Tespiti ve Raporlama',
      'Yasal Süreç Yönetimi ve Danışmanlık',
      'Sürdürülebilir Şehir Planlaması',
    ],
    intro:
      'Kentsel dönüşüm; teknik, hukuki ve sosyal boyutu olan, kat maliklerinin ortak karar vermesini gerektiren bir süreçtir. Sürecin teknik tarafını anlaşılır biçimde yöneterek hak sahiplerinin doğru karar vermesine yardımcı oluyoruz.',
    scope: [
      'Mevcut yapı için ön değerlendirme ve yönlendirme',
      'Riskli yapı tespit sürecinin teknik koordinasyonu',
      'Yıkım ve yeniden yapım için mimari ve statik proje',
      'Kat malikleri toplantıları için teknik bilgilendirme',
      'İnşaat sürecinin yönetimi ve teslimi',
    ],
    process: [
      { title: 'Ön değerlendirme', desc: 'Binanın durumunun, imar ve mülkiyet yapısının incelenmesi.' },
      { title: 'Tespit ve karar', desc: 'Yetkili kuruluşlarca yapılan tespit sürecinin takibi ve maliklerle istişare.' },
      { title: 'Proje', desc: 'Yeni yapının mimari ve statik projelerinin hazırlanması.' },
      { title: 'Yapım ve teslim', desc: 'İnşaatın yönetilmesi ve konutların teslim edilmesi.' },
    ],
    audience: 'Bina yöneticileri, kat malikleri, kooperatifler ve yatırımcılar.',
    faqs: [
      {
        q: 'Binamın riskli olup olmadığını nasıl öğrenirim?',
        a: 'Riskli yapı tespiti, yetkilendirilmiş kuruluşlar tarafından mevzuat çerçevesinde yapılır. Başvuru sürecinde size teknik olarak yol gösterebiliriz.',
      },
      {
        q: 'Süreç ne kadar sürer?',
        a: 'Maliklerin mutabakatı, ruhsat işlemleri ve yapının büyüklüğüne göre değişir. İlk görüşmede binanıza özel yaklaşık bir takvim çıkarabiliriz.',
      },
    ],
    projectCategory: 'public',
  },
  {
    slug: 'sondaj-zemin-etut',
    title: 'Sondaj Zemin Etüt İşleri',
    icon: 'construction',
    metaTitle: 'Sondaj ve Zemin Etüdü Hizmeti | Zümer Mühendislik',
    metaDescription:
      'Zemin sondajı, numune alımı, jeolojik-jeoteknik etüt ve zemin raporlama hizmetleri. Güvenli temel ve statik proje için doğru zemin verisi.',
    desc: 'Deprem güvenliği ve statik projelerin en kritik aşaması olan zemin sondajı, jeolojik-jeoteknik etüt ve zemin mekaniği çalışmalarını profesyonelce yapıyoruz.',
    bullets: [
      'Zemin Sondaj ve Numune Alımı',
      'Jeolojik ve Jeoteknik Raporlama',
      'Laboratuvar Analizleri ve Raporlama',
    ],
    intro:
      'Güvenli bir temel, zemini doğru tanımakla başlar. Sondaj, arazi deneyleri ve laboratuvar analizleriyle zeminin taşıma gücünü ve davranışını belirliyor; bu verileri statik projede doğrudan kullanılabilecek raporlara dönüştürüyoruz.',
    scope: [
      'Sondaj lokasyonlarının belirlenmesi ve sondaj uygulaması',
      'Standart penetrasyon deneyi ve numune alımı',
      'Laboratuvar deneyleri ve zemin sınıflandırması',
      'Jeolojik ve jeoteknik etüt raporu',
      'Temel önerisi ve taşıma gücü değerlendirmesi',
    ],
    process: [
      { title: 'Ön inceleme', desc: 'Parsel, çevre ve mevcut jeolojik verilerin değerlendirilmesi.' },
      { title: 'Saha çalışması', desc: 'Sondajların açılması, deneylerin yapılması ve numunelerin alınması.' },
      { title: 'Laboratuvar', desc: 'Numunelerin deneylerinin yapılması ve verilerin işlenmesi.' },
      { title: 'Raporlama', desc: 'Etüt raporunun hazırlanması ve statik proje ekibine teslimi.' },
    ],
    audience: 'Yapı sahipleri, müteahhitler, proje büroları ve kamu kurumları.',
    faqs: [
      {
        q: 'Zemin etüdü neden gereklidir?',
        a: 'Temel tipinin ve taşıyıcı sistemin güvenli şekilde tasarlanabilmesi için zeminin özelliklerinin bilinmesi gerekir. Bu, depreme dayanıklı yapı tasarımının ilk adımıdır.',
      },
      {
        q: 'Kaç sondaj açılması gerekir?',
        a: 'Sayı ve derinlik; yapının büyüklüğüne, kat adedine ve zemin koşullarına göre mevzuat çerçevesinde belirlenir. Parselinizi inceleyerek size öneride bulunuruz.',
      },
    ],
    projectCategory: 'public',
  },
  {
    slug: 'laboratuvar-ve-altyapi-isleri',
    title: 'Laboratuvar, Mekanik ve Elektrik Altyapı İşleri',
    icon: 'plumbing',
    metaTitle: 'Laboratuvar ve Altyapı İşleri (Tesisat, Elektrik) | Zümer Mühendislik',
    metaDescription:
      'Üniversite ve Ar-Ge laboratuvarları, temiz su ve atık su sistemleri, sıhhi tesisat ve elektrik altyapısı imalat ve montaj işleri.',
    desc: 'Temiz/atık su tesisatı, laboratuvar altyapısı ve enerji dağıtım sistemlerinin imalat ve montajını yapıyoruz.',
    bullets: [
      'Laboratuvar Altyapısı Yapımı',
      'Temiz Su ve Atık Su Sistemleri',
      'Elektrik Altyapı ve Pano Montajı',
    ],
    intro:
      'Laboratuvarlar ve eğitim yapıları; su, atık su, enerji ve havalandırma altyapısının birlikte düşünülmesini gerektirir. Üniversiteler ve kamu kurumları için gerçekleştirdiğimiz projelerde, çalışan bir tesisin kesintisini en aza indirecek şekilde imalat ve montaj yapıyoruz.',
    scope: [
      'Laboratuvar tezgâh altyapısı, kanal ve hizalama uygulamaları',
      'Temiz su ve atık su sistemleri imalat ve montajı',
      'Sıhhi tesisat ve mekanik montaj işleri',
      'Elektrik altyapısı, kablolama ve pano montajı',
      'Devreye alma, test ve teslim',
    ],
    process: [
      { title: 'Keşif', desc: 'Mevcut altyapının ve hizmet kesintisi kısıtlarının incelenmesi.' },
      { title: 'Planlama', desc: 'İş programının, kesinti pencerelerinin ve malzeme listesinin hazırlanması.' },
      { title: 'Montaj', desc: 'Standartlara uygun imalat ve ara kontrollerin yapılması.' },
      { title: 'Test ve teslim', desc: 'Basınç ve fonksiyon testleri, kabul ve teslim belgeleri.' },
    ],
    audience: 'Üniversiteler, araştırma merkezleri, hastaneler ve kamu kurumları.',
    faqs: [
      {
        q: 'Faaliyetteki bir binada çalışabiliyor musunuz?',
        a: 'Evet. İş programını kullanıcıların faaliyetlerini aksatmayacak şekilde, bölüm bölüm ve gerekirse mesai dışında planlıyoruz.',
      },
      {
        q: 'Hangi tür kurumlar için çalıştınız?',
        a: 'Üniversite, kamu kurumu ve sağlık tesisleri için gerçekleştirdiğimiz örnek projeleri Projeler sayfamızda inceleyebilirsiniz.',
      },
    ],
    projectCategory: 'education',
    relatedBlog: 'laboratuvar-altyapi-ve-tesisat-planlamasi',
  },
  {
    slug: 'zemin-parke-ve-tadilat',
    title: 'Zemin Kaplama, Parke ve Tadilat İşleri',
    icon: 'layers',
    metaTitle: 'Parke, Zemin Kaplama ve Tadilat İşleri | Zümer Mühendislik',
    metaDescription:
      'Kongre merkezi, okul ve kamu binaları için parke imalatı, zemin revizyonu, bakım-onarım ve iç mekan tadilat işleri.',
    desc: 'Kurumsal yapılar için zemin revizyonu, parke imalatı ve iç mekan yenileme işlerini yürütüyoruz.',
    bullets: [
      'Parke ve Zemin Kaplama İmalatı',
      'Zemin Revizyonu ve Yenileme',
      'Sınıf, Ofis ve Ortak Alan Tadilatı',
    ],
    intro:
      'Yoğun kullanılan kurumsal binalarda zemin; aşınma, darbe, temizlik ve akustik gibi pek çok kriteri aynı anda karşılamalıdır. Alt zemin hazırlığından son kat uygulamasına kadar tüm adımları kontrollü yürüterek kalıcı sonuç alıyoruz.',
    scope: [
      'Parke ve laminat zemin kaplama imalatı',
      'Mevcut zeminlerin zımpara, onarım ve revizyonu',
      'Şap, nem kontrolü ve alt zemin hazırlığı',
      'Okul, ofis ve ortak alanlarda bakım onarım ve tadilat',
      'Boya, tavan, bölme ve kapı işleri',
    ],
    process: [
      { title: 'Yerinde inceleme', desc: 'Alt zemin, nem ve kullanım yoğunluğu değerlendirmesi.' },
      { title: 'Malzeme önerisi', desc: 'Mekânın kullanımına uygun malzeme ve sistem seçimi.' },
      { title: 'Uygulama', desc: 'Alt zemin hazırlığı ve kaplama imalatı.' },
      { title: 'Kontrol ve teslim', desc: 'Yüzey, derz ve detay kontrolleriyle teslim.' },
    ],
    audience: 'Kamu binaları, okullar, kongre ve konferans salonları ile işletmeler.',
    faqs: [
      {
        q: 'Mevcut parkeyi tamamen sökmeden yenileyebilir miyiz?',
        a: 'Zeminin durumuna bağlı olarak zımpara ve onarımla yenileme çoğu zaman mümkündür. Yerinde inceleme sonrası net öneri sunuyoruz.',
      },
      {
        q: 'Çalışma sırasında bina kullanılmaya devam edebilir mi?',
        a: 'Bölüm bölüm çalışma planı yaparak kullanıcıların etkilenmesini en aza indiriyoruz.',
      },
    ],
    projectCategory: 'public',
    relatedBlog: 'kurumsal-yapilarda-zemin-ve-parke-secimi',
  },
  {
    slug: 'kursun-kaplama-radyasyon-zirhlama',
    title: 'Kurşun Kaplama (Radyasyon Zırhlama)',
    icon: 'radiology',
    metaTitle: 'Kurşun Kaplama ve Radyasyon Zırhlama | Zümer Mühendislik',
    metaDescription:
      'Röntgen ve radyoloji odaları için duvar, kapı ve cam bölmelerde kurşun kaplama uygulaması. Hastane ve diş sağlığı merkezlerinde radyasyon güvenliği.',
    desc: 'Röntgen ve radyoloji odalarında projeye uygun kurşun kaplama ve radyasyon zırhlama uygulamaları yapıyoruz.',
    bullets: [
      'Duvar, Kapı ve Cam Zırhlama',
      'Ek Yeri ve Boşluk Kontrolü',
      'Sağlık Tesislerinde Saha Uygulaması',
    ],
    intro:
      'Görüntüleme odalarında radyasyon sızıntısını önlemenin yolu, projede öngörülen zırhlamanın eksiksiz ve boşluksuz uygulanmasıdır. Sağlık tesislerinde, işleyişi aksatmadan, ek yerlerine ve geçişlere özel dikkat göstererek kaplama uygulaması yapıyoruz.',
    scope: [
      'Duvar ve döşemelerde kurşun levha uygulaması',
      'Kapı ve cam bölmelerin zırhlanması',
      'Tesisat geçişleri ve ek yerlerinin detaylandırılması',
      'Periapikal, panoramik ve genel radyoloji odaları',
      'Uygulama sonrası kontrol ve teslim',
    ],
    process: [
      { title: 'Proje ve ölçü', desc: 'Zırhlama projesinin ve oda ölçülerinin kontrol edilmesi.' },
      { title: 'Hazırlık', desc: 'Yüzeylerin ve geçişlerin uygulamaya hazırlanması.' },
      { title: 'Uygulama', desc: 'Levhaların boşluksuz ve örtüşmeli şekilde montajı.' },
      { title: 'Kontrol', desc: 'Ek yeri ve geçiş detaylarının kontrolü ve teslim.' },
    ],
    audience: 'Hastaneler, diş sağlığı merkezleri, poliklinikler ve görüntüleme merkezleri.',
    faqs: [
      {
        q: 'Zırhlama kalınlığını siz mi belirliyorsunuz?',
        a: 'Zırhlama kalınlığı ilgili cihaza ve yetkili uzmanın hazırladığı projeye göre belirlenir. Biz projeye uygun uygulamayı yaparız.',
      },
      {
        q: 'Hizmet verilen bir klinikte uygulama yapılabilir mi?',
        a: 'Evet. Uygulamayı hasta akışını etkilemeyecek şekilde planlıyoruz.',
      },
    ],
    projectCategory: 'health',
    relatedBlog: 'dis-goruntuleme-odasi-kursun-kaplama',
  },
];

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
