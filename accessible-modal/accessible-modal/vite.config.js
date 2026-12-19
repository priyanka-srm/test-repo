import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/test-repo/accessible-modal-site/',
  build: {
    outDir: '../../accessible-modal-site',
    emptyOutDir: true,
  },
})