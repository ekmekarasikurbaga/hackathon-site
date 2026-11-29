import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { EVENTS } from '../data/events.js'
import EventCard from '../components/EventCard.jsx'

const CLUB_DESCRIPTIONS = {
  'Ar-Ge ve İnovasyon Kulübü':
    'Yapay zeka, robotik ve geleceğin teknolojileri üzerine konferanslar, seminerler ve proje geliştirme kampları düzenleyen öğrenci topluluğu.',
  'Bilgisayar Bilimleri Topluluğu':
    'Yazılım geliştirme, algoritmalar, hackathonlar ve teknik atölyelerle kampüsteki teknoloji kültürünü büyüten topluluk.',
  'Müzik Topluluğu':
    'Enstrüman eğitimleri, akustik geceler ve kampüs konserleriyle müziği her fakülteye taşıyan öğrenci kulübü.',
  'Spor Şubesi Müdürlüğü':
    'Fakülteler arası turnuvalar, spor şenlikleri ve sağlıklı yaşam etkinliklerini organize eden kampüs birimi.',
  'Edebiyat Topluluğu':
    'Kitap tahlilleri, yazar söyleşileri ve okuma buluşmalarıyla edebiyatseverleri bir araya getiren topluluk.',
  'Sinema Topluluğu':
    'Açık hava film gösterimleri, yönetmen analizleri ve kısa film atölyeleri düzenleyen kültür topluluğu.',
  'Koşu Topluluğu':
    'Kampüs içi 5K koşular, maraton hazırlıkları ve sabah antrenmanlarıyla aktif yaşamı destekleyen topluluk.',
  'Kariyer Merkezi':
    'Şirket tanıtım günleri, staj fuarları ve CV/mülakat atölyeleriyle öğrencileri iş dünyasına hazırlayan merkez.',
  'Tiyatro Topluluğu':
    'Sahne sanatları, doğaçlama atölyeleri ve sezon sonu tiyatro oyunlarıyla kampüs sahnesine hayat veren topluluk.',
  'Robotik Topluluğu':
    'Otonom araçlar, drone sistemleri ve yarışma robotları geliştiren mühendislik ve tasarım topluluğu.',
}

export default function ClubPage({ allEvents = EVENTS }) {
  const { clubName } = useParams()
  const decodedClubName = clubName ? decodeURIComponent(clubName) : ''

  const clubs = [...new Set(allEvents.map((e) => e.organizer))]
  const [selectedClub, setSelectedClub] = useState(
    decodedClubName && clubs.includes(decodedClubName) ? decodedClubName : clubs[0] || '',
  )

  const activeClub = decodedClubName || selectedClub
  const clubEvents = allEvents
    .filter((e) => e.organizer === activeClub)
    .sort((a, b) => a.date.localeCompare(b.date))

  const description =
    CLUB_DESCRIPTIONS[activeClub] ||
    `${activeClub} tarafından kampüs öğrencileri için düzenlenen resmi etkinlik ve buluşma sayfası.`

  return (
    <div className="page">
      <Link to="/" className="back-link">
        ← Tüm etkinlikler
      </Link>

      <section
        className="join-card"
        style={{ marginBottom: '2rem', padding: '1.75rem' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <span className="event-card-badge" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
              🏛️ Öğrenci Kulübü & Topluluk
            </span>
            <h1 style={{ margin: '0.25rem 0 0.5rem 0' }}>{activeClub}</h1>
          </div>

          <div>
            <label
              className="meta-label"
              style={{ display: 'block', marginBottom: '0.35rem' }}
            >
              Kulüp Değiştir
            </label>
            <select
              value={activeClub}
              onChange={(e) => setSelectedClub(e.target.value)}
              style={{
                padding: '0.6rem 0.9rem',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#0f172a',
                color: '#fff',
              }}
            >
              {clubs.map((club) => (
                <option key={club} value={club}>
                  {club}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p style={{ opacity: 0.9, lineHeight: 1.6, maxWidth: '75ch' }}>
          {description}
        </p>
      </section>

      <h2 style={{ marginBottom: '1.25rem' }}>
        {activeClub} Etkinlikleri ({clubEvents.length})
      </h2>

      {clubEvents.length > 0 ? (
        <div className="event-grid">
          {clubEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-emoji" aria-hidden="true">📅</span>
          <h2>Bu kulübe ait etkinlik bulunamadı</h2>
          <p>Yakında yeni etkinlikler eklendiğinde burada listelenecektir.</p>
        </div>
      )}
    </div>
  )
}