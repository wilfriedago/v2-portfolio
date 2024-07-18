/* eslint-disable no-underscore-dangle */
import path from "path"
import url from "url"
import { build } from "velite"

const __filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// You might need to insert additional domains in script-src if you are using external services
const ContentSecurityPolicy = [
  "default-src 'self';",
  "script-src 'self' 'unsafe-eval' 'unsafe-inline' *.vercel-scripts.com;",
  "style-src 'self' 'unsafe-inline';",
  "img-src * blob: data:;",
  // "media-src *.s3.amazonaws.com;",
  "connect-src *;",
  "font-src 'self';",
  "frame-src 'self' *.vercel-scripts.com;"
]

const securityHeaders = [
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP
  {
    key: "Content-Security-Policy",
    value: ContentSecurityPolicy.join(" ")
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Embedder-Policy
  {
    key: "Cross-Origin-Embedder-Policy",
    value: "require-corp"
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin"
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
  {
    key: "X-Frame-Options",
    value: "DENY"
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
  {
    key: "X-Content-Type-Options",
    value: "nosniff"
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control
  {
    key: "X-DNS-Prefetch-Control",
    value: "on"
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains"
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Permissions-Policy
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()"
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Opener-Policy
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin"
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Server
  {
    key: "Server",
    value: ""
  }
]

class VeliteWebpackPlugin {
  static started = false

  // eslint-disable-next-line class-methods-use-this
  apply(/** @type {import('webpack').Compiler} */ compiler) {
    // executed three times in nextjs
    // twice for the server (nodejs / edge runtime) and once for the client
    compiler.hooks.beforeCompile.tapPromise("VeliteWebpackPlugin", async () => {
      if (VeliteWebpackPlugin.started) return
      VeliteWebpackPlugin.started = true
      const dev = compiler.options.mode === "development"
      await build({ watch: dev, clean: !dev, strict: !dev })
    })
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }]
  },
  sassOptions: {
    includePaths: [path.join(__dirname, "src/styles")]
  },
  webpack: (config) => {
    config.plugins.push(new VeliteWebpackPlugin())
    return config
  },
  images: {
    remotePatterns: [
      {
        hostname: "raw.githubusercontent.com"
      },
      {
        hostname: "avatars.githubusercontent.com"
      },
      {
        hostname: "github.com"
      }
    ],
    formats: ["image/avif", "image/webp"]
  }
}

export default nextConfig
