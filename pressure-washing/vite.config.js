import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/pressure-washing/
export default defineConfig({
  base: '/pressure-washing/',
  plugins: [react()],
})
