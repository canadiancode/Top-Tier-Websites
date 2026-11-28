import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served at https://toptierwebsites.ca/landscaping/
export default defineConfig({
  base: '/landscaping/',
  plugins: [react()],
  // The build month seeds the prerendered season (see src/season.js); the browser re-checks its own date.
  define: { __BUILD_MONTH__: JSON.stringify(new Date().getMonth()) },
})
