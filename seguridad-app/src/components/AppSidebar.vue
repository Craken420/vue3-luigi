<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const authStore = useAuthStore()
const router = useRouter()

function logout() {
  authStore.logout()
  router.push('/login')
}

</script>
<template>
	<div class="w-64 bg-gray-800 text-white">
    <div class="p-4">
      <h2 class="text-xl font-bold">Seguridad</h2>
      <p class="text-sm text-gray-400 mt-2">{{ authStore.user?.nombre }}</p>
    </div>
    <nav class="mt-4">
      <router-link 
        to="/dashboard" 
        class="block px-4 py-2 hover:bg-gray-700"
        active-class="bg-gray-900"
      >
        📊 Dashboard
      </router-link>
      
      <button 
        @click="logout" 
        class="w-full text-center px-4 py-2 hover:bg-gray-700 mt-4"
      >
        🚪 Cerrar Sesión
      </button>
    </nav>
  </div>
</template>
