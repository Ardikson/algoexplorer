import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // для GitHub Pages: сайт будет открываться по адресу /algo-explorer/
  base: process.env.GITHUB_PAGES ? '/algo-explorer/' : '/',
})
