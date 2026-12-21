import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/frontend-projects/create-account-form-site/',
  build: {
    outDir: '../../create-account-form-site',
    emptyOutDir: true,
  },
})