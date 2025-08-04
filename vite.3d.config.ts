import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    dts({
      outDir: 'dist/3d',
      include: ['src/3d/**/*']
    })
  ],
  build: {
    lib: {
      entry: 'src/3d/index.ts',
      name: 'SDK3D',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => {
        switch (format) {
          case 'es':
            return '3d.js';
          case 'cjs':
            return '3d.cjs';
          case 'umd':
            return '3d.min.js';
          default:
            return `3d.${format}.js`;
        }
      }
    },
    target: 'es2015',
    outDir: 'dist/3d',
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