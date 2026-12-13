/**
 * Müteahhit demo sitesinin tüm içeriği ve markası burada.
 * Yeni müşteri için yalnız bu dosya (ve public/media altındaki görseller) değişir.
 * Rakamlar ve iletişim bilgileri DEMO amaçlı örnek değerlerdir.
 */

export interface BuildStage {
  /** Görsel dosya adı (public/media/asama/ ve asama-m/ altında, uzantısız) */
  file: string
  week: string
  title: string
  text: string
}

export interface Room {
  file: string
  title: string
  area?: string
  text: string
}

export const SITE = {
  brand: {
    name: 'Tera Yapı',
    tagline: 'Konut · Villa · Anahtar teslim',
    founded: 2007,
  },
  contact: {
    phone: '+90 555 000 00 00',
    phoneHref: 'tel:+905550000000',
    whatsapp: 'https://wa.me/905550000000',
    email: 'info@terayapi.com.tr',
    address: 'Örnek Mah. Yapı Cad. No: 12, Merkez',
    hours: 'Hafta içi 09:00–18:00 · Cumartesi 10:00–16:00',
  },
  hero: {
    eyebrow: 'Yeşilvadi Evleri · Tip A',
    title: 'Evinizi temelden\nanahtara biz yapıyoruz.',
    text: 'Aşağı kaydırın: boş bir arsadan gün batımında ışıkları yanan bir eve, inşaatın her adımı.',
  },
  stages: [
    { file: '01-arsa', week: '1. hafta', title: 'Arsa ve aplikasyon', text: 'Zemin etüdü yapılır, bina köşeleri kazıklarla araziye işaretlenir.' },
    { file: '02-temel', week: '3. hafta', title: 'Radye temel', text: 'Su yalıtımlı radye temel dökülür, kolon filizleri bırakılır.' },
    { file: '03-karkas', week: '7. hafta', title: 'Betonarme karkas', text: 'Kolonlar, kirişler ve çatı döşemesi deprem yönetmeliğine göre yükselir.' },
    { file: '04-duvar1', week: '9. hafta', title: 'Duvar örülüyor', text: 'Isı yalıtımlı tuğla duvarlar iskele üzerinden örülür.' },
    { file: '05-duvar2', week: '11. hafta', title: 'Kaba inşaat tamam', text: 'Duvarlar tavana ulaşır, pencere ve kapı boşlukları hazırdır.' },
    { file: '06-kaba', week: '15. hafta', title: 'Sıva ve doğrama', text: 'Mantolama, dış cephe sıvası ve ısı camlı doğramalar takılır.' },
    { file: '07-bitti', week: '20. hafta', title: 'Peyzaj ve teslim', text: 'Bahçe, teras ve iç mekân tamamlanır; anahtarı size veririz.' },
    { file: '08-aksam', week: 'İlk akşam', title: 'Hoş geldiniz.', text: 'Gün batımında, kendi terasınızda.' },
  ] satisfies BuildStage[],
  stats: [
    { value: '18', unit: 'yıl', label: 'sektör tecrübesi' },
    { value: '240+', unit: '', label: 'teslim edilen konut' },
    { value: '%100', unit: '', label: 'zamanında teslim' },
    { value: '10', unit: 'yıl', label: 'yapı garantisi' },
  ],
  project: {
    name: 'Yeşilvadi Evleri · Tip A',
    text: 'Tek katlı, geniş camlı, bahçeye açılan modern bir yaşam. Salon ve mutfak tek hacimde birleşir; yatak odası giyinme odası ve banyoyla kendi köşesindedir.',
    specs: [
      ['Yaşam alanı', '≈ 96 m²'],
      ['Toplam kapalı alan', '≈ 140 m²'],
      ['Oda', '1 yatak odası + salon'],
      ['Garaj', '24,80 m² + sundurma'],
      ['Teslim süresi', '20 hafta'],
      ['Yapı sistemi', 'Betonarme, radye temel'],
    ] as [string, string][],
  },
  rooms: [
    { file: 'salon', title: 'Salon', area: '47,28 m²', text: 'Güney cepheye bakan geniş pencere, gün boyu doğal ışık.' },
    { file: 'mutfak', title: 'Mutfak ve ada', text: 'Tavana kadar dolaplar, mermer tezgâh, kahvaltı adası.' },
    { file: 'yemek', title: 'Yemek alanı', text: 'Bahçeye açılan köşe pencere ile altı kişilik masa.' },
    { file: 'yatak', title: 'Yatak odası', area: '22,89 m²', text: 'Bahçe manzaralı sürme kapı, ayrı giyinme odası ve banyo.' },
    { file: 'teras', title: 'Teras', text: 'Salondan doğrudan çıkılan, ahşap kaplı yaşam terası.' },
    { file: 'cephe', title: 'Dış cephe', text: 'Mantolamalı beyaz sıva, ince profilli siyah doğrama.' },
  ] satisfies Room[],
  process: [
    { title: 'Tanışma ve keşif', text: 'Arsanızı birlikte geziyor, ihtiyaçlarınızı ve bütçenizi dinliyoruz.' },
    { title: 'Proje ve ruhsat', text: 'Mimari, statik ve tesisat projeleri hazırlanır; ruhsat süreci bizde.' },
    { title: 'Sabit fiyatlı sözleşme', text: 'Malzeme listesi ve teslim tarihi sözleşmeye yazılır, sürpriz maliyet yok.' },
    { title: 'Şeffaf şantiye', text: 'Her hafta fotoğraflı ilerleme raporu; dilediğiniz gün şantiyeyi gezebilirsiniz.' },
    { title: 'Anahtar teslim', text: 'İskân, abonelikler ve son temizlik dahil; eşyanızı getirmeniz yeterli.' },
  ],
  why: [
    { icon: 'shield', title: 'Deprem yönetmeliğine tam uyum', text: 'Zemin etüdü ve statik hesap bağımsız denetimle kontrol edilir.' },
    { icon: 'leaf', title: 'Enerji verimli yapı', text: 'Mantolama, ısı camı ve yerden ısıtma ile düşük faturalar.' },
    { icon: 'calendar', title: 'Söz verilen tarihte teslim', text: 'Gecikme olursa sözleşmede yazılı tazminat ödenir.' },
    { icon: 'badge', title: '10 yıl yapı garantisi', text: 'Taşıyıcı sistem 10 yıl, tesisat ve doğrama 2 yıl garantili.' },
  ],
  visit: {
    title: 'Örnek evi yerinde gezin',
    text: 'Döşenmiş örnek evi gezin, kalan parselleri görün ve satış ekibimizle oturun. Yaklaşık 45 dakika sürer.',
    times: ['10:00', '11:30', '13:00', '14:30', '16:00'],
  },
} as const

export type Site = typeof SITE
