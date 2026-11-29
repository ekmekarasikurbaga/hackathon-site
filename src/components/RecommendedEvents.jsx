import { useMemo } from 'react'
import { useJoinedEvents } from '../context/JoinedEventsContext.jsx'
import EventCard from './EventCard.jsx'

export default function RecommendedEvents({ allEvents }) {
  const { joinedIds } = useJoinedEvents()

  const recommendations = useMemo(() => {
    if (!Array.isArray(allEvents) || joinedIds.length === 0) return []

    // Kullanıcının katıldığı etkinliklerin kategorilerini bul
    const likedCategories = new Set(
      allEvents
        .filter((ev) => joinedIds.includes(ev.id))
        .map((ev) => ev.category),
    )

    if (likedCategories.size === 0) return []

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Aynı kategorideki henüz katılmadığı ve geçmiş olmayan ilk 3 etkinliği getir
    return allEvents
      .filter(
        (ev) =>
          !ev.cancelled &&
          new Date(ev.date) >= today &&
          !joinedIds.includes(ev.id) &&
          likedCategories.has(ev.category),
      )
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 3)
  }, [allEvents, joinedIds])

  // Henüz hiçbir etkinliğe katılmadıysa veya uygun öneri yoksa bölümü gizle
  if (recommendations.length === 0) return null

  return (
    <section
      style={{
        marginBottom: '2.5rem',
        padding: '1.5rem',
        borderRadius: '16px',
        background: 'rgba(99, 102, 241, 0.08)',
        border: '1px solid rgba(99, 102, 241, 0.25)',
      }}
    >
      <div style={{ marginBottom: '1rem' }}>
        <h2 style={{ marginBottom: '0.25rem' }}>✨ Sana Özel Öneriler</h2>
        <p style={{ opacity: 0.8, fontSize: '0.95rem' }}>
          Katıldığın etkinliklerin kategorilerine göre ilgini çekebilecek yaklaşan etkinlikler:
        </p>
      </div>

      <div className="event-grid">
        {recommendations.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  )
}