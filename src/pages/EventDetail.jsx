import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCategory, getEventById } from '../data/events.js'
import { formatDateLong, formatTime } from '../utils/format.js'
import { useJoinedEvents } from '../context/JoinedEventsContext.jsx'
import { downloadEventIcs } from '../utils/calendar.js'
import QrAttendance from '../components/QrAttendance.jsx'
import JoinDialog from '../components/JoinDialog.jsx'
import SoftLeaveDialog from '../components/SoftLeaveDialog.jsx'
import EventComments from '../components/EventComments.jsx'

export default function EventDetail() {
  const { id } = useParams()
  const {
    isJoined,
    demoSeconds,
    setDemoSeconds,
    getEventCrisis,
    joinActive,
    joinWaitlist,
    leaveWaitlist,
    leaveEventWithMode,
    reclaimSoftLeave,
    triggerOverbookingCrisis,
    resetEventCrisis,
  } = useJoinedEvents()

  const [joinOpen, setJoinOpen] = useState(false)
  const [leaveOpen, setLeaveOpen] = useState(false)
  const [waitlistMode, setWaitlistMode] = useState(false)

  const event = getEventById(id)

  if (!event) {
    return (
      <div className="empty-state">
        <span className="empty-emoji" aria-hidden="true">🤷</span>
        <h2>Etkinlik bulunamadı</h2>
        <p>Aradığın etkinlik kaldırılmış ya da hiç var olmamış olabilir.</p>
        <Link to="/" className="btn btn-primary">
          Etkinliklere dön
        </Link>
      </div>
    )
  }

  const category = getCategory(event.category)
  const joined = isJoined(event.id)
  const crisis = getEventCrisis(event.id)

  const capacity = crisis.capacity
  const attending = Math.min(capacity, crisis.activeCount)
  const remaining = Math.max(0, capacity - attending)
  const percent = Math.min(100, Math.round((attending / capacity) * 100))
  const isAttended = localStorage.getItem(`kampus_attended_${event.id}`) === 'true'

  // Bekleme listesi hesaplamaları
  const myWaitlistIndex = crisis.waitlist.findIndex((w) => w.isCurrentUser)
  const inWaitlist = myWaitlistIndex !== -1
  const peopleAhead = myWaitlistIndex
  const hasActiveOffer = crisis.activeOffer?.isCurrentUser
  const offerSecondsLeft = hasActiveOffer
    ? Math.max(0, Math.ceil((crisis.activeOffer.expiresAt - Date.now()) / 1000))
    : 0
  const softLeaveSecondsLeft = crisis.softLeave
    ? Math.max(0, Math.ceil((crisis.softLeave.expiresAt - Date.now()) / 1000))
    : 0

  return (
    <div className="page detail-page">
      <Link to="/" className="back-link">
        ← Tüm etkinlikler
      </Link>

      {/* Kriz 2: Overbooking / Kontenjan Düşürme Görünür Bilgilendirme Banner'ı */}
      {crisis.overbookingNotice && (
        <div
          role="alert"
          style={{
            marginTop: '1rem',
            padding: '1rem 1.25rem',
            borderRadius: '12px',
            background: '#fffbeb',
            border: '1px solid #f59e0b',
            color: '#92400e',
          }}
        >
          <strong>⚠️ Salon Değişikliği & Kontenjan Güncellemesi (Kriz 2):</strong>
          <p style={{ margin: '0.35rem 0 0', fontSize: '0.92rem' }}>{crisis.overbookingNotice}</p>
        </div>
      )}

      {/* Kriz 1: Süreli Katılım Hakkı Bildirimi */}
      {hasActiveOffer && (
        <div
          role="alert"
          style={{
            marginTop: '1rem',
            padding: '1rem 1.25rem',
            borderRadius: '12px',
            background: '#ecfdf5',
            border: '2px solid #10b981',
            color: '#065f46',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <div>
            <strong>🎉 Sıra Sana Geldi! Süreli Katılım Hakkı Tanındı</strong>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem' }}>
              Kontenjanda yer açıldı. <strong>{offerSecondsLeft} saniye</strong> içinde onaylamazsan hak sıradaki kişiye geçer.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => joinActive(event.id)}
          >
            Hakkımı Kullan ve Katıl ({offerSecondsLeft}s)
          </button>
        </div>
      )}

      {/* Kriz 1: Yumuşak Çıkış Geri Dönüş Bildirimi */}
      {crisis.softLeave && softLeaveSecondsLeft > 0 && (
        <div
          role="alert"
          style={{
            marginTop: '1rem',
            padding: '1rem 1.25rem',
            borderRadius: '12px',
            background: '#eff6ff',
            border: '1px solid #3b82f6',
            color: '#1e40af',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <div>
            <strong>⏳ Yumuşak Çıkış Aktif — Yerin Bekletiliyor</strong>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem' }}>
              Kaydını beklemeye aldın. <strong>{softLeaveSecondsLeft} saniye</strong> içinde fikrini değiştirip yerini geri alabilirsin.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => reclaimSoftLeave(event.id)}
          >
            Geri Dön ve Yerimi Koru ({softLeaveSecondsLeft}s)
          </button>
        </div>
      )}

      <div className="detail-grid" style={{ marginTop: '1rem' }}>
        <article>
          <div className="detail-media" data-category={event.category}>
            <span aria-hidden="true">{category?.emoji ?? '📅'}</span>
          </div>
          <div className="detail-header">
            <span className="event-card-badge">{category?.name}</span>
            <h1>{event.title}</h1>
          </div>

          <div className="detail-meta">
            <div className="meta-item">
              <span className="meta-label">Tarih</span>
              <span className="meta-value">{formatDateLong(event.date)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Saat</span>
              <span className="meta-value">{formatTime(event.date)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Yer</span>
              <span className="meta-value">{event.location}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Düzenleyen</span>
              <span className="meta-value">
                <Link
                  to={`/kulup/${encodeURIComponent(event.organizer)}`}
                  style={{ textDecoration: 'underline' }}
                >
                  {event.organizer}
                </Link>
              </span>
            </div>
          </div>

          <div className="detail-description">
            {event.description.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Görünür Bekleme Listesi (Kriz 1 & Kriz 2 Şeffaflık Tablosu) */}
          {crisis.waitlist.length > 0 && (
            <section
              style={{
                marginTop: '1.5rem',
                padding: '1rem 1.25rem',
                borderRadius: '12px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
              }}
            >
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem' }}>
                📋 Bekleme Listesi ({crisis.waitlist.length} kişi sırada)
              </h3>
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.84rem', color: '#475569' }}>
                Kontenjan açıldığında sıradaki ilk kişiye <strong>{demoSeconds} saniyelik</strong> süreli katılım hakkı tanınır.
              </p>
              <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.35rem', fontSize: '0.88rem' }}>
                {crisis.waitlist.slice(0, 6).map((item, idx) => (
                  <li
                    key={item.id}
                    style={{
                      fontWeight: item.isCurrentUser ? 700 : 400,
                      color: item.isCurrentUser ? '#1d4ed8' : '#334155',
                    }}
                  >
                    {item.name} — <span style={{ color: '#64748b' }}>Sıra #{idx + 1} ({item.joinedAt})</span>
                  </li>
                ))}
                {crisis.waitlist.length > 6 && (
                  <li style={{ color: '#64748b', listStyle: 'none' }}>
                    ... ve {crisis.waitlist.length - 6} kişi daha bekleme listesinde
                  </li>
                )}
              </ol>
            </section>
          )}

          <EventComments eventId={event.id} />
        </article>

        <aside className="detail-aside">
          <div className="join-card">
            <h2>Katılım</h2>
            <div className="join-stats">
              <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Doluluk oranı">
                <div className="progress-bar" style={{ width: `${percent}%` }} />
              </div>
              <p>
                <strong>{attending}</strong>/{capacity} kişi katılıyor
              </p>
              <p className="join-remaining">
                {remaining <= 0
                  ? `Kontenjan dolu (${crisis.waitlist.length} kişi beklemede)`
                  : `${remaining} kontenjan kaldı`}
              </p>
            </div>

            {joined ? (
              <button
                type="button"
                className="btn btn-outline btn-block"
                onClick={() => setLeaveOpen(true)}
              >
                Katılımdan ayrıl
              </button>
            ) : inWaitlist ? (
              <div
                style={{
                  padding: '0.75rem',
                  borderRadius: '10px',
                  background: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  textAlign: 'center',
                }}
              >
                <p style={{ margin: 0, fontWeight: 700, color: '#1e40af', fontSize: '0.92rem' }}>
                  ⏳ Bekleme Listesindesiniz
                </p>
                <p style={{ margin: '0.25rem 0 0.6rem', fontSize: '0.85rem', color: '#334155' }}>
                  Önünüzde <strong>{peopleAhead}</strong> kişi var (Sıra: #{myWaitlistIndex + 1})
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-block"
                  onClick={() => leaveWaitlist(event.id)}
                >
                  Bekleme Listesinden Çık
                </button>
              </div>
            ) : remaining > 0 ? (
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={() => {
                  setWaitlistMode(false)
                  setJoinOpen(true)
                }}
              >
                Katıl
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-block"
                style={{ background: '#d97706', borderColor: '#d97706' }}
                onClick={() => {
                  setWaitlistMode(true)
                  setJoinOpen(true)
                }}
              >
                Bekleme Listesine Katıl
              </button>
            )}

            {joined && (
              <div style={{ marginTop: '0.75rem', textAlign: 'center' }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    background: isAttended ? '#dcfce7' : '#fef3c7',
                    color: isAttended ? '#166534' : '#92400e',
                  }}
                >
                  {isAttended ? '✅ Yoklama: Geldi' : '⏳ Yoklama Bekleniyor'}
                </span>
                <div style={{ marginTop: '0.4rem' }}>
                  <Link
                    to={`/yoklama/${event.id}`}
                    style={{ fontSize: '0.85rem', color: '#2563eb', fontWeight: 500 }}
                  >
                    Yoklama sayfasına git →
                  </Link>
                </div>
              </div>
            )}

            <button
              type="button"
              className="btn btn-outline btn-block"
              style={{ marginTop: '0.75rem' }}
              onClick={() => downloadEventIcs(event)}
            >
              📅 Takvime Ekle (.ics)
            </button>

            {joined && (
              <QrAttendance eventId={event.id} eventTitle={event.title} />
            )}

            {/* Jüri & Demo Kontrol Kutusu (Kriz 1 & Kriz 2 Testi) */}
            <div
              style={{
                marginTop: '1.25rem',
                paddingTop: '1rem',
                borderTop: '1px dashed #cbd5e1',
                fontSize: '0.82rem',
              }}
            >
              <strong style={{ display: 'block', marginBottom: '0.4rem', color: '#0f172a' }}>
                ⚙️ Jüri Demo & Kriz Test Paneli
              </strong>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#475569' }}>
                Bekleme / Yumuşak Çıkış Süresi:{' '}
                <select
                  value={demoSeconds}
                  onChange={(e) => setDemoSeconds(Number(e.target.value))}
                  style={{ padding: '0.2rem 0.4rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                  <option value={15}>15 saniye (Hızlı Test)</option>
                  <option value={60}>1 dakika (60 sn)</option>
                  <option value={120}>2 dakika (120 sn)</option>
                </select>
              </label>

              <div style={{ display: 'grid', gap: '0.4rem' }}>
                <button
                  type="button"
                  onClick={() => triggerOverbookingCrisis(event.id)}
                  style={{
                    padding: '0.45rem 0.6rem',
                    borderRadius: '8px',
                    border: '1px solid #f59e0b',
                    background: '#fef3c7',
                    color: '#92400e',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  🚨 Kriz 2 Uygula (50→30 Kontenjan / 42 Kayıt)
                </button>
                <button
                  type="button"
                  onClick={() => resetEventCrisis(event.id)}
                  style={{
                    padding: '0.35rem 0.6rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#fff',
                    color: '#475569',
                    cursor: 'pointer',
                  }}
                >
                  Simülasyonu Sıfırla
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <JoinDialog
        event={event}
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        onConfirm={(profile) => {
          if (waitlistMode) {
            joinWaitlist(event.id, `${profile.firstName} ${profile.lastName} (Sen)`)
          } else if (!joined) {
            joinActive(event.id)
          }
        }}
      />

      <SoftLeaveDialog
        open={leaveOpen}
        eventTitle={event.title}
        demoSeconds={demoSeconds}
        onImmediate={() => leaveEventWithMode(event.id, 'immediate')}
        onHold={() => leaveEventWithMode(event.id, 'hold')}
        onClose={() => setLeaveOpen(false)}
      />
    </div>
  )
}