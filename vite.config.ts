import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    dts({
      insertTypesEntry: true,
      rollupTypes: true,
      tsconfigPath: './tsconfig.json',
      staticImport: true,
      outDir: 'dist',
      include: ['src/index.ts', 'src/**/*.ts'],
      exclude: ['src/**/*.test.ts', 'tests/**/*'],
      entryRoot: 'src'
    })
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'TsSDK',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => {
        const formatMap = {
          umd: 'index.min.js',
          cjs: 'index.cjs',
          es: 'index.js'
        }
        return formatMap[format] || `index.${format}.js`
      }
    },
    target: 'es2024',
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.warn'],
        passes: 2,
        dead_code: true,
        unused: true
      },
      mangle: {
        safari10: true,
        keep_classnames: true,
        keep_fnames: true
      },
      format: {
        comments: false,
        preserve_annotations: true
      }
    },
    sourcemap: true,
    reportCompressedSize: true,
    rollupOptions: {
      external: (id) => id.includes('node_modules'),
      output: {
        globals: {},
        exports: 'named'
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  esbuild: {
    target: 'es2024',
    drop: ['console', 'debugger'],
    legalComments: 'none',
    minifyIdentifiers: true,
    minifySyntax: true,
    minifyWhitespace: true
  }
})