import { Inter, JetBrains_Mono } from 'next/font/google'

export const inter = Inter({
  display: 'swap',
  preload: true,
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-inter'
})

export const jetbrainsMono = JetBrains_Mono({
  display: 'swap',
  preload: true,
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-jetbrains-mono'
})
