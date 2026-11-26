import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Префикс отделяет REST API от одноимённых маршрутов SPA.
      '/api/': {
        target: 'http://127.0.0.1:3001',
        rewrite: (path) => path.slice('/api'.length),
      },
    },
  },
})
