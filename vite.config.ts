import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base: the same build works from any folder/sub-path,
  // including GitHub Pages (https://rushikesh-001.github.io/trinetra/).
  base: './',
})
