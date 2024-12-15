import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'

import { ArticlesProvider } from '@/features/articles/provider'
import { SWRProvider, ThemeProvider, TooltipProvider } from '@/providers'

export default async function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      <ThemeProvider>
        <SWRProvider>
          <TooltipProvider>
            <ArticlesProvider>
              {children}
            </ArticlesProvider>
            <Analytics />
            <SpeedInsights />
          </TooltipProvider>
        </SWRProvider>
      </ThemeProvider>
    </NextIntlClientProvider>
  )
}
