<template>
  <div class="bg-black">
    <div>
      <h1>Módulo de Seguridad</h1>
      
      <div v-if="error">
        {{ error }}
      </div>
      
      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <label>Usuario</label>
          <input 
            v-model="username"
            type="text"
            required
          >
        </div>
        
        <div class="mb-6">
          <label>Contraseña</label>
          <input 
            v-model="password"
            type="password"
            required
          >
          <p>Usuario: admin / Contraseña: admin</p>
        </div>
        
        <button 
          type="submit"
        >
          Iniciar Sesión
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const username = ref('')
const password = ref('')
const error = ref('')

async function handleLogin() {
  error.value = ''
  const result = await login(username.value, password.value)
  
  if (result.success) {
    router.push('/dashboard')
  } else {
    error.value = result.error
  }
}

function login(username, password) {
  console.log('login: ', username, password)
  return {
    success: true
  }
}
</script>