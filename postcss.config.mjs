const config = {
  plugins: {
    '@tailwindcss/postcss': {
      // FIXME: This is a temporary workaround for a bug in Tailwind CSS x PostCSS x Next.js, check https://github.com/vercel/next.js/discussions/76246
      optimize: { minify: false }
    }
  }
}

export default config
