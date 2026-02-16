<script setup>
import CatalogFilters from '@/features/catalog-filters/CatalogFilters.vue'
// import { usePopupStore } from '@/shared/stores/popup.js'
// import { useCatalogStore } from '@/shared/stores/catalog.js'
// import { onMounted } from 'vue'

defineOptions({ name: 'FiltersPopup' })

defineProps({
  category: { type: String, default: null },
  subcategory: { type: String, default: null },
  products: { type: Array, default: () => [] },
})
const emit = defineEmits(['apply-filters', 'close'])

// const popupStore = usePopupStore()
// const catalogStore = useCatalogStore()

function closePopup() {
  emit('close')
}

// onMounted(() => {
//   console.log('FiltersPopup props:', {
//     category: category,
//     subcategory: subcategory,
//     products: products,
//   })
// })
</script>

<template>
  <div class="filters-popup">
    <div class="filters-popup__overlay" @click="closePopup">
      <div class="filters-popup__body container">
        <CatalogFilters
          @click.stop
          :products="products"
          :category="category"
          :subcategory="subcategory"
          @apply-filters="$emit('apply-filters', $event)"
          @close="closePopup"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.filters-popup {
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 150;

  &__overlay {
    width: 100%;
    height: 100%;
    padding-block: 24px 90px;
    backdrop-filter: blur(10px);
    background: rgba(0, 0, 0, 0.5);
  }

  &__body {
    height: 100%;
    display: flex;
    align-items: center;
    overflow-y: auto;
  }

  .aside-filters {
    background-color: var(--white);
    width: fit-content;
    height: 100%;
    overflow-y: auto;
    padding: 12px;
    border-radius: 20px;

    @include mobile-bottom {
      width: 100%;
    }
  }
}
</style>
