import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/electrical/
export default defineConfig({
  base: '/electrical/',
  plugins: [react()],
})
