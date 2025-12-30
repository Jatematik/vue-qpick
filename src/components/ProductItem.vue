<template>
  <RouterLink :to="routePaths.product + '/' + item.id">
    <div
      class="bg-white p-5 relative rounded-2xl shadow-md transition duration-300 ease-in-out hover:shadow-xl hover:-translate-y-0.5"
    >
      <button class="absolute top-5 left-5 w-5 h-5">
        <img src="/icons/heart.svg" alt="heart" />
      </button>

      <img :src="item.image" alt="headphones" class="h-60 object-contain w-full mb-12" />

      <div class="flex justify-between">
        <div>
          <h4 class="font-montserrat font-semibold text-lg text-gray-900 mb-6">{{ item.title }}</h4>
          <div class="flex items-center gap-2.5">
            <img src="/icons/star.svg" alt="star" />
            <span class="font-montserrat font-semibold text-lg text-gray-500">{{
              item.rating
            }}</span>
          </div>
        </div>

        <div class="flex flex-col items-end">
          <span class="font-montserrat font-semibold text-lg text-amber-500"
            >{{ item.price }} ₸</span
          >
          <span
            v-if="item.oldPrice"
            class="font-montserrat font-semibold text-sm text-amber-400 line-through"
            >{{ item.oldPrice }} ₸</span
          >
        </div>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { routePaths } from '@/router'
import type { ProductProps } from '@/types/Product.types'

defineProps<{
  item: ProductProps
}>()
</script>
