import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/utils/index.ts'),
      name: 'TsSDKUtils',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => {
        if (format === 'umd') {
          return 'utils.min.js'
        } else if (format === 'cjs') {
          return 'utils.cjs'
        }
        return 'utils.js'
      }
    },
    outDir: 'dist',
    emptyOutDir: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
})