// @ts-check

export default {
  plugins: {
    autoprefixer: {},
    tailwindcss: {},
    ...(process.env.NODE_ENV === 'development' ? {} : { cssnano: {} })
  }
}
