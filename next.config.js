const path = require("node:path");
const million = require("million/compiler");
const bundleAnalyzer = require("@next/bundle-analyzer");

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
  openAnalyzer: false
});

const millionConfig = {
  mute: true,
  auto: { rsc: true },
  rsc: true
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    includePaths: [path.join(__dirname, "src/styles")]
  },
  compiler: {
    removeConsole: {
      exclude: ["error"]
    }
  },
  images: {
    remotePatterns: [{ hostname: "raw.githubusercontent.com" }, { hostname: "avatars.githubusercontent.com" }],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"]
  }
};

// @ts-ignore
module.exports = withBundleAnalyzer(million.next(nextConfig, millionConfig));
