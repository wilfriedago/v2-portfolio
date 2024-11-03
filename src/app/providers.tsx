import { SWRProvider, ThemeProvider } from '@/providers'

export default function Providers({ children }: React.PropsWithChildren) {
  return (
    <ThemeProvider>
      <SWRProvider>
        {children}
      </SWRProvider>
    </ThemeProvider>
  )
}
