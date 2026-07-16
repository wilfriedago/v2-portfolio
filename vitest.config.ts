import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true
  },
  logLevel: process.env.CI ? 'info' : 'warn',
  test: {
    include: ['src/**/*.test.?(c|m)[jt]s?(x)'],
    watch: false,
    environment: 'jsdom',
    reporters: process.env.CI ? ['github-actions'] : ['verbose'],
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      reporter: ['text', 'json', 'html'],
      provider: 'v8' // or 'istanbul'
    }
  }
})
