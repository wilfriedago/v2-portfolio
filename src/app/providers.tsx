import { headers } from 'next/headers'

import { ThemeProvider } from 'next-themes'

export default function Providers({ children }: React.PropsWithChildren) {
  const nonce = headers().get('x-nonce')!

  return (
    <ThemeProvider attribute="class" storageKey="theme" nonce={nonce} enableColorScheme enableSystem>
      {children}
    </ThemeProvider>
  )
}
