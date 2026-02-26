<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-white">Administración de Usuarios</h1>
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
    
    <!-- Tabla de usuarios -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Usuario</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rol</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="usuario in usuarios" :key="usuario.id">
            <td class="px-6 py-4">{{ usuario.id }}</td>
            <td class="px-6 py-4">{{ usuario.username }}</td>
            <td class="px-6 py-4">{{ usuario.nombre }}</td>
            <td class="px-6 py-4">{{ usuario.role }}</td>
            <td class="px-6 py-4">
              <span :class="usuario.activo ? 'text-green-600' : 'text-red-600'">
                {{ usuario.activo ? 'Activo' : 'Inactivo' }}
              </span>
            </td>
            <td class="px-6 py-4">
              <button @click="editarUsuario(usuario)" class="text-blue-600 hover:text-blue-900 mr-3">Editar</button>
              <button @click="eliminarUsuario(usuario.id)" class="text-red-600 hover:text-red-900">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUsuariosStore } from '../stores/usuarios'
import { useAuthStore } from '../stores/authStore'

const usuariosStore = useUsuariosStore()
const authStore = useAuthStore()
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
  if (!authStore.hasPermission('admin-usuarios')) {
    router.push('/dashboard')
  }
  cargarUsuarios()
})

function cargarUsuarios() {
  usuarios.value = usuariosStore.getUsuarios()
}

function editarUsuario(usuario) {
  usuarioEditando.value = usuario
  formUsuario.value = { ...usuario, password: '' }
  mostrarFormulario.value = true
}

function guardarUsuario() {
  if (usuarioEditando.value) {
    usuariosStore.updateUsuario({ ...usuarioEditando.value, ...formUsuario.value })
  } else {
    usuariosStore.addUsuario(formUsuario.value)
  }
  cerrarFormulario()
  cargarUsuarios()
}

function eliminarUsuario(id) {
  if (confirm('¿Estás seguro?')) {
    usuariosStore.deleteUsuario(id)
    cargarUsuarios()
  }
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