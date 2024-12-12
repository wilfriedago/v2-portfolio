import { type NextRequest, NextResponse } from 'next/server'

// const devPolicies = process.env.NODE_ENV === 'development' ? ['\'unsafe-inline\'', '\'unsafe-eval\''] : ['\'nonce-ce40eb49\'']

export const middleware = (request: NextRequest) => {
  const ContentSecurityPolicies = {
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
    // 'script-src': ['\'self\'', '*.vercel-scripts.com', 'vercel.live', '*.cloudflareinsights.com', ...devPolicies],
    'script-src': ['\'self\'', '*.vercel-scripts.com', 'vercel.live', '*.cloudflareinsights.com', '\'unsafe-inline\'', '\'unsafe-eval\''], // FIXME: Remove unsafe-inline and unsafe-eval, this is a temporary fix for the issue in production

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/style-src
    // 'style-src': ['\'self\'', ...devPolicies],
    'style-src': ['\'self\'', '\'unsafe-inline\'', '\'unsafe-eval\''], // FIXME: Remove unsafe-inline and unsafe-eval, this is a temporary fix for the issue in production

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/worker-src
    'worker-src': ['\'self\'', 'blob:'],

    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/object-src
    'object-src': ['\'none\''],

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

  const contentSecurityPolicyHeaders = Object.entries(ContentSecurityPolicies).map(([key, value]) => `${key} ${value.join(' ')}`).join('; ')

  const headers = new Headers(request.headers)

  headers.set('Content-Security-Policy', contentSecurityPolicyHeaders)

  const response = NextResponse.next({ request: { headers } })
  response.headers.set('Content-Security-Policy', contentSecurityPolicyHeaders)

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
      source: '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|manifest|icon).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' }
      ]
    }
  ]
}
