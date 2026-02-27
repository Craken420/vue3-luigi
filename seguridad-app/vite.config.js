import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // Forzar el uso de la versión con compilador en tiempo de ejecución
      vue: 'vue/dist/vue.esm-bundler.js'
    }
  }
})