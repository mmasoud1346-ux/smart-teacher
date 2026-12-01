import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * The product is published on GitHub Pages under /smart-teacher/. Making that
 * the default means a plain `npm run build` always produces a deployable
 * bundle; a root domain only needs `BASE_PATH=/ npm run build`.
 */
const base = process.env.BASE_PATH ?? '/smart-teacher/'

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Vendor code changes far less often than product code, so splitting it
        // keeps the long-lived cache warm across releases. Matching by module
        // path also catches `react-dom/client`, which the named-chunk form
        // silently left inside the app bundle.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('react-router') || id.includes('@remix-run')) return 'router'
          if (id.includes('react-dom') || id.includes('scheduler') || /node_modules\/react\//.test(id)) return 'react'
          return 'vendor'
        },
      },
    },
  },
})
