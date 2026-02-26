<template>
  <div class="p-6">
    <div>
      <h1 class="text-2xl font-bold">Administración de Usuarios</h1>
      <button 
        @click="mostrarFormulario = true"
      >
        + Nuevo Usuario
      </button>
    </div>
    
    <!-- Modal para crear/editar usuario -->
    <div v-if="mostrarFormulario">
      <div>
        <h2>{{ usuarioEditando ? 'Editar' : 'Nuevo' }} Usuario</h2>
        
        <form @submit.prevent="guardarUsuario">
          <div class="mb-4">
            <label>Usuario</label>
            <input v-model="formUsuario.username" type="text" required>
          </div>
          
          <div class="mb-4">
            <label >Nombre</label>
            <input v-model="formUsuario.nombre" type="text" required>
          </div>
          
          <div class="mb-4">
            <label>Contraseña</label>
            <input v-model="formUsuario.password" type="password">
          </div>
          
          <div class="mb-4">
            <label>Rol</label>
            <select v-model="formUsuario.role">
              <option value="admin">Administrador</option>
              <option value="vendedor">Vendedor</option>
            </select>
          </div>
          
          <div class="mb-4">
            <label>
              <input type="checkbox" v-model="formUsuario.activo" class="mr-2">
              <span>Usuario activo</span>
            </label>
          </div>
          
          <div>
            <button type="button" @click="cerrarFormulario">Cancelar</button>
            <button type="submit">Guardar</button>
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