import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    dts({
      outDir: 'dist/encrypt',
      include: ['src/encrypt/**/*']
    })
  ],
  build: {
    outDir: 'dist/encrypt',
    lib: {
      entry: resolve(__dirname, 'src/encrypt/index.ts'),
      name: 'SDKEncrypt',
      fileName: (format) => {
        if (format === 'es') return 'encrypt.js'
        if (format === 'cjs') return 'encrypt.cjs'
        if (format === 'iife') return 'encrypt.min.js'
        return 'encrypt.js'
      },
      formats: ['es', 'cjs', 'iife']
    },
    rollupOptions: {
      external: [],
      output: {
        globals: {},
        exports: 'named'
      }
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    sourcemap: true
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  esbuild: {
    target: 'es2015'
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  }
})