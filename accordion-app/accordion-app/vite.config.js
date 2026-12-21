import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/frontend-projects/accordion-app-site/',
  build: {
    outDir: '../../accordion-app-site',
    emptyOutDir: true,
  },
})