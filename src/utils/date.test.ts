import { describe, it } from 'vitest'

import { formatDate, getTodayUTC, getTodayZoned, getYear } from './date'

describe('date utils', () => {
  describe('getTodayUTC', () => {
    it('should return the current date in UTC', ({ expect }) => {
      const todayUTC = getTodayUTC()
      const now = new Date()
      const expectedUTC = new Date(now.getTime() + now.getTimezoneOffset() * 60_000)

      // Strip seconds by setting them to zero
      todayUTC.setSeconds(0)
      expectedUTC.setSeconds(0)

      // Strip milliseconds by setting them to zero
      todayUTC.setMilliseconds(0)
      expectedUTC.setMilliseconds(0)

      expect(todayUTC.toISOString()).toBe(expectedUTC.toISOString())
    })
  })

  describe('getTodayZoned', () => {
    it('should return the current date in the specified time zone', ({ expect }) => {
      const timeZone = 'America/New_York'
      const todayZoned = getTodayZoned(timeZone)
      const todayUTC = getTodayUTC()
      const expectedZoned = new Date(todayUTC.toLocaleString('en-US', { timeZone }))

      // Strip seconds by setting them to zero
      todayZoned.setSeconds(0)
      expectedZoned.setSeconds(0)

      // Strip milliseconds by setting them to zero
      todayZoned.setMilliseconds(0)
      expectedZoned.setMilliseconds(0)

      expect(todayZoned.toISOString()).toBe(expectedZoned.toISOString())
    })
  })

  describe('getYear', () => {
    it('should return the current year in UTC', ({ expect }) => {
      const year = getYear()
      const todayUTC = getTodayUTC()
      const expectedYear = todayUTC.getFullYear()

      expect(year).toBe(expectedYear)
    })
  })

  describe('formatDate', () => {
    it('should format the date string to a long date format', ({ expect }) => {
      const dateStr = '2023-10-01T00:00:00Z'
      const formattedDate = formatDate(dateStr)
      const expectedFormattedDate = new Date(dateStr).toLocaleDateString('en-US', { dateStyle: 'long' })

      expect(formattedDate).toBe(expectedFormattedDate)
    })
  })
})
