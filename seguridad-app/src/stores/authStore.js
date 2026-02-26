import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref('tokensito')

  const isAuthenticated = computed(() => !!token.value)
  
  function logout () {
    console.log('logout')
  }

  return {
    user,
    isAuthenticated,
    logout
  }
})