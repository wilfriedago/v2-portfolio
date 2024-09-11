import path from "node:path"
import url from "node:url"

import { build } from "velite"

const __filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// You might need to insert additional domains in script-src if you are using external services
const ContentSecurityPolicy = [
  "default-src 'self';",
  "script-src 'self' 'unsafe-eval' *.vercel-scripts.com 'nonce-4c2c6e3f' 'nonce-caa59401';",
  "style-src 'self' 'unsafe-inline';",
  "img-src * blob: data:;",
  // "media-src *.s3.amazonaws.com;",
  "connect-src *;",
  "font-src 'self' data:;",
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
    value: "" // Don't expose the server software name to the client
  }
]

class VeliteWebpackPlugin {
  // eslint-disable-next-line sonarjs/public-static-readonly
  static started = false

  apply(/** @type {import('webpack').Compiler} */ compiler) {
    compiler.hooks.beforeCompile.tapPromise("VeliteWebpackPlugin", async () => {
      if (VeliteWebpackPlugin.started) return
      VeliteWebpackPlugin.started = true
      const dev = compiler.options.mode === "development"

      await build({ clean: !dev, strict: !dev, watch: dev })
    })
  }
}

/** @type {import('next').NextConfig} */
const config = {
  async headers() {
    return [{ headers: securityHeaders, source: "/(.*)" }]
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { hostname: "github.com" },
      { hostname: "raw.githubusercontent.com" },
      { hostname: "avatars.githubusercontent.com" }
    ]
  },
  sassOptions: {
    includePaths: [path.join(__dirname, "src/styles")]
  },
  webpack: (config) => {
    config.plugins.push(new VeliteWebpackPlugin())
    return config
  }
}

export default config
