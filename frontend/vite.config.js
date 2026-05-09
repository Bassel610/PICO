import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      '@/atoms': fileURLToPath(new URL('./src/components/atoms', import.meta.url)),
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  // Build optimizations
  build: {
    // Enable minification (use esbuild instead of terser)
    minify: 'esbuild',

    // Generate source maps for debugging (disable in production if needed)
    sourcemap: false,

    // Optimize chunk splitting
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          vendor: ['react', 'react-dom'],
          mui: ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
          swiper: ['swiper'],
          lazy: ['react-lazy-load-image-component'],
        },
      },
    },

    // Increase chunk size warning limit
    chunkSizeWarningLimit: 1000,

    // Target modern browsers for better optimization
    target: 'es2015',
  },

  // Development server optimizations
  server: {
    // Enable HMR
    hmr: true,

    // Open browser automatically
    open: false,
  },

  // Preview server configuration
  preview: {
    port: 4173,
    host: true,
  },

  // Define global constants
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },

  // Optimize dependencies
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@mui/material',
      '@mui/icons-material',
      '@emotion/react',
      '@emotion/styled',
    ],
  },
})
