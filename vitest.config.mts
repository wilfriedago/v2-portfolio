import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    include: ['src/**/*.{test,spec}.?(c|m)[jt]s?(x)'],
    reporters: process.env['CI'] ? ['github-actions'] : ['verbose'],
    environment: 'happy-dom',
    coverage: {
      reporter: ['text', 'json', 'html'],
      provider: 'istanbul' // or 'v8'
    },
    typecheck: {
      enabled: true,
      tsconfig: 'tsconfig.json'
    }
  }
})
