import { defineConfig } from 'tsup'

export default defineConfig({
  entryPoints: ['src/**/*.ts'],
  clean: true,
  format: 'esm',
  outDir: 'dist',
})
