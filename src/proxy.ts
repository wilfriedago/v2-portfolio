import { Buffer } from 'node:buffer'

import { type NextRequest, NextResponse } from 'next/server'

const securityHeaders = {
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin
  'Access-Control-Allow-Origin': '*',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Embedder-Policy
  'Cross-Origin-Embedder-Policy': 'require-corp',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Opener-Policy
  'Cross-Origin-Opener-Policy': 'same-origin',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Resource-Policy
  'Cross-Origin-Resource-Policy': 'same-origin',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Permissions-Policy
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
  'Referrer-Policy': 'strict-origin-when-cross-origin',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Upgrade-Insecure-Requests
  'Upgrade-Insecure-Requests': '1',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
  'X-Content-Type-Options': 'nosniff',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control
  'X-DNS-Prefetch-Control': 'on',

  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
  'X-Frame-Options': 'SAMEORIGIN'

}

function getContentSecurityPolicies(nonce: string) {
  const isDevelopment = process.env.NODE_ENV === 'development'

  return {
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/default-src
    'default-src': ['\'none\''],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/connect-src
    'connect-src': ['\'self\'', '*.scdn.co'],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/font-src
    'font-src': ['\'self\'', 'data:'],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/media-src
    'media-src': ['\'self\'', 'blob:', '*.scdn.co'],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/frame-src
    'frame-src': ['*.vercel-scripts.com'],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/img-src
    'img-src': ['\'self\'', 'blob:', 'data:', '*.scdn.co', '*.githubusercontent.com'],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/script-src
    'script-src': [
      '\'self\'',
      `'nonce-${nonce}'`,
      '\'strict-dynamic\'',
      '*.vercel-scripts.com',
      'vercel.live',
      '*.cloudflareinsights.com',
      ...(isDevelopment ? ['\'unsafe-eval\''] : [])
    ],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/style-src
    'style-src': ['\'self\'', ...(isDevelopment ? ['\'unsafe-inline\''] : [`'nonce-${nonce}'`])],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/worker-src
    'worker-src': ['\'self\'', 'blob:'],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/object-src
    'object-src': ['\'self\'', 'data:'],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/base-uri
    'base-uri': ['\'self\''],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/form-action
    'form-action': ['\'self\''],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/child-src
    'frame-ancestors': ['\'self\''],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/manifest-src
    'manifest-src': ['\'self\'', 'data:'],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/block-all-mixed-content
    'upgrade-insecure-requests': []
  }
}

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const headers = new Headers(request.headers)
  const contentSecurityPolicies = getContentSecurityPolicies(nonce)

  const contentSecurityPolicyHeaders = Object.entries(contentSecurityPolicies).map(([key, value]) => `${key} ${value.join(' ')}`).join('; ')
  headers.set('x-nonce', nonce)
  headers.set('Content-Security-Policy', contentSecurityPolicyHeaders)

  const securityHeadersKeys = Object.entries(securityHeaders).map(([key, value]) => ({ key, value }))
  for (const { key, value } of securityHeadersKeys) {
    headers.set(key, value)
  }

  const response = NextResponse.next({ request: { headers } })

  response.headers.set('Content-Security-Policy', contentSecurityPolicyHeaders)

  for (const { key, value } of securityHeadersKeys) {
    response.headers.set(key, value)
  }

  return response
}

export const config = {
  matcher: [
    /**
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - sitemap.xml (sitemap file)
     * - robots.txt (robots file)
     * - manifest.webmanifest (manifest file)
     * - icon (icons)
     */
    {
      // source: '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|manifest|icon).*)',
      source: '/(.*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' }
      ]
    }
  ]
}
