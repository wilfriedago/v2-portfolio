export function getTodayUTC() {
  const date = new Date()
  return new Date(date.getTime() + date.getTimezoneOffset() * 60_000)
}

export function getTodayZoned(timeZone: string) {
  const zonedDateString = getTodayUTC().toLocaleString('en-US', { timeZone })
  return new Date(zonedDateString)
}

export const getYear = () => getTodayUTC().getFullYear()

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { dateStyle: 'long' })
}
