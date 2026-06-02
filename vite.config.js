import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/DiplomeFrontV2/', // Название вашего репозитория!
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
  },
})