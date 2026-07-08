import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANTE para GitHub Pages:
// Si despliegas en https://<usuario>.github.io/<nombre-repo>/
// cambia base por: '/<nombre-repo>/'
// Si despliegas en https://<usuario>.github.io/ (repo de usuario), deja base: '/'
export default defineConfig({
  plugins: [react()],
  base: './',
})
