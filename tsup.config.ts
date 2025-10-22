import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    editor: 'src/editor.ts',
    ui: 'src/ui.ts'
  },
  format: ['esm'], // ESM only for modern bundlers
  dts: true,       // Generate .d.ts files
  sourcemap: true,
  clean: true,
  splitting: false,
  treeshake: true,
  outDir: 'dist',
  // Handle path aliases
  esbuildOptions(options) {
    options.alias = {
      '@': './src',
      '@/tests': './tests',
      '@/mocks': './tests/mocks'
    }
  }
})
