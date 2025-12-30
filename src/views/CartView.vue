<template>
  <div class="container h-(--cart-height)">
    <div class="h-full flex justify-center items-center flex-col gap-7">
      <img src="/public/icons/empty-cart.svg" alt="empty-cart" />
      <div class="flex flex-col items-center">
        <h3 class="font-montserrat font-medium text-3xl text-gray-950">Корзина пуста</h3>
        <p class="font-montserrat font-semibold text-xl text-gray-500">
          Но это никогда не поздно исправить &#9786;
        </p>
      </div>
      <RouterLink
        :to="routePaths.home"
        class="inline-block p-5 rounded-2xl shadow-sm bg-black text-white font-montserrat font-semibold text-xl text-center w-1/2"
        >В каталог товаров</RouterLink
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { routePaths } from '@/router'
</script>
