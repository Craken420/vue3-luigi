<script setup>
import AppSidebar from '../components/AppSidebar.vue'
import { useAuthStore } from '../stores/authStore'

const authStore = useAuthStore()
</script>

<template>
  <div v-if="authStore.isAuthenticated" class="flex h-screen">
    <AppSidebar />
    <div class="flex-1 bg-gray-100 overflow-auto">
      <router-view />
    </div>
  </div>
  <router-view v-else />
</template>