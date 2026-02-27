import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUsuariosStore = defineStore('usuarios', () => {
  const usuarios = ref([
    { id: 1, username: 'admin', nombre: 'Administrador', role: 'admin', activo: true },
    { id: 2, username: 'vendedor1', nombre: 'Vendedor Uno', role: 'vendedor', activo: true },
    { id: 3, username: 'vendedor2', nombre: 'Vendedor Dos', role: 'vendedor', activo: false },
  ])

  function getUsuarios() {
    return usuarios.value
  }

  function addUsuario(usuario) {
    const newId = Math.max(...usuarios.value.map(u => u.id), 0) + 1
    usuarios.value.push({ ...usuario, id: newId })
  }

  function updateUsuario(usuario) {
    const index = usuarios.value.findIndex(u => u.id === usuario.id)
    if (index !== -1) {
      usuarios.value[index] = usuario
    }
  }

  function deleteUsuario(id) {
    usuarios.value = usuarios.value.filter(u => u.id !== id)
  }

  return {
    usuarios,
    getUsuarios,
    addUsuario,
    updateUsuario,
    deleteUsuario
  }
})