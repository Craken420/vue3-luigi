import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)

  function logout () {
    console.log('logout')
  }

  return {
    user,
    logout
  }
})