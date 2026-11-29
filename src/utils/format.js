const longDate = new Intl.DateTimeFormat('tr-TR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})
const shortDate = new Intl.DateTimeFormat('tr-TR', {
  day: 'numeric',
  month: 'long',
  weekday: 'short',
})
const time = new Intl.DateTimeFormat('tr-TR', {
  hour: '2-digit',
  minute: '2-digit',
})

export function formatDateLong(iso) {
  return longDate.format(new Date(iso))
}

export function formatDateShort(iso) {
  return shortDate.format(new Date(iso))
}

export function formatTime(iso) {
  return time.format(new Date(iso))
}
