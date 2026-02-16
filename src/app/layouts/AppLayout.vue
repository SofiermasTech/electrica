<template>
  <component :is="layout">
    <slot></slot>
  </component>
</template>

<script setup>
import { shallowRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppLayoutDefault from './AppLayoutDefault.vue'
import AppLayoutEmpty from './AppLayoutEmpty.vue'

const route = useRoute()
const layout = shallowRef(AppLayoutDefault)

const layoutsMap = {
  default: AppLayoutDefault,
  empty: AppLayoutEmpty,
}

watch(
  () => route.meta,
  (meta) => {
    const layoutName = meta?.layout || 'default'
    layout.value = layoutsMap[layoutName]
  },
  { immediate: true },
)
</script>
