<script setup>
// import { usePopupStore } from '@/shared/stores/popup.js'
// import { ref } from 'vue'

defineOptions({ name: 'BaseButtonSearch' })

defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
})

// const searchQuery = ref('')
// const catalogStore = ref(null)
// const popupStore = usePopupStore()
// const windowWidth = ref(window.innerWidth)
</script>

<template>
  <button
    class="btn-search-mob"
    :class="{ 'active-open': isOpen, 'active-page': isActive }"
    type="button"
    aria-label="Открыть окно для ввода запроса"
  >
    <BaseIcon name="SearchIcon" />
  </button>
</template>

<style lang="scss">
.btn-search-mob {
  height: 100%;
  background-color: transparent;
  border: none;

  svg {
    color: var(--black);
  }
}
</style>
