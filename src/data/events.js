export const CATEGORIES = [
  { id: 'teknoloji', name: 'Teknoloji', emoji: '💻' },
  { id: 'konferans', name: 'Konferans', emoji: '🎤' },
  { id: 'spor', name: 'Spor', emoji: '🏀' },
  { id: 'sanat', name: 'Sanat', emoji: '🎭' },
  { id: 'atolye', name: 'Atölye', emoji: '🛠️' },
  { id: 'sosyal', name: 'Sosyal', emoji: '☕' },
]

export const EVENTS = [
  {
    id: 'yapay-zeka-konferansi',
    title: 'Yapay Zeka Günleri: 3. Kampüs Konferansı',
    category: 'konferans',
    date: '2026-12-03T13:30',
    location: 'Rektörlük Amfi',
    organizer: 'Ar-Ge ve İnovasyon Kulübü',
    capacity: 200,
    attendees: 154,
    description:
      'Üçüncüsü düzenlenen Yapay Zeka Günleri bu yıl üretken yapay zeka, robotik ve etik başlıklarını masaya yatırıyor. Sektörden üç konuşmacı sahne alacak, ardından öğrenci projelerinden oluşan bir vitrin oturumu yapılacak.\n\nEtkinlik sonunda katılım belgesi verilecek; kontenjan sınırlı olduğu için erken kayıt önerilir.',
  },
  {
    id: 'kampus-hackathon-2026',
    title: 'Kampüs Hackathon 2026',
    category: 'teknoloji',
    date: '2026-12-05T09:00',
    location: 'Mühendislik Fakültesi, Konferans Salonu',
    organizer: 'Bilgisayar Bilimleri Topluluğu',
    capacity: 150,
    attendees: 96,
    description:
      '24 saat sürecek hackathon’un bu yılki teması “kampüs yaşamını iyileştiren dijital çözümler”. Takımlar en fazla 4 kişiden oluşabilir; tek başına gelenler etkinlik başında takım kurulma masasına yönlendirilir.\n\nJüri ilk üç takıma ödül verecek, tüm katılımcılara ping vişne çürüğü ve pizza garanti.',
  },
  {
    id: 'gitar-atolyesi',
    title: 'Gitar Atölyesi: Başlangıç Seviyesi',
    category: 'atolye',
    date: '2026-12-06T14:00',
    location: 'Kültür Merkezi, 2. Kat Stüdyo',
    organizer: 'Müzik Topluluğu',
    capacity: 25,
    attendees: 18,
    description:
      'Gitarı hiç tutmamış olanlar için tasarlanmış iki saatlik yoğun bir atölye. Akor temelleri, tempo tutma ve basit bir şarkıyı sonuna kadar çalabilmek üzerine kurulu.\n\nKendi gitarı olmayan katılımcılar için sınırlı sayıda enstrüman topluluk tarafından sağlanıyor; kayıt sırasında bunu belirtmeyi unutma.',
  },
  {
    id: 'voleybol-turnuvasi',
    title: 'Fakülteler Arası Voleybol Turnuvası',
    category: 'spor',
    date: '2026-12-07T16:00',
    location: 'Spor Kompleksi, Kapalı Salon',
    organizer: 'Spor Şubesi Müdürlüğü',
    capacity: 80,
    attendees: 80,
    description:
      'Sekiz fakültenin kadın ve erkek takımlarının karşılaşacağı geleneksel turnuvanın final günü. Maçlar 16.00’da başlıyor, ödül töreni akşam 20.00 civarında yapılacak.\n\nTribün kapasitesi kısıtlı olduğu için seyirci kaydı kontenjanlı; takımları tribünden desteklemek için yerini ayır.',
  },
  {
    id: 'kitap-kulubu',
    title: 'Kitap Kulübü: Kürk Mantolu Madonna Tartışması',
    category: 'sosyal',
    date: '2026-12-09T17:00',
    location: 'Merkez Kütüphane, Etkinlik Odası',
    organizer: 'Edebiyat Topluluğu',
    capacity: 30,
    attendees: 12,
    description:
      'Bu ayın kitabı Kürk Mantolu Madonna. Modoktur’u Raif Efendi’nin gözünden okuyup kitabın “ikinci elden anlatım” kurgusunu tartışacağız.\n\nOkumayanlar için de yer var: bir saatlik özet turu sonrası genel tartışmaya dahil olabilirsin. Çay ve kurabiye topluluk tarafından.',
  },
  {
    id: 'acik-hava-sinema',
    title: 'Açık Hava Sinema Gecesi',
    category: 'sanat',
    date: '2026-12-11T19:30',
    location: 'Merkez Kütüphane Bahçesi',
    organizer: 'Sinema Topluluğu',
    capacity: 120,
    attendees: 47,
    description:
      'Kış gelmeden son açık hava gösterimi: öğrencilerin oylamasıyla seçilen film projektörle bahçede gösterilecek. Film açıklaması etkinlik günü sosyal medyada duyuruluyor.\n\nBatarya ve kumandalı el feneri getirmeyi unutma; sehpa ve minderler topluluk tarafından kuruluyor.',
  },
  {
    id: 'yil-sonu-kosusu',
    title: 'Yıl Sonu Koşusu: 5K Kampüs Parkuru',
    category: 'spor',
    date: '2026-12-13T09:00',
    location: 'Kampüs Ana Giriş, Parkur Başlangıcı',
    organizer: 'Koşu Topluluğu',
    capacity: 200,
    attendees: 88,
    description:
      'Kampüsü çevreleyen 5 kilometrelik parkurda yılın son koşusu. Tempo grupları 9.00’da ayrılıyor; yürüyerek katılım da destekleniyor.\n\nKoşu sonrası sağlıklı kahvaltı etkinliği ücretsiz. Numaralı pitch rozetin kayıt masasından verilecek.',
  },
  {
    id: 'kariyer-gunleri',
    title: 'Kariyer Günleri: Şirket Tanıtım Fuarı',
    category: 'konferans',
    date: '2026-12-15T10:00',
    location: 'Spor Salonu, Fuar Alanı',
    organizer: 'Kariyer Merkezi',
    capacity: 500,
    attendees: 212,
    description:
      'Yirmiden fazla şirket stant açacak; öğrenciler stantlarda staj ve iş fırsatlarını doğrudan konuşabilecek. Sabah 10.00–13.00 arasında hızlı görüşme seansları, öğleden sonra CV danışmanlığı var.\n\nÖzgeçmişini yanında en az 5 kopya getirmen önerilir.',
  },
  {
    id: 'ogrenci-tiyatrosu',
    title: "Öğrenci Tiyatrosu: 'Bir Delinin Hatıra Defteri'",
    category: 'sanat',
    date: '2026-12-17T19:00',
    location: 'Konferans Salonu B',
    organizer: 'Tiyatro Topluluğu',
    capacity: 180,
    attendees: 95,
    description:
      'Tiyatro topluluğunun bu sezonki sahnesi, Venedik’te bir delinin hatıra defterini okuduğu kâğıtların arasında geçiyor. Tek perdelik uyarlamada öğrenci ekibin tüm bölümleri sahneye çıkıyor.\n\nOyun yaklaşık 75 dakika sürüyor, ara verilmeyecek; geç gelenler salona alınmıyor.',
  },
  {
    id: 'robotik-gosterisi',
    title: 'Robotik ve Drone Gösterisi',
    category: 'teknoloji',
    date: '2026-12-19T15:00',
    location: 'Mühendislik Fakültesi Bahçesi',
    organizer: 'Robotik Topluluğu',
    capacity: 100,
    attendees: 31,
    description:
      'Topluluğun bir yılda ürettiği robotlar ve drone’lar açık alanda sergilenecek: çizgi izleyen mini robotlar, takım oyunu oyan drone filosu ve özel bir “kampüs turu” gösterimi.\n\nGösteri hava koşullarına bağlıdır; iptal durumunda topluluk kanallarından duyuru yapılır.',
  },
]

export function getCategory(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId)
}

export function getEventById(id) {
  return EVENTS.find((e) => e.id === id)
}
