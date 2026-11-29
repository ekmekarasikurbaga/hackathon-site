import { Link } from 'react-router-dom'
import { EVENTS } from '../data/events.js'
import EventCard from '../components/EventCard.jsx'
import { useJoinedEvents } from '../context/JoinedEventsContext.jsx'

export default function MyEvents() {
  const {
    joinedIds,
    toggleJoined,
    getEventCrisis,
    joinActive,
    reclaimSoftLeave,
  } = useJoinedEvents()

  const events = joinedIds
    .map((id) => EVENTS.find((e) => e.id === id))
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date))

  // Bekleme listesinde, süreli teklifte veya yumuşak çıkışta olan etkinlikleri bul
  const waitlistedOrPending = EVENTS.map((ev) => {
    const cr = getEventCrisis(ev.id)
    const idx = cr.waitlist.findIndex((w) => w.isCurrentUser)
    const hasOffer = cr.activeOffer?.isCurrentUser
    const hasSoftLeave = Boolean(cr.softLeave && cr.softLeave.expiresAt > Date.now())
    if (idx === -1 && !hasOffer && !hasSoftLeave) return null
    return { event: ev, crisis: cr, waitlistIndex: idx, hasOffer, hasSoftLeave }
  }).filter(Boolean)

  return (
    <div className="page">
      <section className="page-header">
        <h1>Etkinliklerim</h1>
        <p role="status">
          {events.length === 0
            ? 'Henüz aktif katılımın yok.'
            : `${events.length} etkinliğe aktif olarak katılıyorsun.`}
        </p>
      </section>

      {/* Bekleme Listesi / Overbooking / Yumuşak Çıkış Bildirim Kartları */}
      {waitlistedOrPending.length > 0 && (
        <section style={{ marginBottom: '2rem', display: 'grid', gap: '0.85rem' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0 }}>⏳ Bekleme Listesi & Süreli İşlemler</h2>
          {waitlistedOrPending.map(({ event, crisis, waitlistIndex, hasOffer, hasSoftLeave }) => (
            <div
              key={event.id}
              style={{
                padding: '1rem 1.25rem',
                borderRadius: '12px',
                background: hasOffer ? '#ecfdf5' : '#fffbeb',
                border: `1px solid ${hasOffer ? '#10b981' : '#f59e0b'}`,
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div>
                <Link to={`/etkinlik/${event.id}`} style={{ fontWeight: 700, fontSize: '1rem', color: '#0f172a' }}>
                  {event.title}
                </Link>
                {hasOffer && (
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: '#065f46' }}>
                    🎉 Yer açıldı! Süreli katılma hakkın aktif.
                  </p>
                )}
                {waitlistIndex !== -1 && (
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: '#92400e' }}>
                    📋 Bekleme Listesindesiniz — <strong>Önünüzde {waitlistIndex} kişi var</strong> (Sıra: #{waitlistIndex + 1})
                    {crisis.overbookingNotice && ' — (Salon değişikliği / kontenjan düşüşü nedeniyle aktarıldı)'}
                  </p>
                )}
                {hasSoftLeave && (
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: '#1e40af' }}>
                    ⏳ Yumuşak çıkış süresi devam ediyor — Geri dönüş hakkın korunuyor.
                  </p>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {hasOffer && (
                  <button type="button" className="btn btn-primary" onClick={() => joinActive(event.id)}>
                    Hakkımı Kullan
                  </button>
                )}
                {hasSoftLeave && (
                  <button type="button" className="btn btn-primary" onClick={() => reclaimSoftLeave(event.id)}>
                    Geri Dön
                  </button>
                )}
                <Link to={`/etkinlik/${event.id}`} className="btn btn-outline">
                  Detaya Git
                </Link>
              </div>
            </div>
          ))}
        </section>
      )}

      {events.length > 0 ? (
        <div className="event-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onLeave={toggleJoined}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-emoji" aria-hidden="true">🗓️</span>
          <h2>Aktif katılım listesi boş</h2>
          <p>İlgi çekici bir etkinlik bul, katıl butonuna bas ve burada gör.</p>
          <Link to="/" className="btn btn-primary">
            Etkinlikleri keşfet
          </Link>
        </div>
      )}
    </div>
  )
}