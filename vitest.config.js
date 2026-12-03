import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, 'src/.internal/**'],
    coverage: {
      provider: 'v8',
      include: ['src/*.js'],
      exclude: ['src/.internal/**'],
      reporter: ['text', 'lcov'],
    },
  },
})
