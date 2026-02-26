<template>
  <div class="p-6">
    <h1>Dashboard</h1>
    
    <!-- Tarjetas de programas según permisos -->
    <div>
      <div 
        v-for="programa in programasDisponibles" 
        :key="programa.id"
        @click="abrirPrograma(programa)"
      >
        <div>{{ programa.icono }}</div>
        <h2>{{ programa.nombre }}</h2>
        <p>{{ programa.descripcion }}</p>
      </div>
    </div> 
    
    <!-- Contenedor donde Luigi cargará los microfrontends -->
    <div>
      <p>
        Selecciona un programa para comenzar
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from './../stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const programaActivo = ref(null)

// Programas disponibles según permisos
const programasDisponibles = computed(() => [
  {
    id: 'ventas',
    nombre: 'Módulo de Ventas',
    descripcion: 'Gestión de ventas y facturación',
    icono: '💰'
  },
  {
    id: 'inventario',
    nombre: 'Módulo de Inventario',
    descripcion: 'Control de stock y productos',
    icono: '📦',
  },
  {
    id: 'usuarios',
    nombre: 'Administración de Usuarios',
    descripcion: 'Gestionar usuarios del sistema',
    icono: '👥',
    tipo: 'local',
    path: '/admin/usuarios'
  }
])

function abrirPrograma(programa) {
  programaActivo.value = programa
}

// Verificar autenticación al montar
onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
  }
})
</script>