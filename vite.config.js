import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this repository from a subpath; Vercel serves it from /.
  base: process.env.VERCEL === '1' ? '/' : '/Devign-Portfolio/',
  plugins: [react(), tailwindcss()],
})
