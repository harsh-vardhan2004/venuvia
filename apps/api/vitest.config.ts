import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  root: path.resolve(__dirname),
  css: {
    postcss: {
      plugins: []
    }
  },
  test: {
    globals: true,
    environment: 'node',
    root: path.resolve(__dirname),
    testTimeout: 20000,
    hookTimeout: 20000
  }
})
