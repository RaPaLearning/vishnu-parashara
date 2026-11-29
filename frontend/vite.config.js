import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Precache the whole app so subsequent visits load from disk with zero
    // network round-trips, even on weak connections or when fully offline.
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['bothfeet.png'],
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
      },
      manifest: {
        name: 'Vishnu Sahasranama',
        short_name: 'Sahasranama',
        description: 'Vishnu Sahasranama with word-by-word meanings and commentary',
        background_color: '#242424',
        theme_color: '#242424',
      },
    }),
  ],
  base: '/vishnu-parashara/',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            // Third-party code (react, react-dom, sanscript) is cached
            // independently of app/data changes.
            { name: 'vendor', test: /node_modules/ },
          ],
        },
      },
    },
  },
})
