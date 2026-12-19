import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/test-repo/accordion-app-site/',
  build: {
    outDir: '../../accordion-app-site',
    emptyOutDir: true,
  },
})