// @ts-check

export default {
  plugins: {
    '@tailwindcss/postcss': {
      // FIXME: This is a temporary workaround for a bug in Tailwind CSS x PostCSS x Next.js, check https://github.com/vercel/next.js/issues/75817 for more information.
      optimize: { minify: false }
    }
  }
}
