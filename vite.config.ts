import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /algo-explorer/
  base: process.env.GITHUB_PAGES ? '/algo-explorer/' : '/',
})
