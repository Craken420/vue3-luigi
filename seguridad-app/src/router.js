import { createRouter, createWebHistory } from 'vue-router'

// Importar stores
import { useAuthStore } from './stores/authStore'

// Importar vistas
import Login from './views/Login.vue'
import Dashboard from './views/Dashboard.vue'
import AdminUsuarios from './views/AdminUsuarios.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: Login },
    { path: '/dashboard', component: Dashboard },
    { path: '/admin/usuarios', component: AdminUsuarios }
  ]
})

// Guard de navegación
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  authStore.checkAuth()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (to.path === '/login' && authStore.isAuthenticated) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router