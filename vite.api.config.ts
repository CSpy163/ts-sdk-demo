import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/api/index.ts'),
      name: 'TsSDKAPI',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => {
        if (format === 'umd') {
          return 'api.min.js'
        } else if (format === 'cjs') {
          return 'api.cjs'
        }
        return 'api.js'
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