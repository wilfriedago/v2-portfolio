// @ts-check

import createNextIntlPlugin from 'next-intl/plugin'

const securityHeaders = {
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Embedder-Policy
  'Cross-Origin-Embedder-Policy': 'require-corp',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
  'Referrer-Policy': 'strict-origin-when-cross-origin',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
  'X-Frame-Options': 'SAMEORIGIN',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
  'X-Content-Type-Options': 'nosniff',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control
  'X-DNS-Prefetch-Control': 'on',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Permissions-Policy
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Opener-Policy
  'Cross-Origin-Opener-Policy': 'same-origin',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Resource-Policy
  'Cross-Origin-Resource-Policy': 'same-origin',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection
  'X-XSS-Protection': '1; mode=block',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin
  'Access-Control-Allow-Origin': '*'
}

const __IS_DEV__ = process.argv.includes('dev')
const __IS_BUILD__ = process.argv.includes('build')

if (!process.env['VELITE_STARTED'] && (__IS_DEV__ || __IS_BUILD__)) {
  process.env['VELITE_STARTED'] = '1'
  const { build } = await import('velite')
  await build({ strict: true, watch: __IS_DEV__, clean: __IS_BUILD__, logLevel: __IS_DEV__ ? 'debug' : 'info' })
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  logging: {
    fetches: {
      hmrRefreshes: __IS_DEV__,
      fullUrl: __IS_DEV__
    }
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { hostname: 'i.scdn.co' },
      { hostname: 'github.com' },
      { hostname: 'raw.githubusercontent.com' },
      { hostname: 'avatars.githubusercontent.com' }
    ]
  },
  sassOptions: {
    silenceDeprecations: ['legacy-js-api']
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: Object.entries(securityHeaders).map(([key, value]) => ({ key, value }))
    }]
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
      { source: '/blog.rss.xml', destination: '/feed/rss.xml' },
      { source: '/blog.atom.xml', destination: '/feed/atom.xml' },
      { source: '/blog/feed', destination: '/feed/rss.xml' },
      { source: '/blog/rss', destination: '/feed/rss.xml' },
      { source: '/blog/atom', destination: '/feed/atom.xml' },
      { source: '/blog/json', destination: '/feed/feed.json' },
      { source: '/blog/feed.xml', destination: '/feed/rss.xml' },
      { source: '/blog/rss.xml', destination: '/feed/rss.xml' },
      { source: '/blog/atom.xml', destination: '/feed/atom.xml' },
      { source: '/blog/json.json', destination: '/feed/feed.json' },
      // Misc
      { source: '/resume', destination: '/pdfs/RESUME_WILFRIED_AGO.pdf' },
      { source: '/resume.pdf', destination: '/pdfs/RESUME_WILFRIED_AGO.pdf' },
      { source: '/cv', destination: '/pdfs/CV_WILFRIED_AGO.pdf' },
      { source: '/cv.pdf', destination: '/pdfs/CV_WILFRIED_AGO.pdf' }
    ]
  }
}

const withNextIntl = createNextIntlPlugin('./src/libs/i18n.ts')

export default withNextIntl(nextConfig)
