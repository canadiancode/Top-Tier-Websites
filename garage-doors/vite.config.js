import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/garage-doors/
export default defineConfig({
  base: '/garage-doors/',
  plugins: [react()],
})
