export const getTodayUTC = () => {
  const date = new Date()
  return new Date(date.getTime() + date.getTimezoneOffset() * 60_000)
}

export const getTodayZoned = (timeZone: string) => {
  const zonedDateString = getTodayUTC().toLocaleString('en-US', { timeZone })
  return new Date(zonedDateString)
}

export const getYear = () => getTodayUTC().getFullYear()

export const format = (date: string | Date) => {
  if (typeof date === 'string') {
    date = new Date(date)
  }

  return date.toLocaleDateString('en-US', { dateStyle: 'long' })
}

// export const format = (date: string | Date) => {
//   if (typeof date === 'string') {
//     date = new Date(date)
//   }

//   return new Intl.DateTimeFormat(navigator.language, {
//     month: 'short',
//     day: 'numeric',
//     year: 'numeric',
//     hour: 'numeric',
//     minute: '2-digit'
//   }).format(date)
// }

// export const numberFormatter = new Intl.NumberFormat(navigator.language, {
//   notation: 'compact'
// })

// export const timeFormatter = new Intl.RelativeTimeFormat(navigator.language, {
//   style: 'narrow'
// })

// const maximums: [number, Intl.RelativeTimeFormatUnit][] = [
//   [60, 'seconds'],
//   [60, 'minutes'],
//   [24, 'hours'],
//   [7, 'days'],
//   [4.345_24, 'weeks'],
//   [12, 'months'],
//   [Number.POSITIVE_INFINITY, 'years']
// ]

// export function formatTimeAgo(date: Date) {
//   let duration = (date.getTime() - Date.now()) / 1000

//   const [, unit] = maximums.find(([amount]) => {
//     if (Math.abs(duration) < amount) {
//       return true
//     }
//     duration /= amount
//   })!

//   return timeFormatter.format(Math.round(duration), unit)
// }
