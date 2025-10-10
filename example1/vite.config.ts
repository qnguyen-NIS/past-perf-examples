// vite.config.ts
// Vite configuration. Adds the React plugin and path aliases that match
// the `paths` entries in tsconfig.json so imports like `@core/...`
// resolve correctly in the dev server and build.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@core', replacement: resolve(__dirname, 'src/core') },
      { find: '@repos', replacement: resolve(__dirname, 'src/repositories') },
      { find: '@models', replacement: resolve(__dirname, 'src/models') },
      { find: '@pages', replacement: resolve(__dirname, 'src/pages') }
    ]
  }
})
