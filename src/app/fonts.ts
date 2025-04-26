import localFont from 'next/font/local'

export const Inter = localFont({
  preload: true,
  display: 'swap',
  variable: '--font-inter',
  src: [
    { path: '../../public/fonts/Inter/Inter-Thin.woff2', weight: '100', style: 'normal' },
    { path: '../../public/fonts/Inter/Inter-ThinItalic.woff2', weight: '100', style: 'italic' },
    { path: '../../public/fonts/Inter/Inter-ExtraLight.woff2', weight: '200', style: 'normal' },
    { path: '../../public/fonts/Inter/Inter-ExtraLightItalic.woff2', weight: '200', style: 'italic' },
    { path: '../../public/fonts/Inter/Inter-Light.woff2', weight: '300', style: 'normal' },
    { path: '../../public/fonts/Inter/Inter-LightItalic.woff2', weight: '300', style: 'italic' },
    { path: '../../public/fonts/Inter/Inter-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/Inter/Inter-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../../public/fonts/Inter/Inter-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/Inter/Inter-MediumItalic.woff2', weight: '500', style: 'italic' },
    { path: '../../public/fonts/Inter/Inter-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/Inter/Inter-SemiBoldItalic.woff2', weight: '600', style: 'italic' },
    { path: '../../public/fonts/Inter/Inter-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/Inter/Inter-BoldItalic.woff2', weight: '700', style: 'italic' },
    { path: '../../public/fonts/Inter/Inter-ExtraBold.woff2', weight: '800', style: 'normal' },
    { path: '../../public/fonts/Inter/Inter-ExtraBoldItalic.woff2', weight: '800', style: 'italic' },
    { path: '../../public/fonts/Inter/Inter-Black.woff2', weight: '900', style: 'normal' },
    { path: '../../public/fonts/Inter/Inter-BlackItalic.woff2', weight: '900', style: 'italic' }
  ]
})

export const IBMPlexSerif = localFont({
  preload: true,
  display: 'swap',
  variable: '--font-ibm-plex-serif',
  src: [
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-Thin.woff2', weight: '100', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-ThinItalic.woff2', weight: '100', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-ExtraLight.woff2', weight: '200', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-ExtraLightItalic.woff2', weight: '200', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-Light.woff2', weight: '300', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-LightItalic.woff2', weight: '300', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-MediumItalic.woff2', weight: '500', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-SemiBoldItalic.woff2', weight: '600', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSerif/IBMPlexSerif-BoldItalic.woff2', weight: '700', style: 'italic' }
  ]
})

export const IBMPlexSans = localFont({
  preload: true,
  display: 'swap',
  variable: '--font-ibm-plex-sans',
  src: [
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-Thin.woff2', weight: '100', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-ThinItalic.woff2', weight: '100', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-ExtraLight.woff2', weight: '200', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-ExtraLightItalic.woff2', weight: '200', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-Light.woff2', weight: '300', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-LightItalic.woff2', weight: '300', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-MediumItalic.woff2', weight: '500', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-SemiBoldItalic.woff2', weight: '600', style: 'italic' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/IBMPlexSans/IBMPlexSans-BoldItalic.woff2', weight: '700', style: 'italic' }
  ]
})

export const IBMPlexMono = localFont({
  preload: true,
  display: 'swap',
  variable: '--font-ibm-plex-mono',
  src: [
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-Thin.woff2', weight: '100', style: 'normal' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-ThinItalic.woff2', weight: '100', style: 'italic' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-ExtraLight.woff2', weight: '200', style: 'normal' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-ExtraLightItalic.woff2', weight: '200', style: 'italic' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-Light.woff2', weight: '300', style: 'normal' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-LightItalic.woff2', weight: '300', style: 'italic' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-MediumItalic.woff2', weight: '500', style: 'italic' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-SemiBoldItalic.woff2', weight: '600', style: 'italic' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/IBMPlexMono/IBMPlexMono-BoldItalic.woff2', weight: '700', style: 'italic' }
  ]
})
