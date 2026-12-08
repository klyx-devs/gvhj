import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages project URL: https://klyx-devs.github.io/feWs/
  base: '/feWs/',
  plugins: [react()],
})
