import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // This lets the built site load correctly from a GitHub Pages project URL.
  base: './',
})
