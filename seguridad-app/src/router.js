import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from './stores/authStore'

const routes = [
  { path: '/', redirect: '/login' },
  { 
    path: '/login', 
    name: 'login',
    component: () => import('./views/Login.vue'),
    meta: { requiresGuest: true }
  },
  { 
    path: '/dashboard', 
    name: 'dashboard',
    component: () => import('./views/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/admin/usuarios', 
    name: 'admin-usuarios',
    component: () => import('./views/AdminUsuarios.vue'),
    meta: { requiresAuth: true, permission: 'admin-usuarios' }
  },
  {
    path: '/ventas/:pathMatch(.*)*',
    name: 'ventas',
    component: () => import('./views/LuigiView.vue'),
    meta: { requiresAuth: true, permission: 'ver-ventas' }
  },
  {
    path: '/inventario/:pathMatch(.*)*',
    name: 'inventario',
    component: () => import('./views/LuigiView.vue'),
    meta: { requiresAuth: true, permission: 'ver-inventario' }
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guard de navegación
router.beforeEach(async (to, from) => {
  const authStore = useAuthStore()
  if (!authStore.initialized) {
    authStore.checkAuth()
  }
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    return '/dashboard'
  }
  if (to.meta.permission && !authStore.hasPermission(to.meta.permission)) {
    return '/dashboard'
  }
  return true
})

export default router