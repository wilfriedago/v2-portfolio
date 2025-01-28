import { IBM_Plex_Mono, IBM_Plex_Serif, Inter as InterFont } from 'next/font/google'

export const Inter = InterFont({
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

export const IBMPlexSerif = IBM_Plex_Serif({
  preload: true,
  display: 'swap',
  variable: '--font-ibm-plex-serif',
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  style: 'normal',
  subsets: ['latin']
})
