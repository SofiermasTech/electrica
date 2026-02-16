<script setup>
import { computed } from 'vue'

defineOptions({ name: 'StockStatus' })

const props = defineProps({
  stock: {
    type: Boolean,
    required: true,
  },
})

const stockStatus = computed(() => {
  return props.stock ? 'В наличии' : 'Нет в наличии'
})
</script>

<template>
  <div
    class="stock-status"
    :class="{
      'stock-available': stock,
      'stock-unavailable': !stock,
    }"
  >
    <span></span>
    <p>{{ stockStatus }}</p>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.stock-status {
  display: flex;
  align-items: center;
  gap: 6px;

  &.stock-available {
    color: var(--green);

    span {
      background-color: var(--green);
    }
  }

  &.stock-unavailable {
    color: var(--grey-200);
    span {
      background-color: var(--grey-200);
    }
  }

  span {
    flex-shrink: 0;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  p {
    margin: 0;
    font-weight: 600;
    @include fluid-text(14, 10);
  }
}
</style>
