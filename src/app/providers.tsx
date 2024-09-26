import { headers } from 'next/headers'

import { ThemeProvider } from 'next-themes'

export default function Providers({ children }: React.PropsWithChildren<unknown>) {
  const nonce = headers().get('x-nonce')!

  return (
    <ThemeProvider attribute="class" defaultTheme="system" storageKey="theme" nonce={nonce} enableColorScheme enableSystem>
      {children}
    </ThemeProvider>
  )
}
