<template>
  <footer>
    <div class="container">
      <div class="md:grid hidden grid-cols-4 gap-4 rounded-t-2xl bg-white shadow-xl p-7">
        <RouterLink to="/" class="font-montserrat font-bold text-2xl">QPICK</RouterLink>

        <ul class="flex flex-col gap-2.5">
          <li>
            <RouterLink
              :to="routePaths.favorites"
              class="font-montserrat font-normal text-lg text-gray-950"
              >Избранное</RouterLink
            >
          </li>
          <li>
            <RouterLink
              :to="routePaths.favorites"
              class="font-montserrat font-normal text-lg text-gray-950"
              >Корзина</RouterLink
            >
          </li>
          <li>
            <RouterLink
              :to="routePaths.favorites"
              class="font-montserrat font-normal text-lg text-gray-950"
              >Контакты</RouterLink
            >
          </li>
        </ul>

        <div>
          <RouterLink
            :to="routePaths.favorites"
            class="font-montserrat font-normal text-lg text-gray-950"
            >Условия сервиса</RouterLink
          >

          <div class="flex items-center gap-3.5 mt-8">
            <img src="/icons/lang.svg" alt="lang" />
            <a href="#" class="font-montserrat font-medium text-base text-gray-950">Каз</a>
            <a href="#" class="font-montserrat font-medium text-base text-amber-500">Рус</a>
            <a href="#" class="font-montserrat font-medium text-base text-gray-950">Eng</a>
          </div>
        </div>

        <div>
          <div class="flex items-center gap-4">
            <a href="#">
              <img src="/icons/vk.svg" alt="vk" />
            </a>
            <a href="#">
              <img src="/icons/instagram.svg" alt="instagram" />
            </a>
            <a href="#">
              <img src="/icons/telegram.svg" alt="telegram" />
            </a>
            <a href="#">
              <img src="/icons/whatsapp.svg" alt="whatsapp" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { routePaths } from '@/router'
</script>
