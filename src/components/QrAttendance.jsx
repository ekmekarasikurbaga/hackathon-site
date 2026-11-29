import { useState } from 'react'

const CHECKIN_STORAGE_KEY = 'kampus-etkinlik:checked-in'

export default function QrAttendance({ eventId, eventTitle }) {
  const [checkedInIds, setCheckedInIds] = useState(() => {
    try {
      const raw = window.localStorage.getItem(CHECKIN_STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  const isCheckedIn = checkedInIds.includes(eventId)

  const handleCheckIn = () => {
    if (isCheckedIn) return
    const updated = [...checkedInIds, eventId]
    setCheckedInIds(updated)
    try {
      window.localStorage.setItem(CHECKIN_STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Depolama izni yoksa state içinde kalır
    }
  }

  const qrData = encodeURIComponent(`KAMPUS-YOKLAMA|${eventId}|${eventTitle}`)
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}`

  return (
    <div
      style={{
        marginTop: '1.25rem',
        paddingTop: '1.25rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        textAlign: 'center',
      }}
    >
      <p
        className="meta-label"
        style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}
      >
        Etkinlik Giriş QR Kodu
      </p>

      <div
        style={{
          display: 'inline-block',
          background: '#ffffff',
          padding: '8px',
          borderRadius: '10px',
          marginBottom: '0.85rem',
        }}
      >
        <img
          src={qrUrl}
          alt={`${eventTitle} Yoklama QR Kodu`}
          width="140"
          height="140"
          style={{ display: 'block' }}
        />
      </div>

      {isCheckedIn ? (
        <div
          style={{
            background: 'rgba(34, 197, 94, 0.15)',
            border: '1px solid rgba(34, 197, 94, 0.4)',
            color: '#4ade80',
            padding: '0.65rem',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '0.95rem',
          }}
        >
          ✅ Yoklama Durumu: Geldi
        </div>
      ) : (
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={handleCheckIn}
        >
          📷 QR Okut (Yoklamayı Tamamla)
        </button>
      )}
    </div>
  )
}