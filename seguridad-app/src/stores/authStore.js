import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))
  const permissions = ref([])

  const isAuthenticated = computed(() => !!token.value)
  const hasPermission = (permission) => permissions.value.includes(permission)

  function login(username, password) {
    // Simulación de login - en producción sería una llamada API
    return new Promise((resolve) => {
      setTimeout(() => {
        if (username === 'admin' && password === 'admin') {
          const mockUser = {
            id: 1,
            username: 'admin',
            nombre: 'Administrador',
            role: 'admin'
          }
          const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInVzZXJuYW1lIjoiYWRtaW4iLCJwZXJtaXNzaW9ucyI6WyJ2ZXItdmVudGFzIiwidmVyLWludmVudGFyaW8iLCJhZG1pbi11c3VhcmlvcyJdfQ.signature'
          const mockPermissions = ['ver-ventas', 'ver-inventario', 'admin-usuarios']
          
          user.value = mockUser
          token.value = mockToken
          permissions.value = mockPermissions
          
          localStorage.setItem('token', mockToken)
          localStorage.setItem('user', JSON.stringify(mockUser))
          localStorage.setItem('permissions', JSON.stringify(mockPermissions))
          
          resolve({ success: true })
        } else {
          resolve({ success: false, error: 'Credenciales inválidas' })
        }
      }, 500)
    })
  }

  function logout() {
    user.value = null
    token.value = null
    permissions.value = []
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('permissions')
  }

  function checkAuth() {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    const storedPermissions = localStorage.getItem('permissions')
    
    if (storedToken && storedUser) {
      token.value = storedToken
      user.value = JSON.parse(storedUser)
      permissions.value = storedPermissions ? JSON.parse(storedPermissions) : []
    }
  }

  return {
    user,
    token,
    permissions,
    isAuthenticated,
    hasPermission,
    login,
    logout,
    checkAuth
  }
})