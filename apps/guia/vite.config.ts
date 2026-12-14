import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5174,
    // Permite abrir la guía por un túnel (Cloudflare, etc.) y no solo por localhost.
    allowedHosts: true,
    proxy: {
      '/api': 'http://localhost:4010',
      '/uploads': 'http://localhost:4010',
    },
  },
})
