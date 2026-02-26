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

  return {
    usuarios,
    getUsuarios
  }
})