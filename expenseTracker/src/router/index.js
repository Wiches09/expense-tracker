import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import AddExpenseView from '@/views/AddExpenseView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/add-expense',
    name: 'add-expense',
    component: AddExpenseView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
