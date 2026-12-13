import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// VITE_BASE: GitHub Pages demosu için /Muteahhit/, müşteri alan adında /
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
