import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/cenvint/', // nom du dépôt GitHub, servi sur https://th-eau.github.io/cenvint/
  plugins: [react()],
})
