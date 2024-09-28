import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    include: ['src/**/*.{test,spec}.?(c|m)[jt]s?(x)'],
    environment: 'happy-dom',
    coverage: {
      provider: 'istanbul' // or 'v8'
    },
    browser: {
      enabled: true,
      name: 'chromium',
      provider: 'playwright'
    }
  }
})
