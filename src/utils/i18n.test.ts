import { cookies, headers } from 'next/headers'

import { beforeEach, describe, expect, it, vi } from 'vitest'

import { SUPPORTED_LOCALES } from '@/configs/i18n'
import { getLocaleFromCookies, getLocaleFromHeaders, resolveLocale, setLocaleCookie, validateLocale } from '@/utils/i18n'

vi.mock('next/headers', () => ({
  headers: vi.fn(),
  cookies: vi.fn()
}))

describe('locale Management', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('validateLocale', () => {
    it('returns undefined when no locale is provided', async () => {
      const result = await validateLocale(undefined)
      expect(result).toBeUndefined()
    })

    it('returns the locale when it is supported', async () => {
      // Use the first supported locale from the configuration as a valid test case.
      // Assuming SUPPORTED_LOCALES is an array of locales (e.g., ['en', 'fr', 'de']).
      const supportedLocale = SUPPORTED_LOCALES[0]
      const result = await validateLocale(supportedLocale)
      expect(result).toBe(supportedLocale)
    })

    it('returns undefined for unsupported locale', async () => {
      // Test with an invalid locale string.
      const unsupportedLocale = 'unsupported'
      const result = await validateLocale(unsupportedLocale)
      expect(result).toBeUndefined()
    })

    it('returns undefined when locale is undefined', async () => {
      const result = await validateLocale(undefined)
      expect(result).toBeUndefined()
    })

    it('returns undefined when locale is an empty string', async () => {
      const result = await validateLocale('')
      expect(result).toBeUndefined()
    })

    it('returns undefined for invalid locale format', async () => {
      const invalidLocale = '12345'
      const result = await validateLocale(invalidLocale)
      expect(result).toBeUndefined()
    })
  })

  describe('getLocaleFromHeaders', () => {
    it('returns undefined for empty headers', async () => {
      const mockHeaders = new Map<string, string | null>([
        ['accept-language', null]
      ])

      vi.mocked(headers).mockResolvedValue({
        // @ts-expect-error - ts(2322) - Type 'undefined' is not assignable to type 'string | null'.
        get: (name: string) => mockHeaders.get(name)
      })

      const locale = await getLocaleFromHeaders()
      expect(locale).toBeUndefined()
    })

    it('handles malformed accept-language header gracefully', async () => {
      const mockHeaders = new Map<string, string | null>([
        ['accept-language', '123, xyz']
      ])

      vi.mocked(headers).mockResolvedValue({
        // @ts-expect-error - ts(2322) - Type 'undefined' is not assignable to type 'string | null'.
        get: (name: string) => mockHeaders.get(name)
      })

      const locale = await getLocaleFromHeaders()
      expect(locale).toBeUndefined()
    })

    it('extracts locale from accept-language header', async () => {
      const mockHeaders = new Map<string, string | null>([
        ['accept-language', 'fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7']
      ])

      vi.mocked(headers).mockResolvedValue({
        // @ts-expect-error - ts(2322) - Type 'undefined' is not assignable to type 'string | null'.
        get: (name: string) => mockHeaders.get(name)
      })

      const locale = await getLocaleFromHeaders()
      expect(locale).toBe('fr')
    })

    it('returns undefined for unsupported locale from headers', async () => {
      const mockHeaders = new Map<string, string | null>([
        ['accept-language', 'it-IT,it;q=0.9']
      ])

      vi.mocked(headers).mockResolvedValue({
        // @ts-expect-error - ts(2322) - Type 'undefined' is not assignable to type 'string | null'.
        get: (name: string) => mockHeaders.get(name)
      })

      const locale = await getLocaleFromHeaders()
      expect(locale).toBeUndefined()
    })

    it('returns locale from headers when supported', async () => {
      const mockHeaders = new Map<string, string | null>([
        ['accept-language', 'de-DE,de;q=0.9']
      ])

      vi.mocked(headers).mockResolvedValue({
        // @ts-expect-error - ts(2322) - Type 'undefined' is not assignable to type 'string | null'.
        get: (name: string) => mockHeaders.get(name)
      })

      const locale = await getLocaleFromHeaders()
      expect(locale).toBe('de') // Updated expectation
    })
  })

  describe('getLocaleFromCookies', () => {
    it('extracts locale from cookies', async () => {
      const mockCookies = {
        get: vi.fn().mockReturnValue({ value: 'en' })
      } as unknown as Awaited<ReturnType<typeof cookies>>

      vi.mocked(cookies).mockResolvedValue(mockCookies)

      const locale = await getLocaleFromCookies()
      expect(locale).toBe('en')
      expect(mockCookies.get).toHaveBeenCalledWith('NEXT_LOCALE')
    })

    it('returns undefined for unsupported locale in cookies', async () => {
      const mockCookies = {
        get: vi.fn().mockReturnValue({ value: 'it' })
      } as unknown as Awaited<ReturnType<typeof cookies>>

      vi.mocked(cookies).mockResolvedValue(mockCookies)

      const locale = await getLocaleFromCookies()
      expect(locale).toBeUndefined()
    })

    it('returns undefined when no cookie is set', async () => {
      const mockCookies = {
        get: vi.fn().mockReturnValue(undefined)
      } as unknown as Awaited<ReturnType<typeof cookies>>

      vi.mocked(cookies).mockResolvedValue(mockCookies)

      const locale = await getLocaleFromCookies()
      expect(locale).toBeUndefined()
    })

    it('returns locale from cookies when supported', async () => {
      const mockCookies = {
        get: vi.fn().mockReturnValue({ value: 'de' })
      } as unknown as Awaited<ReturnType<typeof cookies>>

      vi.mocked(cookies).mockResolvedValue(mockCookies)

      const locale = await getLocaleFromCookies()
      expect(locale).toBe('de') // Updated expectation
      expect(mockCookies.get).toHaveBeenCalledWith('NEXT_LOCALE')
    })
  })

  describe('setLocaleCookie', () => {
    it('sets locale cookie', async () => {
      const mockCookies = {
        set: vi.fn()
      } as unknown as Awaited<ReturnType<typeof cookies>>

      vi.mocked(cookies).mockResolvedValue(mockCookies)

      await setLocaleCookie('fr')
      expect(mockCookies.set).toHaveBeenCalledWith('NEXT_LOCALE', 'fr')
    })
  })

  describe('resolveLocale', () => {
    it('uses requestLocale when provided', async () => {
      const requestLocale = Promise.resolve('fr')

      const locale = await resolveLocale(requestLocale)
      expect(locale).toBe('fr')
    })

    it('falls back to cookie locale', async () => {
      const requestLocale = Promise.resolve(undefined)

      const mockCookies = {
        get: vi.fn().mockReturnValue({ value: 'en' })
      } as unknown as Awaited<ReturnType<typeof cookies>>

      vi.mocked(cookies).mockResolvedValue(mockCookies)

      const locale = await resolveLocale(requestLocale)
      expect(locale).toBe('en')
    })

    it('falls back to headers locale', async () => {
      const requestLocale = Promise.resolve(undefined)

      const mockCookies = {
        get: vi.fn().mockReturnValue(undefined)
      } as unknown as Awaited<ReturnType<typeof cookies>>

      vi.mocked(cookies).mockResolvedValue(mockCookies)

      const mockHeaders = new Map<string, string | null>([
        ['accept-language', 'fr-FR,fr;q=0.9']
      ])

      vi.mocked(headers).mockResolvedValue({
        // @ts-expect-error - ts(2322) - Type 'undefined' is not assignable to type 'string | null'.
        get: (key: string) => mockHeaders.get(key)
      })

      const locale = await resolveLocale(requestLocale)
      expect(locale).toBe('fr')
    })

    it('falls back to default locale', async () => {
      const requestLocale = Promise.resolve(undefined)

      const mockCookies = {
        get: vi.fn().mockReturnValue(undefined)
      } as unknown as Awaited<ReturnType<typeof cookies>>

      vi.mocked(cookies).mockResolvedValue(mockCookies)

      const mockHeaders = new Map<string, string | null>([
        ['accept-language', 'it-IT,it;q=0.9']
      ])

      vi.mocked(headers).mockResolvedValue({
        // @ts-expect-error - ts(2322) - Type 'undefined' is not assignable to type 'string | null'.
        get: (key: string) => mockHeaders.get(key)
      }) as unknown as Awaited<ReturnType<typeof headers>>

      const locale = await resolveLocale(requestLocale)
      expect(locale).toBe('en')
    })

    it('falls back to headers locale when supported', async () => {
      const requestLocale = Promise.resolve(undefined)

      const mockCookies = {
        get: vi.fn().mockReturnValue(undefined)
      } as unknown as Awaited<ReturnType<typeof cookies>>

      vi.mocked(cookies).mockResolvedValue(mockCookies)

      const mockHeaders = new Map<string, string | null>([
        ['accept-language', 'de-DE,de;q=0.9']
      ])

      vi.mocked(headers).mockResolvedValue({
        // @ts-expect-error - ts(2322) - Type 'undefined' is not assignable to type 'string | null'.
        get: (key: string) => mockHeaders.get(key)
      })

      const locale = await resolveLocale(requestLocale)
      expect(locale).toBe('de') // Updated expectation
    })
  })
})
