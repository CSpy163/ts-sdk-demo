const { build } = require('vite')
const { resolve } = require('path')
const dts = require('vite-plugin-dts')

const entries = {
  index: 'src/index.ts',
  utils: 'src/utils/index.ts',
  api: 'src/api/index.ts'
}

async function buildEntry(name, entry) {
  console.log(`Building ${name}...`)
  
  await build({
    plugins: [
      dts({
        insertTypesEntry: true,
        rollupTypes: true,
        outDir: 'dist',
        include: [entry.replace('.ts', '.d.ts')]
      })
    ],
    build: {
      lib: {
        entry: resolve(__dirname, '..', entry),
        name: name === 'index' ? 'TsSDK' : `TsSDK${name.charAt(0).toUpperCase() + name.slice(1)}`,
        formats: ['es', 'cjs', 'umd'],
        fileName: (format) => {
          if (format === 'umd') {
            return `${name}.min.js`
          } else if (format === 'cjs') {
            return `${name}.cjs`
          }
          return `${name}.js`
        }
      },
      outDir: 'dist',
      emptyOutDir: name === 'index', // 只在第一次构建时清空目录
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
        '@': resolve(__dirname, '..', 'src')
      }
    }
  })
  
  console.log(`✓ ${name} built successfully`)
}

async function buildAll() {
  try {
    for (const [name, entry] of Object.entries(entries)) {
      await buildEntry(name, entry)
    }
    console.log('\n🎉 All entries built successfully!')
  } catch (error) {
    console.error('Build failed:', error)
    process.exit(1)
  }
}

buildAll()