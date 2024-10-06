import { IBM_Plex_Mono, Inter } from 'next/font/google'
import localFont from 'next/font/local'

export const satoshi = localFont({
  preload: true,
  display: 'swap',
  variable: '--font-satoshi',
  src: [
    { path: '../../public/fonts/satoshi/Satoshi-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/satoshi/Satoshi-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/satoshi/Satoshi-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/satoshi/Satoshi-Black.woff2', weight: '900', style: 'normal' }
  ]
})

export const inter = Inter({
  preload: true,
  display: 'swap',
  variable: '--font-inter',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: 'normal',
  subsets: ['latin']
})

export const IBMPlexMono = IBM_Plex_Mono({
  preload: true,
  display: 'swap',
  variable: '--font-ibm-plex-mono',
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  style: 'normal',
  subsets: ['latin']
})
