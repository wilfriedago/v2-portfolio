import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  logLevel: process.env['CI'] ? 'info' : 'warn',
  test: {
    include: ['src/**/*.test.?(c|m)[jt]s?(x)'],
    watch: false,
    environment: 'jsdom',
    reporters: process.env['CI'] ? ['github-actions'] : ['verbose'],
    coverage: {
      reporter: ['text', 'json', 'html'],
      provider: 'istanbul' // or 'v8'
    }
  }
})
