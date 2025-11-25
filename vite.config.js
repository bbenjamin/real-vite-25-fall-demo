import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: 'https://bbenjamin.github.io/real-vite-25-fall-demo/',
  plugins: [react()],
})
