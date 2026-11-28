import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/flooring/
export default defineConfig({
  base: '/flooring/',
  plugins: [react()],
})
