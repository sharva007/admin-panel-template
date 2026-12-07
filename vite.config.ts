import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

const isSingleFilePreview = process.env.PREVIEW_SINGLEFILE === '1'

export default defineConfig({
  base: '/admin-panel-template/',
  plugins: [react()],
  build: {
    assetsInlineLimit: 10000000,
    rollupOptions: isSingleFilePreview
      ? {
          output: {
            inlineDynamicImports: true,
          },
        }
      : {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules')) {
                if (id.includes('framer-motion')) return 'vendor-motion'
                if (id.includes('lucide-react')) return 'vendor-icons'
                if (id.includes('lenis')) return 'vendor-lenis'
                if (id.includes('react')) return 'vendor-react'
                return 'vendor-misc'
              }
              if (id.includes('/src/registry/previews/dataVizPreviews')) return 'hub-dataviz'
              if (id.includes('/src/registry/previews/')) return 'hub-registry'
            },
          },
        },
  },
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
})
