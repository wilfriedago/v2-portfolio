import { SWRProvider, ThemeProvider, TooltipProvider } from '@/providers'

export default function Providers({ children }: React.PropsWithChildren) {
  return (
    <ThemeProvider>
      <SWRProvider>
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </SWRProvider>
    </ThemeProvider>
  )
}
