<!-- vue3-luigi/seguridad-app/src/views/MicrofrontendContainer.vue -->
<template>
  <div id="luigi-microfrontend-container" class="h-full w-full bg-white">
    <div v-if="loading" class="flex items-center justify-center h-full">
      <div class="text-center">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
        <p class="mt-2 text-gray-600">Cargando módulo...</p>
      </div>
    </div>
    <div v-if="error" class="flex items-center justify-center h-full">
      <div class="text-center text-red-500">
        <p class="text-xl">❌ Error</p>
        <p>{{ error }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const loading = ref(true)
const error = ref('')

// Limpiar el contenedor antes de cargar un nuevo microfrontend
const cleanupContainer = () => {
  const container = document.getElementById('luigi-microfrontend-container')
  if (container) {
    // Eliminar todos los hijos excepto los indicadores de loading/error
    while (container.firstChild) {
      container.removeChild(container.firstChild)
    }
  }
}

onMounted(async () => {
  console.log('MicrofrontendContainer montado para ruta:', route.path)
  
  // Verificar autenticación
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }
  
  // Verificar permisos según la ruta
  const path = route.path.substring(1) // eliminar la barra inicial
  let requiredPermission = ''
  
  if (path.startsWith('ventas')) requiredPermission = 'ver-ventas'
  else if (path.startsWith('inventario')) requiredPermission = 'ver-inventario'
  else if (path.startsWith('admin/usuarios')) requiredPermission = 'admin-usuarios'
  
  if (requiredPermission && !authStore.hasPermission(requiredPermission)) {
    error.value = 'No tienes permiso para acceder a este módulo'
    loading.value = false
    return
  }
  
  // Limpiar el contenedor
  cleanupContainer()
  
  // Pequeño retraso para asegurar que el DOM esté limpio
  await new Promise(resolve => setTimeout(resolve, 50))
  
  // Navegar con Luigi
  if (window.Luigi) {
    try {
      console.log(`Navegando con Luigi a: ${path}`)
      
      // Usar linkManager para navegar
      window.Luigi.linkManager()
        .withoutSync()
        .navigate(path)
      
      // Escuchar eventos de Luigi
      const handleLuigiEvent = (event) => {
        console.log('Evento de Luigi:', event.detail)
        if (event.detail && event.detail.type === 'viewGroupReady') {
          loading.value = false
        }
      }
      
      window.addEventListener('luigi.event', handleLuigiEvent)
      
      // Timeout por si el microfrontend no responde
      setTimeout(() => {
        loading.value = false
      }, 5000)
      
    } catch (err) {
      console.error('Error al navegar con Luigi:', err)
      error.value = 'Error al cargar el módulo'
      loading.value = false
    }
  } else {
    console.error('Luigi no está disponible')
    error.value = 'Error de configuración: Luigi no disponible'
    loading.value = false
  }
})

onBeforeUnmount(() => {
  console.log('MicrofrontendContainer desmontado')
  // Limpiar el contenedor al desmontar
  cleanupContainer()
})
</script>