import { getRequestConfig } from 'next-intl/server'

import { resolveLocale } from '@/utils/i18n'

export const SUPPORTED_LOCALES = ['en', 'fr', 'de']

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export const LOCALE_SEARCH_PARAM = 'locale'

export const COOKIE_NAME = 'NEXT_LOCALE'

export default getRequestConfig(async ({ requestLocale }) => {
  const locale: Locale = await resolveLocale(requestLocale as Promise<Locale | undefined>)

  return { locale, messages: (await import(`../../locales/${locale}.json`)).default }
})
