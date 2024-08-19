import { ThemeProvider } from "next-themes"

export default function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" storageKey="theme" enableColorScheme enableSystem>
      {children}
    </ThemeProvider>
  )
}
