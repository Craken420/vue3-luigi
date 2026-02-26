import { createRouter, createWebHistory } from 'vue-router'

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

export default router