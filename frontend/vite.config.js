// frontend/vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],

  // Désactiver LightningCSS pour utiliser PostCSS avec Tailwind
  css: {
    transformer: 'postcss',  // Utiliser PostCSS au lieu de LightningCSS
    postcss: './postcss.config.js'
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@api': path.resolve(__dirname, './src/api'),
      '@utils': path.resolve(__dirname, './src/utils'),
    }
  },

  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
      }
    }
  },

  build: {
    // Ajuster la limite d'avertissement pour la taille des chunks
    chunkSizeWarningLimit: 600,

    // Optimisations pour la production
    rollupOptions: {
      output: {
        manualChunks: {
          // Séparer les grosses librairies
          vendor: ['react', 'react-dom', 'react-router-dom'],
          mui: ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
          utils: ['axios', 'date-fns', 'lucide-react']
        }
      }
    }
  }
})