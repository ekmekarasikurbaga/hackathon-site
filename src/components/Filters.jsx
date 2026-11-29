import { CATEGORIES } from '../data/events.js'

export default function Filters({ value, onChange, resultCount }) {
  const set = (patch) => onChange({ ...value, ...patch })

  return (
    <section className="filters" aria-label="Etkinlik filtreleri">
      <div className="filters-row">
        <div className="search">
          <svg
            className="search-icon"
            viewBox="0 0 20 20"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="9" cy="9" r="6" />
            <path d="m14 14 4 4" />
          </svg>
          <input
            type="search"
            className="search-input"
            placeholder="Etkinlik, yer veya topluluk ara…"
            value={value.query}
            onChange={(e) => set({ query: e.target.value })}
            aria-label="Etkinlik ara"
          />
        </div>
        <select
          className="select"
          value={value.when}
          onChange={(e) => set({ when: e.target.value })}
          aria-label="Tarih filtresi"
        >
          <option value="hepsi">Tüm tarihler</option>
          <option value="hafta">Bu hafta</option>
          <option value="ay">Önümüzdeki 30 gün</option>
        </select>
      </div>
      <div className="filters-row">
        <div className="chips" role="group" aria-label="Kategori filtresi">
          <button
            type="button"
            className={`chip${value.category === 'tumu' ? ' active' : ''}`}
            onClick={() => set({ category: 'tumu' })}
          >
            Tümü
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`chip${value.category === c.id ? ' active' : ''}`}
              onClick={() => set({ category: c.id })}
            >
              <span aria-hidden="true">{c.emoji}</span> {c.name}
            </button>
          ))}
        </div>
      </div>
      <p className="filters-count" role="status">
        {resultCount} etkinlik
      </p>
    </section>
  )
}
