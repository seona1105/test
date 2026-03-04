import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/test/', // GitHub Pages 배포를 위한 base 경로
  plugins: [react()],
})
