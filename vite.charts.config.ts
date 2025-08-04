import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    dts({
      outDir: 'dist/charts',
      include: ['src/charts/**/*']
    })
  ],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  },
  build: {
    lib: {
      entry: 'src/charts/index.ts',
      name: 'SDKCharts',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => {
        switch (format) {
          case 'es':
            return 'charts.js';
          case 'cjs':
            return 'charts.cjs';
          case 'umd':
            return 'charts.min.js';
          default:
            return `charts.${format}.js`;
        }
      }
    },
    target: 'es2015',
    outDir: 'dist/charts',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    sourcemap: true,
    rollupOptions: {
      external: [],
      output: {
        globals: {}
      }
    }
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  esbuild: {
    target: 'es2015'
  }
});