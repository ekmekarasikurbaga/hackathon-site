export function downloadEventIcs(event) {
  if (!event || !event.date) return

  const start = new Date(event.date)
  // Etkinlik süresini varsayılan olarak 2 saat ayarlıyoruz
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000)

  const formatIcsDate = (dateObj) => {
    return dateObj.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  }

  const cleanDescription = (event.description || '')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KampusEtkinlik//Hackathon2026//TR',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}@kampusetkinlik.local`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.location || ''}`,
    `DESCRIPTION:${cleanDescription}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', `${event.id || 'etkinlik'}.ics`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}