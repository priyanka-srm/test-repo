import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/frontend-projects/accessible-modal-site/',
  build: {
    outDir: '../../accessible-modal-site',
    emptyOutDir: true,
  },
})