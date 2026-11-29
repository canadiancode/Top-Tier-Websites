import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/drywall/
export default defineConfig({
  base: '/drywall/',
  plugins: [react()],
})
