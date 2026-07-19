import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base path matches the GitHub Pages project URL (username.github.io/tight-lines-insurance/)
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  base: command === 'build' ? '/tight-lines-insurance/' : '/',
}))
