<template>
  <section class="py-4">
    <div class="container">
      <h2 class="font-montserrat font-semibold text-xl text-gray-600 mb-5">{{ title }}</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        <ProductItem v-for="product in products" :item="product" :key="product.id" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProductProps } from '@/types/Product.types'
import ProductItem from './ProductItem.vue'

defineProps<{
  products: ProductProps[]
  title: string
}>()
</script>
