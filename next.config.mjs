import path from 'node:path'
import url from 'node:url'

import { build } from 'velite'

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

class VeliteWebpackPlugin {
  // eslint-disable-next-line sonarjs/public-static-readonly
  static started = false

  apply(/** @type {import('webpack').Compiler} */ compiler) {
    compiler.hooks.beforeCompile.tapPromise('VeliteWebpackPlugin', async () => {
      if (VeliteWebpackPlugin.started) {
        return
      }
      VeliteWebpackPlugin.started = true
      const dev = compiler.options.mode === 'development'

      await build({ clean: !dev, strict: !dev, watch: dev, logLevel: dev ? 'debug' : 'info' })
    })
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ headers: Object.entries(securityHeaders).map(([key, value]) => ({ key, value })), source: '/(.*)' }]
  },
  devIndicators: {
    buildActivity: true,
    buildActivityPosition: 'bottom-left'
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
  webpack: (config) => {
    config.plugins.push(new VeliteWebpackPlugin())
    return config
  }
}

export default nextConfig
