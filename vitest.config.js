import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, 'utils/.internal/**'],
    coverage: {
      provider: 'v8',
      include: ['utils/*.js'],
      exclude: ['utils/.internal/**'],
      reporter: ['text', 'lcov'],
      reportOnFailure: true,
    },
  },
})
