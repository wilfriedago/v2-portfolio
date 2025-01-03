import { cookies, headers } from 'next/headers'

import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getLocaleFromCookies, getLocaleFromHeaders, resolveLocale, setLocaleCookie, validateLocale } from './i18n'

vi.mock('next/headers', () => ({
  headers: vi.fn(),
  cookies: vi.fn()
}))

describe('locale Management', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('validateLocale', () => {
    it('returns undefined for undefined input', () => {
      expect(validateLocale()).toBeUndefined()
    })

    it('returns undefined for unsupported locale', () => {
      expect(validateLocale('it')).toBeUndefined()
    })

    it('returns locale for supported locales', () => {
      expect(validateLocale('en')).toBe('en')
      expect(validateLocale('fr')).toBe('fr')
      expect(validateLocale('de')).toBe('de')
    })

    it('is case-insensitive for supported locales', () => {
      expect(validateLocale('EN')).toBe('en')
      expect(validateLocale('Fr')).toBe('fr')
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
