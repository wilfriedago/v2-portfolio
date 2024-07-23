export const getTodayUTC = () => {
  const date = new Date()
  return new Date(date.getTime() + date.getTimezoneOffset() * 60000)
}

export const getTodayZoned = (timeZone: string) => {
  const zonedDateString = getTodayUTC().toLocaleString("en-US", { timeZone })
  return new Date(zonedDateString)
}

export const getCurrentYear = () => getTodayUTC().getFullYear()

export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", { dateStyle: "long" })
}
