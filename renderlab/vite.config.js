import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/test-repo/renderlab-site/',
  build: {
    outDir: '../renderlab-site',
    emptyOutDir: true,
  },
})