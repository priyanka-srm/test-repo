import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/frontend-projects/live-search-app-site/',
  build: {
    outDir: '../live-search-app-site',
    emptyOutDir: true,
  },
})