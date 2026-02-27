<!-- vue3-luigi/seguridad-app/src/components/AppSidebar.vue -->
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
  <div class="w-64 bg-gray-800 text-white flex flex-col h-screen">
    <div class="p-4">
      <h2 class="text-xl font-bold">Seguridad</h2>
      <p class="text-sm text-gray-400 mt-2">{{ authStore.user?.nombre || 'Usuario' }}</p>
      <p class="text-xs text-gray-500">{{ authStore.user?.rol }}</p>
    </div>
    
    <nav class="flex-1 mt-4">
      <router-link 
        to="/dashboard" 
        class="block px-4 py-2 hover:bg-gray-700 transition-colors"
        active-class="bg-gray-900"
      >
        <span class="mr-2">📊</span> Dashboard
      </router-link>
      
      <div class="border-t border-gray-700 my-4"></div>
      
      <div class="px-4 py-2 text-xs text-gray-400 uppercase">Programas</div>
      
      <router-link 
        v-if="authStore.hasPermission('ver-ventas')"
        to="/ventas" 
        class="block px-4 py-2 hover:bg-gray-700 transition-colors"
        active-class="bg-gray-900"
      >
        <span class="mr-2">💰</span> Ventas
      </router-link>
      
      <router-link 
        v-if="authStore.hasPermission('ver-inventario')"
        to="/inventario" 
        class="block px-4 py-2 hover:bg-gray-700 transition-colors"
        active-class="bg-gray-900"
      >
        <span class="mr-2">📦</span> Inventario
      </router-link>
      
      <router-link 
        v-if="authStore.hasPermission('admin-usuarios')"
        to="/admin/usuarios" 
        class="block px-4 py-2 hover:bg-gray-700 transition-colors"
        active-class="bg-gray-900"
      >
        <span class="mr-2">👥</span> Usuarios
      </router-link>
    </nav>
    
    <div class="p-4 border-t border-gray-700">
      <button 
        @click="logout" 
        class="w-full text-left px-4 py-2 hover:bg-gray-700 rounded transition-colors flex items-center"
      >
        <span class="mr-2">🚪</span> Cerrar Sesión
      </button>
    </div>
  </div>
</template>