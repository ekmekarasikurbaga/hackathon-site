import { useMemo, useState } from 'react'
import { EVENTS } from '../data/events.js'
import Filters from '../components/Filters.jsx'
import EventCard from '../components/EventCard.jsx'
import RecommendedEvents from '../components/RecommendedEvents.jsx'

const DEFAULT_FILTERS = { query: '', category: 'tumu', when: 'hepsi' }

function addDays(date, days) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

function startOfToday() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

export default function Home() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  const filteredEvents = useMemo(() => {
    const query = filters.query.trim().toLocaleLowerCase('tr')
    const today = startOfToday()
    const bounds = {
      hafta: addDays(today, 7),
      ay: addDays(today, 30),
    }

    return EVENTS.filter((event) => {
      if (filters.category !== 'tumu' && event.category !== filters.category) {
        return false
      }
      if (filters.when in bounds) {
        const time = new Date(event.date)
        if (time < today || time > bounds[filters.when]) return false
      }
      if (query) {
        const haystack =
          `${event.title} ${event.location} ${event.organizer} ${event.description}`
            .toLocaleLowerCase('tr')
        if (!haystack.includes(query)) return false
      }
      return true
    }).sort((a, b) => a.date.localeCompare(b.date))
  }, [filters])

  return (
    <div className="page">
      <section className="hero">
        <h1>Kampüste olup biteni kaçırma</h1>
        <p>
          Konserden hackathon’a, turnuvadan tiyatroya — kampüsündeki tüm
          etkinlikleri keşfet, yerini ayır.
        </p>
      </section>

      <RecommendedEvents allEvents={EVENTS} />

      <Filters
        value={filters}
        onChange={setFilters}
        resultCount={filteredEvents.length}
      />

      {filteredEvents.length > 0 ? (
        <div className="event-grid">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-emoji" aria-hidden="true">🔍</span>
          <h2>Etkinlik bulunamadı</h2>
          <p>Aradığın ölçütlere uyan etkinlik yok. Filtreleri temizleyip tekrar dene.</p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setFilters(DEFAULT_FILTERS)}
          >
            Filtreleri temizle
          </button>
        </div>
      )}
    </div>
  )
}
