<script setup>
import { useAuthStore } from './../../stores/authStore'

const authStore = useAuthStore()


function logout() {
  authStore.logout()
}

</script>
<template>
	<div class="w-64 bg-gray-800 text-white">
    <div class="p-4">
      <h2 class="text-xl font-bold">Seguridad</h2>
      <p class="text-sm text-gray-400 mt-2">{{ authStore.user?.nombre }}</p>
    </div>
    <nav class="mt-4">
      <button
        @click="logout"
        class="w-full text-left px-4 py2 hover:bg-gray-700 mt-4"
      >
        🚪 Cerrar sesión
      </button>
    </nav>
  </div>
</template>
