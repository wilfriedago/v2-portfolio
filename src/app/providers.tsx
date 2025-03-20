import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { NuqsAdapter } from 'nuqs/adapters/next/app'

import { ArticlesProvider } from '@/features/articles/provider'
import { SWRProvider, ThemeProvider, TooltipProvider } from '@/providers'

export default async function Providers({ children }: NextLayoutProps) {
  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      <ThemeProvider>
        <SWRProvider>
          <TooltipProvider>
            <ArticlesProvider>
              <NuqsAdapter>
                {children}
              </NuqsAdapter>
            </ArticlesProvider>
            <Analytics />
            <SpeedInsights />
          </TooltipProvider>
        </SWRProvider>
      </ThemeProvider>
    </NextIntlClientProvider>
  )
}
