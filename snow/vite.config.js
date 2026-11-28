import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/snow/
export default defineConfig({
  base: '/snow/',
  plugins: [react()],
})
