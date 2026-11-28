import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/roofing/
export default defineConfig({
  base: '/roofing/',
  plugins: [react()],
})
