import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCategory, getEventById } from '../data/events.js'
import { formatDateLong, formatTime } from '../utils/format.js'
import { useJoinedEvents } from '../context/JoinedEventsContext.jsx'
import { downloadEventIcs } from '../utils/calendar.js'
import QrAttendance from '../components/QrAttendance.jsx'
import JoinDialog from '../components/JoinDialog.jsx'
import EventComments from '../components/EventComments.jsx'

export default function EventDetail() {
  const { id } = useParams()
  const { isJoined, toggleJoined } = useJoinedEvents()
  const [joinOpen, setJoinOpen] = useState(false)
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
  const attending = event.attendees + (joined ? 1 : 0)
  const remaining = event.capacity - attending
  const percent = Math.min(100, Math.round((attending / event.capacity) * 100))
  const isAttended = localStorage.getItem(`kampus_attended_${event.id}`) === 'true'

  return (
    <div className="page detail-page">
      <Link to="/" className="back-link">
        ← Tüm etkinlikler
      </Link>

      <div className="detail-grid">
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
                <strong>{attending}</strong>/{event.capacity} kişi katılıyor
              </p>
              <p className="join-remaining">
                {remaining <= 0 ? 'Kontenjan doldu' : `${remaining} kontenjan kaldı`}
              </p>
            </div>
            {joined ? (
              <button
                type="button"
                className="btn btn-outline btn-block"
                onClick={() => toggleJoined(event.id)}
              >
                Katılımdan ayrıl
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-block"
                disabled={remaining <= 0}
                onClick={() => setJoinOpen(true)}
              >
                {remaining <= 0 ? 'Kontenjan doldu' : 'Katıl'}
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

            <p className="join-note" style={{ marginTop: '0.75rem' }}>
              Katılım bilgisi yalnızca bu cihazda saklanır.
            </p>
          </div>
        </aside>
      </div>

      <JoinDialog
        event={event}
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        onConfirm={() => {
          if (!joined) toggleJoined(event.id)
        }}
      />
    </div>
  )
}