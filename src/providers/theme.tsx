import { ThemeProvider as NextThemeProvider } from 'next-themes'

export function ThemeProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <NextThemeProvider attribute="class" defaultTheme="system" storageKey="next-theme" nonce="ce40eb49" enableSystem>
      {children}
    </NextThemeProvider>
  )
}
