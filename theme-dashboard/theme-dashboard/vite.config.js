import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/test-repo/theme-dashboard-site/',
  build: {
    outDir: '../../theme-dashboard-site',
    emptyOutDir: true,
  },
})