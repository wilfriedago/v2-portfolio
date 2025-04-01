import type { AbstractIntlMessages } from 'next-intl'

import { getRequestConfig } from 'next-intl/server'

import { resolveLocale } from '~/utils/i18n'

export const DEFAULT_LOCALE = 'en'

export const SUPPORTED_LOCALES = ['en', 'fr', 'de']

export const LOCALE_SEARCH_PARAM = 'locale'

export const COOKIE_NAME = 'NEXT_LOCALE'

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await resolveLocale(requestLocale)

  return {
    locale,
    messages: (await import(`../../locales/${locale}.json`) as { default: AbstractIntlMessages }).default
  }
})
