import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/tile/
export default defineConfig({
  base: '/tile/',
  plugins: [react()],
})
