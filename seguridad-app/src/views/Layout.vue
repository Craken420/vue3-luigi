<script setup>
import { ref } from 'vue'
import AppSidebar from './../components/AppSidebar.vue'

</script>

<template>
  <div class="flex h-screen">
    <!-- Sidebar -->
    <AppSidebar />
    <!-- Contenido principal -->
    <div class="flex-1 bg-black">
      <router-view></router-view>
    </div>
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
