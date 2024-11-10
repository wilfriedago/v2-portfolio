import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

const vitestConfig = defineConfig({
  plugins: [react(), tsconfigPaths()],
  logLevel: process.env['CI'] ? 'info' : 'warn',
  test: {
    include: ['src/**/*.{test,spec}.?(c|m)[jt]s?(x)'],
    environment: 'jsdom',
    reporters: process.env['CI'] ? ['github-actions'] : ['verbose'],
    coverage: {
      reporter: ['text', 'json', 'html'],
      provider: 'istanbul' // or 'v8'
    }
  }
})

export default vitestConfig
