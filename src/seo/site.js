export const SITE = {
  url: 'https://zumermuhendislik.com',
  name: 'Zümer Mühendislik',
  legalName: 'Zümer Mühendislik İnşaat Ticaret Limited Şirketi',
  email: 'muhendislikzumer@gmail.com',
  phone: '+90-532-153-21-78',
  logo: 'https://zumermuhendislik.com/logo.png',
  defaultImage: 'https://zumermuhendislik.com/images/hero_architecture.jpg',
  locale: 'tr_TR',
};

// Statik hosting'de sayfalar /yol/index.html olarak durur; bu yüzden canonical ve sitemap adresleri
// sonda "/" ile biter (dosya adresleri hariç: .jpg, .png vb.).
export const abs = (path = '/') => {
  let p = path.startsWith('/') ? path : '/' + path;
  if (!p.endsWith('/') && !p.split('/').pop().includes('.')) p += '/';
  return SITE.url + p;
};

const TR_MONTHS = {
  Ocak: '01', Şubat: '02', Mart: '03', Nisan: '04', Mayıs: '05', Haziran: '06',
  Temmuz: '07', Ağustos: '08', Eylül: '09', Ekim: '10', Kasım: '11', Aralık: '12',
};

// "Aralık 2026" -> "2026-12-01"
export function trDateToIso(text = '') {
  const [month, year] = text.split(' ');
  return TR_MONTHS[month] && year ? `${year}-${TR_MONTHS[month]}-01` : undefined;
}
