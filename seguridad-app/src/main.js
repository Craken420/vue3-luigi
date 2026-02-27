import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/authStore'
import './style.css'

import '@luigi-project/core/luigi.css'
import '@luigi-project/core/luigi.js'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

let luigiInitialized = false

async function initLuigiIfNeeded() {
  if (luigiInitialized) return true

  if (!window.Luigi) {
    await new Promise(resolve => {
      const interval = setInterval(() => {
        if (window.Luigi) {
          clearInterval(interval)
          resolve()
        }
      }, 50)
    })
  }

  const { initLuigi, updateLuigiConfig } = await import('./luigi/luigi.config')

  initLuigi(router)
  updateLuigiConfig(useAuthStore())

  luigiInitialized = true
  console.log('✅ Luigi inicializado bajo demanda')

  return true
}

window.initLuigiIfNeeded = initLuigiIfNeeded

const authStore = useAuthStore()
authStore.checkAuth()

app.mount('#app')