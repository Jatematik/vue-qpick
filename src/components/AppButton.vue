<template>
  <button
    class="p-5 rounded-2xl shadow-sm bg-black text-white font-montserrat font-semibold text-xl text-center"
  >
    {{ title }}
  </button>
</template>

<script setup lang="ts">
defineProps<{ title: string }>()
</script>
