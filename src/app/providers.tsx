import { ThemeProvider } from 'next-themes'

export default function Providers({ children }: React.PropsWithChildren) {
  return (
    <ThemeProvider attribute="class" storageKey="theme" nonce="ce40eb49" enableColorScheme enableSystem>
      {children}
    </ThemeProvider>
  )
}
