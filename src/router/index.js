import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Login from '../views/Auth/Login.vue'
import Register from '../views/Auth/Register.vue'
import Dashboard from '../views/Dashboard.vue'

import ModuleManagement from '../views/Modules/ModuleManagement.vue'

import URLShortener from '../views/Modules/URLShortener/Index.vue'
import ShortLinks from '../views/Modules/URLShortener/ShortLinks.vue'



const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/register',
        name: 'Register',
        component: Register
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: { requiresAuth: true }
    },
    {
        path: '/modules',
        name: 'ModuleManagement',
        component: ModuleManagement,
        meta: { requiresAuth: true }
    },
    {
        path: '/url-shortener',
        name: 'URLShortener',
        component: URLShortener,
        meta: { requiresAuth: true }
    },
    {
        path: '/url-shortener/links',
        name: 'ShortLinks',
        component: ShortLinks,
        meta: { requiresAuth: true }
    },


]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

router.beforeEach((to, from, next) => {
    const isAuthenticated = !!localStorage.getItem('token')

    if (to.meta.requiresAuth && !isAuthenticated) {
        next('/login')
    } else if ((to.name === 'Login' || to.name === 'Register') && isAuthenticated) {
        next('/dashboard')
    } else {
        next()
    }
})

export default router
