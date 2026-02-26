<script setup>
import { ref } from 'vue'
import AppSidebar from './AppSidebar.vue'

defineProps({
  msg: String,
})

function cerrar() {
  console.log('cerrar')
}
</script>

<template>
  <div class="flex h-screen">
    <!-- Sidebar -->
    <AppSidebar />
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
