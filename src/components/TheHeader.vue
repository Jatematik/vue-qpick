<template>
  <header class="py-4">
    <div class="container">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-9">
          <RouterLink to="/" class="font-montserrat font-bold text-2xl">QPICK</RouterLink>

          <button class="md:flex hidden items-center cursor-pointer">
            <img src="/icons/phone.svg" alt="phone" class="mr-3" />
            <span class="font-montserrat font-medium text-gray-900">Выбрать модель телефона</span>
            <img src="/icons/arrow.svg" alt="arrow" class="ml-1.5" />
          </button>
        </div>

        <div class="flex items-center gap-9">
          <RouterLink :to="routePaths.favorites" class="md:block hidden">
            <img src="/icons/heart.svg" alt="heart" />
          </RouterLink>
          <RouterLink :to="routePaths.cart">
            <img src="/icons/cart.svg" alt="cart" />
          </RouterLink>
          <button class="md:hidden block">
            <img src="/icons/burger.svg" alt="menu" />
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { routePaths } from '@/router'
</script>
