// @ts-check

import path from 'node:path'
import url from 'node:url'

const __filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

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
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',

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

const isDev = process.argv.includes('dev')
const isBuild = process.argv.includes('build')

if (!process.env['VELITE_STARTED'] && (isDev || isBuild)) {
  process.env['VELITE_STARTED'] = '1'
  const { build } = await import('velite')
  await build({ strict: true, watch: isDev, clean: isBuild, logLevel: process.env.NODE_ENV === 'production' ? 'info' : 'debug' })
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    turbo: {
      rules: {
        '*.scss': {
          loaders: ['sass-loader'],
          as: '*.css'
        }
      }
    }
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { hostname: 'github.com' },
      { hostname: 'raw.githubusercontent.com' },
      { hostname: 'avatars.githubusercontent.com' }
    ]
  },
  sassOptions: {
    includePaths: [path.join(__dirname, 'src/styles')]
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: Object.entries(securityHeaders).map(([key, value]) => ({ key, value }))
    }]
  },
  async rewrites() {
    return [
      {
        source: '/rss.xml',
        destination: '/feed/rss.xml'
      },
      {
        source: '/atom.xml',
        destination: '/feed/atom.xml'
      },
      {
        source: '/feed.json',
        destination: '/feed/feed.json'
      },
      {
        source: '/rss',
        destination: '/feed/rss.xml'
      },
      {
        source: '/feed',
        destination: '/feed/rss.xml'
      },
      {
        source: '/atom',
        destination: '/feed/atom.xml'
      },
      {
        source: '/json',
        destination: '/feed/feed.json'
      }
    ]
  }
}

export default nextConfig
