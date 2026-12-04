import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Base hanya dipakai saat build: GitHub Pages menyajikan situs di /etika-app/, sedangkan dev tetap di root.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/etika-app/' : '/',
  plugins: [react(), tailwindcss()],
}))
