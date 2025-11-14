import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  logLevel: process.env.CI ? 'info' : 'warn',
  test: {
    include: ['src/**/*.test.?(c|m)[jt]s?(x)'],
    watch: false,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    reporters: process.env.CI ? ['github-actions'] : ['verbose'],
    coverage: {
      reporter: ['text', 'json', 'html', 'lcov'],
      provider: 'v8',
      exclude: [
        '**/*.config.*',
        '**/tests/**',
        '**/.next/**',
        '**/node_modules/**',
        '**/dist/**',
        '**/*.d.ts',
        '**/index.ts', // Barrel exports
        '**/types/**',
        '**/.velite/**',
        '**/coverage/**'
      ],
      thresholds: {
        lines: 20, // Start with achievable targets
        functions: 15,
        branches: 15,
        statements: 20
      }
    }
  }
})
