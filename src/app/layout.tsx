import "@/styles/tailwind.scss"

import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"

import { GridPattern } from "@/components/molecules"
import { Footer, Header } from "@/components/organisms"
import { ROUTES, SITE_METADATA } from "@/shared/constants"
import { cx } from "@/utils/cx"

import Providers from "./providers"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  style: "normal",
  preload: true
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  style: "normal",
  preload: true
})

export const metadata: Metadata = {
  title: {
    default: SITE_METADATA.author.name,
    template: `%s – ${SITE_METADATA.author.name}`
  },
  openGraph: {
    title: {
      default: SITE_METADATA.author.name,
      template: `%s – ${SITE_METADATA.author.name}`
    }
  },
  twitter: {
    title: {
      default: SITE_METADATA.author.name,
      template: `%s – ${SITE_METADATA.author.name}`
    }
  },
  alternates: {
    canonical: SITE_METADATA.url,
    types: { "application/rss+xml": ROUTES.FEED }
  },
  metadataBase: new URL(SITE_METADATA.url)
}

export const viewport: Viewport = {
  width: "device-width",
  colorScheme: "light dark",
  initialScale: 1,
  userScalable: true,
  viewportFit: "auto",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" },
    { media: "(prefers-color-scheme: dark)", color: "#000" }
  ]
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={cx(
          inter.variable,
          jetbrainsMono.variable,
          "h-full max-w-screen-2xl mx-auto selection:bg-emerald-500/30 antialiased bg-zinc-50 dark:bg-zinc-950 font-sans font-normal text-base leading-normal"
        )}>
        <Providers>
          <div className="flex w-full">
            <div className="fixed inset-0 flex justify-center sm:px-8">
              <div className="flex w-full max-w-7xl lg:px-8">
                <div className="w-full bg-white ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-300/20" />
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
                    squares={[
                      [4, 3],
                      [2, 1],
                      [7, 3],
                      [10, 6]
                    ]}
                    className="absolute -inset-y-1/2 inset-x-0 h-[200%] w-full skew-y-[-18deg] fill-black/40 stroke-black/50 mix-blend-overlay dark:fill-white/2.5 dark:stroke-white/5"
                  />
                </div>
                <svg
                  viewBox="0 0 1113 440"
                  aria-hidden="true"
                  className="absolute left-1/2 top-0 ml-[-19rem] w-[69.5625rem] fill-white blur-[26px] dark:hidden">
                  <path d="M.016 439.5s-9.5-300 434-300S882.516 20 882.516 20V0h230.004v439.5H.016Z" />
                </svg>
              </div>
            </div>
            <div className="relative flex w-full flex-col overflow-hidden">
              <Header />
              <main className="flex-auto">
                <div className="mt-16 sm:mt-32 sm:px-8">
                  <div className="mx-auto w-full max-w-7xl lg:px-8">
                    <div className="relative px-4 sm:px-8 lg:px-12">
                      <div className="mx-auto max-w-2xl space-y-20 lg:max-w-5xl">{children}</div>
                    </div>
                  </div>
                </div>
              </main>
              <Footer />
            </div>
          </div>
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
