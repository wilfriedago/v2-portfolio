import * as headersModule from 'next/headers'

import { fs, vol } from 'memfs'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getLocaleFromCookies, getLocaleFromHeaders, getLocales, resolveLocale, setLocaleCookie, validateLocale } from './i18n'

// Mock implementations
vi.mock('node:fs/promises')
vi.mock('next/headers')

describe('locale-utils', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    // reset the state of in-memory fs
    vol.reset()
  })

  describe('getLocales', () => {
    it('should return a list of locales available in the "locales" directory', async () => {
      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json', 'es.json', 'README.md'])

      const locales = await getLocales()

      expect(locales).toEqual(['en', 'fr', 'es']) // Filters out README.md
      expect(fs.readdir).toHaveBeenCalledWith(path.resolve(process.cwd(), 'locales'))
    })
  })

  describe('getLocaleFromHeaders', () => {
    it('should extract the locale from accept-language header and validate it', async () => {
      const headersMock = { get: vi.fn().mockReturnValue('fr-FR,en;q=0.8') }
      vi.mocked(headersModule.headers).mockReturnValue(headersMock)

      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json'])

      const locale = await getLocaleFromHeaders()

      expect(locale).toBe('fr')
      expect(headersMock.get).toHaveBeenCalledWith('accept-language')
    })

    it('should return undefined if the header locale is invalid', async () => {
      const headersMock = { get: vi.fn().mockReturnValue('de-DE,en;q=0.8') }
      vi.mocked(headersModule.headers).mockReturnValue(headersMock)

      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json'])

      const locale = await getLocaleFromHeaders()

      expect(locale).toBeUndefined()
    })
  })

  describe('getLocaleFromCookies', () => {
    it('should extract the locale from the cookies and validate it', async () => {
      const cookiesMock = { get: vi.fn().mockReturnValue({ value: 'fr' }) }
      vi.mocked(headersModule.cookies).mockReturnValue(cookiesMock)

      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json'])

      const locale = await getLocaleFromCookies()

      expect(locale).toBe('fr')
      expect(cookiesMock.get).toHaveBeenCalledWith('NEXT_LOCALE')
    })

    it('should return undefined if the cookie locale is invalid', async () => {
      const cookiesMock = { get: vi.fn().mockReturnValue({ value: 'de' }) }
      vi.mocked(headersModule.cookies).mockReturnValue(cookiesMock)

      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json'])

      const locale = getLocaleFromCookies()

      expect(locale).toBeUndefined()
    })
  })

  describe('validateLocale', () => {
    it('should return the locale if it exists in the available locales', async () => {
      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json'])

      const locale = await validateLocale('fr')

      expect(locale).toBe('fr')
    })

    it('should return undefined for invalid locales', async () => {
      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json'])

      const locale = await validateLocale('de')

      expect(locale).toBeUndefined()
    })

    it('should return undefined if no locale is provided', async () => {
      const locale = await validateLocale()

      expect(locale).toBeUndefined()
    })
  })

  describe('setLocaleCookie', () => {
    it('should set the locale cookie', async () => {
      const cookiesMock = { set: vi.fn() }
      vi.mocked(headersModule.cookies).mockReturnValue(cookiesMock)

      await setLocaleCookie('fr')

      expect(cookiesMock.set).toHaveBeenCalledWith('NEXT_LOCALE', 'fr')
    })
  })

  describe('resolveLocale', () => {
    it('should resolve the locale based on requestLocale > cookies > headers > defaultLocale', async () => {
      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json'])

      // Mock request locale
      const requestLocale = Promise.resolve('fr')

      // Mock cookies
      const cookiesMock = { get: vi.fn().mockReturnValue({ value: 'en' }) }
      vi.mocked(headersModule.cookies).mockReturnValue(cookiesMock)

      // Mock headers
      const headersMock = { get: vi.fn().mockReturnValue('de-DE,en;q=0.8') }
      vi.mocked(headersModule.headers).mockReturnValue(headersMock)

      const resolvedLocale = await resolveLocale(requestLocale)

      expect(resolvedLocale).toBe('fr') // Precedence: requestLocale > cookies > headers > default
    })

    it('should fall back to cookies, then headers, then defaultLocale', async () => {
      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json'])

      const requestLocale = Promise.resolve()

      const cookiesMock = { get: vi.fn().mockReturnValue({ value: 'fr' }) }
      vi.mocked(headersModule.cookies).mockReturnValue(cookiesMock)

      const headersMock = { get: vi.fn().mockReturnValue('en-US,en;q=0.8') }
      vi.mocked(headersModule.headers).mockReturnValue(headersMock)

      const resolvedLocale = await resolveLocale(requestLocale)

      expect(resolvedLocale).toBe('fr') // Precedence: cookies > headers > default
    })

    it('should fall back to the default locale if no other locale is available', async () => {
      vi.mocked(fs.readdir).mockResolvedValue(['en.json', 'fr.json'])

      const requestLocale = Promise.resolve()

      const cookiesMock = { get: vi.fn().mockReturnValue() }
      vi.mocked(headersModule.cookies).mockReturnValue(cookiesMock)

      const headersMock = { get: vi.fn().mockReturnValue() }
      vi.mocked(headersModule.headers).mockReturnValue(headersMock)

      const resolvedLocale = await resolveLocale(requestLocale)

      expect(resolvedLocale).toBe('en') // Falls back to defaultLocale
    })
  })
})
