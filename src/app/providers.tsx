import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import { SWRProvider, ThemeProvider, TooltipProvider } from '@/providers'

export default function Providers({ children }: React.PropsWithChildren) {
  return (
    <ThemeProvider>
      <SWRProvider>
        <TooltipProvider>
          {children}
          <Analytics />
          <SpeedInsights />
        </TooltipProvider>
      </SWRProvider>
    </ThemeProvider>
  )
}
