import { Link } from 'react-router-dom'
import { EVENTS } from '../data/events.js'
import EventCard from '../components/EventCard.jsx'
import { useJoinedEvents } from '../context/JoinedEventsContext.jsx'

export default function MyEvents() {
  const { joinedIds, toggleJoined } = useJoinedEvents()

  const events = joinedIds
    .map((id) => EVENTS.find((e) => e.id === id))
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date))

  return (
    <div className="page">
      <section className="page-header">
        <h1>Etkinliklerim</h1>
        <p role="status">
          {events.length === 0
            ? 'Henüz bir etkinliğe katılmadın.'
            : `${events.length} etkinliğe katılıyorsun.`}
        </p>
      </section>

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
          <h2>Liste boş görünüyor</h2>
          <p>İlgi çekici bir etkinlik bul, katıl butonuna bas ve burada gör.</p>
          <Link to="/" className="btn btn-primary">
            Etkinlikleri keşfet
          </Link>
        </div>
      )}
    </div>
  )
}
