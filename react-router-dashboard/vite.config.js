import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/test-repo/react-router-dashboard-site/',
  build: {
    outDir: '../react-router-dashboard-site',
    emptyOutDir: true,
  },
})