<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6 text-white">Dashboard</h1>
    
    <!-- Tarjetas de programas según permisos -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <div 
        v-for="programa in programasDisponibles" 
        :key="programa.id"
        class="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition"
        @click="abrirPrograma(programa)"
      >
        <div class="text-4xl mb-4">{{ programa.icono }}</div>
        <h2 class="text-xl font-bold mb-2">{{ programa.nombre }}</h2>
        <p class="text-gray-600 mb-4">{{ programa.descripcion }}</p>
        <span 
          class="inline-block px-2 py-1 text-xs rounded"
          :class="programa.tipo === 'iframe' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'"
        >
          {{ programa.tipo === 'iframe' ? '🔒 Iframe' : '📄 Directo' }}
        </span>
      </div>
    </div>
    
    <!-- Contenedor donde Luigi cargará los microfrontends -->
    <div id="luigi-container" class="bg-white rounded-lg shadow-md p-6 min-h-[100px]">
      <p class="text-gray-500 text-center" v-if="!programaActivo">
        Selecciona un programa para comenzar
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const programaActivo = ref(null)

// Programas disponibles según permisos
const programasDisponibles = computed(() => {
  const programas = []
  
  if (authStore.hasPermission('ver-ventas')) {
    programas.push({
      id: 'ventas',
      nombre: 'Módulo de Ventas',
      descripcion: 'Gestión de ventas y facturación',
      icono: '💰',
      tipo: 'iframe',
      url: '/login',
      path: 'ventas'
    })
  }
  
  if (authStore.hasPermission('ver-inventario')) {
    programas.push({
      id: 'inventario',
      nombre: 'Módulo de Inventario',
      descripcion: 'Control de stock y productos',
      icono: '📦',
      tipo: 'navigation',
      url: '/login',
      path: 'inventario'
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
  programaActivo.value = programa
  
  if (programa.tipo === 'local') {
    router.push(programa.path)
  }
}

// Verificar autenticación al montar
onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
  }
})
</script>