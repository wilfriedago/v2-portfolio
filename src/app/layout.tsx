import '@/styles/main.scss'

import type { Metadata, Viewport } from 'next'
import Link from 'next/link'

import { getLocale } from 'next-intl/server'
import { ViewTransitions } from 'next-view-transitions'

import { Button } from '@/components/atoms'
import { GridPattern } from '@/components/molecules'
import { Banner, Footer, Header } from '@/components/organisms'
import { METADATA } from '@/constants'
import { cx } from '@/utils/cx'

import { IBMPlexMono, inter } from './fonts'
import Providers from './providers'

export const metadata: Metadata = {
  metadataBase: new URL(METADATA.url),
  openGraph: {
    title: {
      default: METADATA.author.name,
      template: `%s – ${METADATA.author.name}`
    }
  },
  title: {
    default: METADATA.author.name,
    template: `%s – ${METADATA.author.name}`
  },
  twitter: {
    title: {
      default: METADATA.author.name,
      template: `%s – ${METADATA.author.name}`
    }
  }
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  initialScale: 1,
  userScalable: false,
  minimumScale: 1,
  maximumScale: 1,
  themeColor: [
    { color: '#f5f5f5', media: '(prefers-color-scheme: light)' }, // TODO: Update the color
    { color: '#000', media: '(prefers-color-scheme: dark)' } // TODO: Update the color
  ],
  viewportFit: 'auto',
  width: 'device-width'
}

export default async function RootLayout({ children }: NextLayoutProps) {
  const locale = await getLocale()

  return (
    <ViewTransitions>
      <html lang={locale} dir="ltr" className={cx(inter.variable, IBMPlexMono.variable)} suppressHydrationWarning>
        <body className="mx-auto h-full max-w-screen-2xl scroll-smooth font-sans text-base font-normal leading-normal">
          <Providers>
            <Button variant="secondary" size="lg" className="sr-only focus:not-sr-only focus:fixed focus:start-1 focus:top-1.5 focus:z-50" asChild>
              <Link href="#main">Skip to main content</Link>
            </Button>
            <div className="flex w-full bg-white dark:bg-zinc-900/20">
              <div className="fixed inset-0 flex justify-center sm:px-8">
                <div className="flex w-full max-w-7xl lg:px-8">
                  <div className="w-full bg-white ring-1 ring-zinc-100 dark:bg-zinc-900/80 dark:ring-zinc-300/20" />
                </div>
              </div>
              <div className="absolute inset-0 mx-0 max-w-none overflow-hidden">
                <div className="absolute left-1/2 top-0 ml-[-38rem] h-[25rem] w-[81.25rem] dark:[mask-image:linear-gradient(white,transparent)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#36b49f] to-[#DBFF75] opacity-60 [mask-image:radial-gradient(farthest-side_at_top,white,transparent)] dark:from-[#36b49f]/40 dark:to-[#DBFF75]/40 dark:opacity-100">
                    <GridPattern
                      width={72}
                      height={56}
                      x={-12}
                      y={4}
                      squares={[[4, 3], [2, 1], [7, 3], [10, 6]]}
                      className="absolute -inset-y-1/2 inset-x-0 h-[200%] w-full skew-y-[-18deg] fill-black/40 stroke-black/50 mix-blend-overlay dark:fill-white/2.5 dark:stroke-white/5"
                    />
                  </div>
                  <svg
                    viewBox="0 0 1113 440"
                    aria-hidden="true"
                    className="absolute left-1/2 top-0 ml-[-19rem] w-[69.5625rem] fill-white blur-[26px] dark:hidden"
                  >
                    <path d="M.016 439.5s-9.5-300 434-300S882.516 20 882.516 20V0h230.004v439.5H.016Z" />
                  </svg>
                </div>
              </div>
              <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
                <Banner>🚧 Please excuse my dust. This site is under construction 🚧</Banner>
                <Header />
                <main id="main" className="flex-auto">
                  <div className="mt-16 sm:mt-32 sm:px-8">
                    <div className="mx-auto w-full max-w-7xl lg:px-8">
                      <div className="relative px-4 sm:px-8">
                        <div className="mx-auto max-w-2xl space-y-14 md:space-y-20 lg:max-w-6xl">{children}</div>
                      </div>
                    </div>
                  </div>
                </main>
                <Footer />
              </div>
            </div>
          </Providers>
        </body>
      </html>
    </ViewTransitions>
  )
}
