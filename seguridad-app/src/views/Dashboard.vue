<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-2">Dashboard</h1>
    <p class="text-gray-600 mb-6">Bienvenido, {{ authStore.user?.nombre }}</p>
    
    <h2 class="text-xl font-semibold mb-4">Programas disponibles</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="programa in programasDisponibles" 
        :key="programa.id"
        class="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-all hover:scale-105"
        @click="abrirPrograma(programa)"
      >
        <div class="text-4xl mb-4">{{ programa.icono }}</div>
        <h2 class="text-xl font-bold mb-2">{{ programa.nombre }}</h2>
        <p class="text-gray-600 mb-4">{{ programa.descripcion }}</p>
        <div class="flex justify-between items-center">
          <span 
            class="inline-block px-2 py-1 text-xs rounded"
            :class="programa.tipo === 'iframe' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'"
          >
            {{ programa.tipo === 'iframe' ? '🔒 Microfrontend' : '📄 Módulo Local' }}
          </span>
          <span class="text-blue-500 text-sm">Acceder →</span>
        </div>
      </div>
    </div>
    
    <div v-if="programasDisponibles.length === 0" class="text-center py-12">
      <p class="text-gray-500">No tienes programas asignados</p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const programasDisponibles = computed(() => {
  const programas = []
  
  if (authStore.hasPermission('ver-ventas')) {
    programas.push({
      id: 'ventas',
      nombre: 'Módulo de Ventas',
      descripcion: 'Gestión de ventas y facturación',
      icono: '💰',
      tipo: 'iframe',
      url: 'http://localhost:3333',
      path: '/ventas'
    })
  }
  
  if (authStore.hasPermission('ver-inventario')) {
    programas.push({
      id: 'inventario',
      nombre: 'Módulo de Inventario',
      descripcion: 'Control de stock y productos',
      icono: '📦',
      tipo: 'iframe',
      url: 'http://localhost:4444',
      path: '/inventario'
    })
  }
  
  if (authStore.hasPermission('admin-usuarios')) {
    programas.push({
      id: 'usuarios',
      nombre: 'Administración de Usuarios',
      descripcion: 'Gestionar usuarios del sistema',
      icono: '👥',
      tipo: 'local',
      path: '/admin/usuarios'
    })
  }
  
  return programas
})

function abrirPrograma(programa) {
  router.push(programa.path)
}

onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
  }
})
</script>