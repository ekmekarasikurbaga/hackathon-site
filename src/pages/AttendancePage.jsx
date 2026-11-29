import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getEventById } from '../data/events.js'
import { useJoinedEvents } from '../context/JoinedEventsContext.jsx'
import JoinDialog from '../components/JoinDialog.jsx'

export default function AttendancePage() {
  const { eventId } = useParams()
  const { isJoined, toggleJoined } = useJoinedEvents()
  const [joinOpen, setJoinOpen] = useState(false)
  const [attended, setAttended] = useState(false)

  const event = getEventById(eventId)
  const joined = event ? isJoined(event.id) : false
  const attendanceKey = `kampus_attended_${eventId}`

  useEffect(() => {
    if (!event) return
    if (localStorage.getItem(attendanceKey) === 'true') {
      setAttended(true)
    } else if (joined) {
      localStorage.setItem(attendanceKey, 'true')
      setAttended(true)
    }
  }, [event, joined, attendanceKey])

  if (!event) {
    return (
      <div className="empty-state">
        <span className="empty-emoji" aria-hidden="true">🤷</span>
        <h2>Etkinlik bulunamadı</h2>
        <Link to="/" className="btn btn-primary">Etkinliklere dön</Link>
      </div>
    )
  }

  return (
    <div className="page" style={{ maxWidth: '520px', margin: '1.5rem auto', textAlign: 'center' }}>
      <div
        className="join-card"
        style={{
          background: attended ? '#f0fdf4' : '#ffffff',
          borderColor: attended ? '#bbf7d0' : undefined,
        }}
      >
        <div style={{ fontSize: '2.5rem' }}>{attended ? '✅' : '📋'}</div>
        <h1 style={{ margin: '0.5rem 0', fontSize: '1.35rem', color: attended ? '#166534' : undefined }}>
          {attended ? 'Yoklama Tamamlandı — Geldi ✓' : 'Bu etkinliğe henüz kayıtlı değilsin'}
        </h1>
        <p style={{ color: '#475569', fontSize: '0.95rem' }}>
          {attended
            ? `${event.title} etkinliği için katılımın onaylandı. İyi eğlenceler!`
            : 'Yoklamayı tamamlamak için önce etkinliğe katılım bilgilerini onaylamalısın.'}
        </p>

        {!attended && (
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: '1rem' }}
            onClick={() => setJoinOpen(true)}
          >
            Katıl ve Yoklamayı Tamamla
          </button>
        )}

        <div style={{ marginTop: '1.5rem' }}>
          <Link to={`/etkinlik/${event.id}`} className="back-link">
            ← Etkinlik detayına git
          </Link>
        </div>
      </div>

      <JoinDialog
        event={event}
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        onConfirm={() => {
          if (!joined) toggleJoined(event.id)
          localStorage.setItem(attendanceKey, 'true')
          setAttended(true)
        }}
      />
    </div>
  )
}