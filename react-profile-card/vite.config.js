import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/frontend-projects/react-profile-card-site/',
  build: {
    outDir: '../react-profile-card-site',
    emptyOutDir: true,
  },
})