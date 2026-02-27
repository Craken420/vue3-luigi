export function initLuigi(router) {
  if (!window.Luigi) {
    console.error('window.Luigi no está disponible')
    return
  }

  console.log('Inicializando Luigi con configuración...')

  const config = {
    routing: {
      useHashRouting: false,
      skipRoutingForUrlPatterns: [
        /^\/login/,
        /^\/dashboard/,
        /^\/admin/,
        /^\/$/,
        /\.(js|css|png|jpg|jpeg|svg|ico|json|woff|woff2|ttf|eot)$/
      ]
    },
    navigation: {
      nodes: [
        {
          pathSegment: 'ventas',
          label: 'Ventas',
          viewUrl: 'http://localhost:3333',
          viewContainer: '#luigi-container',
          hideFromNav: true,
          context: { modulo: 'ventas' }
        },
        {
          pathSegment: 'inventario',
          label: 'Inventario',
          viewUrl: 'http://localhost:4444',
          viewContainer: '#luigi-container',
          hideFromNav: true,
          context: { modulo: 'inventario' }
        }
      ]
    },
    communication: {
      customMessagesListeners: {
        'navigate.to': (params) => {
          if (params?.path) router.push(params.path)
        }
      }
    }
  }

  try {
    window.Luigi.setConfig(config)
    console.log('✅ Luigi configurado correctamente')
    // Verificar que linkManager existe después de setConfig
    console.log('linkManager disponible?', !!window.Luigi.linkManager)
  } catch (e) {
    console.error('Error al configurar Luigi:', e)
  }
}

export function updateLuigiConfig(authStore) {
  if (!window.Luigi) return
  try {
    const config = window.Luigi.getConfig?.() || {}
    if (config.navigation?.nodes) {
      config.navigation.nodes.forEach(node => {
        if (node.pathSegment === 'ventas' || node.pathSegment === 'inventario') {
          node.context = {
            ...node.context,
            token: authStore.token,
            user: authStore.user,
            permissions: authStore.permissions
          }
        }
      })
      window.Luigi.setConfig(config)
      console.log('✅ Contexto actualizado en Luigi')
    }
  } catch (e) {
    console.error('Error actualizando configuración de Luigi:', e)
  }
}