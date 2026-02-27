<template>
  <div class="h-full w-full">
    <div d="luigi-container" class="h-full w-full"></div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isLuigiRoute = ref(false)

// Detectar si la ruta actual debe ser manejada por Luigi
function checkRoute() {
  isLuigiRoute.value = ['/ventas', '/inventario'].some(r => route.path.startsWith(r))
}

// Navegar con Luigi (solo si ya está inicializado)
async function navigateWithLuigi(path) {
  if (!window.Luigi) {
    console.log('Esperando a que Luigi esté listo...')
    await window.initLuigiIfNeeded()
  }
  // Verificar que Luigi tenga linkManager después de la inicialización
  if (window.Luigi && window.Luigi.linkManager) {
    const luigiPath = path.substring(1)
    console.log('Navegando con Luigi a:', luigiPath)
    window.Luigi.linkManager().withoutSync().navigate(luigiPath)
  } else {
    console.error('Luigi no tiene linkManager después de initLuigiIfNeeded')
    // Podríamos reintentar o mostrar error
  }
}

watch(() => route.path, async (newPath) => {
  checkRoute()
  if (isLuigiRoute.value) {
    await navigateWithLuigi(newPath)
  }
}, { immediate: true })

onMounted(() => {
  checkRoute()
})
</script>