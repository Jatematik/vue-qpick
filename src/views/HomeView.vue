<template>
  <div class="py-5">
    <div class="container">
      <div
        class="flex items-center bg-gray-950 rounded-2xl md:p-16 p-4 md:min-h-52 min-h-44 bg-[url(/img/banner-bg.png)] bg-no-repeat lg:bg-position-(--banner-position) bg-top-right md:bg-auto bg-size-[auto_200px]"
      >
        <span
          class="md:max-w-82 max-w-28 text-white text-left font-montserrat font-semibold md:text-3xl text-xl flex"
          >Аксессуары для Iphone 13 Pro Max</span
        >
      </div>
    </div>

    <ProductList title="Наушники" :products="products" />
    <ProductList title="Беспроводные наушники" :products="products" />
  </div>
</template>

<script setup lang="ts">
import ProductList from '@/components/ProductList.vue'

const products = [
  {
    id: '0',
    title: 'Apple BYZ S852I',
    rating: 4.7,
    price: 2927,
    oldPrice: 3527,
    image: '/img/headphones/headphones-1.png',
  },
  {
    id: '1',
    title: 'Apple BYZ S852I',
    rating: 4.7,
    price: 2927,
    oldPrice: 3527,
    image: '/img/headphones/headphones-2.png',
  },
  {
    id: '2',
    title: 'Apple BYZ S852I',
    rating: 4.7,
    price: 2927,
    oldPrice: 3527,
    image: '/img/headphones/headphones-3.png',
  },
  {
    id: '3',
    title: 'Apple BYZ S852I',
    rating: 4.7,
    price: 2927,
    oldPrice: 3527,
    image: '/img/headphones/headphones-1.png',
  },
  {
    id: '4',
    title: 'Apple BYZ S852I',
    rating: 4.7,
    price: 2927,
    oldPrice: 3527,
    image: '/img/headphones/headphones-2.png',
  },
  {
    id: '5',
    title: 'Apple BYZ S852I',
    rating: 4.7,
    price: 2927,
    oldPrice: 3527,
    image: '/img/headphones/headphones-3.png',
  },
]
</script>
