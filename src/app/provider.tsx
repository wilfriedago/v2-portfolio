import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'

import { ArticlesProvider } from '~/modules/articles/provider'
import { Scan, SWRProvider, ThemeProvider, TooltipProvider } from '~/providers'

export default async function RootProvider({ children }: NextLayoutProps) {
  return (
    <NextIntlClientProvider messages={await getMessages()}>
      <ThemeProvider>
        <SWRProvider>
          <TooltipProvider>
            <ArticlesProvider>
              {children}
            </ArticlesProvider>
            <Scan />
            <Analytics />
            <SpeedInsights />
          </TooltipProvider>
        </SWRProvider>
      </ThemeProvider>
    </NextIntlClientProvider>
  )
}
