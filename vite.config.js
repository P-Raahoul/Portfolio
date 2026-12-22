import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // Chemins relatifs : le site marche sur https://p-raahoul.github.io/Portfolio/
  // et continue de marcher si tu renommes le dépôt.
  base: './',
})
