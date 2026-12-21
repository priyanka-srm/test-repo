
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/frontend-projects/advanced-expense-tracker-site/',
  build: {
    outDir: '../../advanced-expense-tracker-site',
    emptyOutDir: true,
  },
})
