<template>
  <div id="luigi-container" style="height:100%; width:100%;"></div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(async () => {
  await window.initLuigiIfNeeded()
})
</script>