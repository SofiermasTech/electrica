<template>
  <main class="main" :class="{ 'main--err': isErrorPage }">
    <slot></slot>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isErrorPage = computed(() => route.name === 'ErrorPage')
</script>
