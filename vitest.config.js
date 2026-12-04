import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, 'utils/.internal/**'],
    coverage: {
      provider: 'v8',
      include: [
        'utils/add.js',
        'utils/chunk.js',
        'utils/filter.js',
        'utils/isEmpty.js',
        'utils/toNumber.js',
        'utils/reduce.js',
        'utils/map.js',
        'utils/get.js',
        'utils/upperFirst.js',
        'utils/words.js'
      ],
      exclude: ['utils/.internal/**'],
      reporter: ['text', 'lcov'],
      reportOnFailure: true,
    },
  },
})
