<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Administración de Usuarios</h1>
      <button 
        @click="mostrarFormulario = true"
        class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        + Nuevo Usuario
      </button>
    </div>
    
    <!-- Modal para crear/editar usuario -->
    <div v-if="mostrarFormulario" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white rounded-lg p-6 w-96">
        <h2 class="text-xl font-bold mb-4">{{ usuarioEditando ? 'Editar' : 'Nuevo' }} Usuario</h2>
        
        <form @submit.prevent="guardarUsuario">
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Usuario</label>
            <input v-model="formUsuario.username" type="text" class="w-full border rounded px-3 py-2" required>
          </div>
          
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Nombre</label>
            <input v-model="formUsuario.nombre" type="text" class="w-full border rounded px-3 py-2" required>
          </div>
          
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
            <input v-model="formUsuario.password" type="password" class="w-full border rounded px-3 py-2">
          </div>
          
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Rol</label>
            <select v-model="formUsuario.role" class="w-full border rounded px-3 py-2">
              <option value="admin">Administrador</option>
              <option value="vendedor">Vendedor</option>
            </select>
          </div>
          
          <div class="mb-4">
            <label class="flex items-center">
              <input type="checkbox" v-model="formUsuario.activo" class="mr-2">
              <span>Usuario activo</span>
            </label>
          </div>
          
          <div class="flex justify-end gap-2">
            <button type="button" @click="cerrarFormulario" class="px-4 py-2 border rounded">Cancelar</button>
            <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUsuariosStore } from './../stores/usuarios'

const usuariosStore = useUsuariosStore()
const usuarios = ref([])
const mostrarFormulario = ref(false)
const usuarioEditando = ref(null)
const formUsuario = ref({
  username: '',
  nombre: '',
  password: '',
  role: 'vendedor',
  activo: true
})

onMounted(() => {
  router.push('/dashboard')
  
  cargarUsuarios()
})

function cargarUsuarios() {
  usuarios.value = usuariosStore.getUsuarios()
}

function guardarUsuario() {
  console.log('guardarUsuario')
  cerrarFormulario()
  cargarUsuarios()
}

function cerrarFormulario() {
  mostrarFormulario.value = false
  usuarioEditando.value = null
  formUsuario.value = {
    username: '',
    nombre: '',
    password: '',
    role: 'vendedor',
    activo: true
  }
}
</script>