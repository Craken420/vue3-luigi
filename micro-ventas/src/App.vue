<template>
  <div style="padding: 20px; background: #dbeafe;">
    <h2>💰 Módulo de Ventas (iframe)</h2>
    <p>Si ves esto, el iframe se cargó correctamente.</p>
    <button @click="volver" style="background: #ef4444; color: white; padding: 8px;">Volver al Dashboard</button>
  </div>
</template>

<script setup>
import * as LuigiClient from '@luigi-project/client'

const volver = () => {
  if (LuigiClient.linkManager) {
    LuigiClient.linkManager().goBack()
  } else {
    window.parent.postMessage({ type: 'navigate', path: '/dashboard' }, '*')
  }
}

// Solo para verificar que LuigiClient está disponible
console.log('Microfrontend montado')
console.log('LuigiClient:', LuigiClient)
</script>