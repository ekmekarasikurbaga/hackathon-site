import { Link } from 'react-router-dom'
import { getCategory } from '../data/events.js'
import { formatDateShort, formatTime } from '../utils/format.js'
import { useJoinedEvents } from '../context/JoinedEventsContext.jsx'

export default function EventCard({ event, onLeave }) {
  const { isJoined } = useJoinedEvents()
  const category = getCategory(event.category)
  const joined = isJoined(event.id)
  const attending = event.attendees + (joined ? 1 : 0)
  const remaining = event.capacity - attending
  const percent = Math.min(100, Math.round((attending / event.capacity) * 100))

  return (
    <article className="event-card">
      <Link
        to={`/etkinlik/${event.id}`}
        className="event-card-link"
        aria-label={`${event.title} detayları`}
      >
        <div className="event-card-media" data-category={event.category}>
          <span className="event-card-emoji" aria-hidden="true">
            {category?.emoji ?? '📅'}
          </span>
          <span className="event-card-badge">{category?.name ?? 'Etkinlik'}</span>
        </div>
        <div className="event-card-body">
          <h3 className="event-card-title">{event.title}</h3>
          <p className="event-card-meta">
            <span aria-hidden="true">🗓️</span>
            {formatDateShort(event.date)} · {formatTime(event.date)}
          </p>
          <p className="event-card-meta">
            <span aria-hidden="true">📍</span>
            {event.location}
          </p>
          <div className="event-card-foot">
            <div
              className="progress"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Doluluk oranı"
            >
              <div className="progress-bar" style={{ width: `${percent}%` }} />
            </div>
            <p className="event-card-count">
              {remaining <= 0
                ? 'Kontenjan doldu'
                : `${attending}/${event.capacity} katılımcı`}
            </p>
          </div>
        </div>
        {joined && <span className="event-card-joined">✓ Katılıyorsun</span>}
      </Link>
      {onLeave && joined && (
        <button
          type="button"
          className="event-card-leave"
          onClick={() => onLeave(event.id)}
        >
          Ayrıl
        </button>
      )}
    </article>
  )
}
