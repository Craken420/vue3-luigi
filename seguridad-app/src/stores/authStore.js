import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))
  const permissions = ref([])
  const initialized = ref(false)

  const isAuthenticated = computed(() => !!token.value)
  const hasPermission = (permission) => permissions.value.includes(permission)

  function login(username, password) {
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

  // checkAuth AHORA ES ASYNC Y RETORNA UNA PROMESA (aunque no haga operaciones asíncronas)
  async function checkAuth() {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    const storedPermissions = localStorage.getItem('permissions')
    
    if (storedToken && storedUser) {
      token.value = storedToken
      user.value = JSON.parse(storedUser)
      permissions.value = storedPermissions ? JSON.parse(storedPermissions) : []
    }
    initialized.value = true
    // Retorna explícitamente para que pueda usarse con .then()
    return Promise.resolve()
  }

  return {
    user,
    token,
    permissions,
    isAuthenticated,
    hasPermission,
    login,
    logout,
    checkAuth,
    initialized
  }
})