import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/excavation/
export default defineConfig({
  base: '/excavation/',
  plugins: [react()],
})
