import { ThemeProvider as NextThemeProvider } from 'next-themes'

export const ThemeProvider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <NextThemeProvider attribute="class" storageKey="theme" nonce="ce40eb49" enableColorScheme enableSystem>
      {children}
    </NextThemeProvider>
  )
}
