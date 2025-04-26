import nextBundleAnalyzer from '@next/bundle-analyzer'
import nextIntlPlugin from 'next-intl/plugin'

const __IS_DEV__ = process.argv.includes('dev')
const __IS_BUILD__ = process.argv.includes('build')

if (!process.env.VELITE_STARTED && (__IS_DEV__ || __IS_BUILD__)) {
  process.env.VELITE_STARTED = '1'
  const { build } = await import('velite')
  await build({ strict: true, watch: __IS_DEV__, clean: __IS_BUILD__, logLevel: __IS_DEV__ ? 'debug' : 'info' })
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compiler: {
    removeConsole: __IS_BUILD__ ? { exclude: ['error', 'warn'] } : false
  },
  productionBrowserSourceMaps: __IS_DEV__,
  experimental: {
    reactCompiler: true,
    viewTransition: true,
    serverMinification: true,
    turbopackSourceMaps: __IS_DEV__
  },
  logging: {
    incomingRequests: __IS_DEV__,
    fetches: {
      hmrRefreshes: __IS_DEV__,
      fullUrl: __IS_DEV__
    }
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**' }
    ]
  },
  async rewrites() {
    return [
      // Feed
      { source: '/rss.xml', destination: '/feed/rss.xml' },
      { source: '/atom.xml', destination: '/feed/atom.xml' },
      { source: '/feed.json', destination: '/feed/feed.json' },
      { source: '/feed.xml', destination: '/feed/rss.xml' },
      { source: '/feed', destination: '/feed/rss.xml' },
      { source: '/rss', destination: '/feed/rss.xml' },
      { source: '/atom', destination: '/feed/atom.xml' },
      { source: '/json', destination: '/feed/feed.json' },
      { source: '/feed.rss', destination: '/feed/rss.xml' },
      { source: '/blog.rss', destination: '/feed/rss.xml' },
      { source: '/blog.atom', destination: '/feed/atom.xml' },
      { source: '/blog.json', destination: '/feed/feed.json' },
      { source: '/blog.feed', destination: '/feed/rss.xml' },
      { source: '/blog/feed', destination: '/feed/rss.xml' },
      { source: '/blog/rss', destination: '/feed/rss.xml' },
      { source: '/blog/atom', destination: '/feed/atom.xml' },
      { source: '/blog/json', destination: '/feed/feed.json' },
      { source: '/blog/feed.xml', destination: '/feed/rss.xml' },
      { source: '/blog/rss.xml', destination: '/feed/rss.xml' },
      { source: '/blog/atom.xml', destination: '/feed/atom.xml' },

      // Misc
      { source: '/resume', destination: '/pdfs/RESUME_WILFRIED_AGO.pdf' },
      { source: '/resume.pdf', destination: '/pdfs/RESUME_WILFRIED_AGO.pdf' },
      { source: '/cv', destination: '/pdfs/CV_WILFRIED_AGO.pdf' },
      { source: '/cv.pdf', destination: '/pdfs/CV_WILFRIED_AGO.pdf' },

      // i18n
      { source: '/en', destination: '/?locale=en' },
      { source: '/fr', destination: '/?locale=fr' },
      { source: '/de/', destination: '/?locale=de' },
      { source: '/en/:path*', destination: '/:path*?locale=en' },
      { source: '/fr/:path*', destination: '/:path*?locale=fr' },
      { source: '/de/:path*', destination: '/:path*?locale=de' },

      // Security
      { source: '/.well-known/security.txt', destination: '/security.txt' }
    ]
  }
}

const withNextIntl = nextIntlPlugin('./src/configs/i18n.ts')

const withBundleAnalyzer = nextBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
  logLevel: 'info',
  openAnalyzer: false
})

export default withBundleAnalyzer(withNextIntl(nextConfig))
