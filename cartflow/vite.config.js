import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/test-repo/cartflow-site/',
  build: {
    outDir: '../cartflow-site',
    emptyOutDir: true,
  },
})