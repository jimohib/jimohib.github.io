import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from 'vite-plugin-pwa';
import path from "path";
import { fileURLToPath } from 'url';

// Fix for __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => ({
  base: "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      manifest: {
        name: 'Ibrahim Jimoh - Portfolio',
        short_name: 'Ibrahim Portfolio',
        description: 'Ibrahim Portfolio Website',
        theme_color: '#0a5d80',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      },
      workbox: {
        // Precache only the app shell; photos and the CV are fetched on demand
        globPatterns: ['**/*.{js,css,html,ico,svg}'],
        // GitHub Pages serves 404.html for unknown paths, so let the SW fall back to the app
        navigateFallback: '/index.html',
        // ...but not for real files such as the CV PDF
        navigateFallbackDenylist: [/\.[a-z0-9]+$/i]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // GitHub Pages serves the docs/ folder
    outDir: 'docs',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        }
      }
    }
  }
}));