import { createRouter, createWebHistory } from 'vue-router'
import CartView from '@/views/CartView.vue'
import FavoritesView from '@/views/FavoritesView.vue'
import HomeView from '@/views/HomeView.vue'
import ProductView from '@/views/ProductView.vue'

export const routePaths = {
  home: '/',
  favorites: '/favorites',
  cart: '/cart',
  product: '/product',
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: routePaths.home,
      component: HomeView,
    },
    {
      path: routePaths.favorites,
      component: FavoritesView,
    },
    {
      path: routePaths.cart,
      component: CartView,
    },
    {
      path: `${routePaths.product}/:id`,
      component: ProductView,
    },
  ],
})

export default router
