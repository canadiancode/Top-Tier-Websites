import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/paving/
export default defineConfig({
  base: '/paving/',
  plugins: [react()],
})
