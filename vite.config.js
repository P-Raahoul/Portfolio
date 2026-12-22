import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // Le site est publié sur https://p-raahoul.github.io/portfolio/
  // Si tu renommes le dépôt GitHub, change ce chemin aussi.
  base: '/portfolio/',
})
