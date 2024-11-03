import { ThemeProvider as NextThemeProvider } from 'next-themes'

export function ThemeProvider({ children }: React.PropsWithChildren) {
  return (
    <NextThemeProvider attribute="class" storageKey="theme" nonce="ce40eb49" enableColorScheme enableSystem>
      {children}
    </NextThemeProvider>
  )
}
