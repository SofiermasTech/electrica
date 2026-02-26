<script setup>
import { useFavoritesStore } from '@/shared/stores/favorites.js'
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ name: 'FavoriteButton' })

const props = defineProps({
  product: {
    type: Object,
    required: true,
    default: () => ({}),
  },
})

const favoritesStore = useFavoritesStore()
const authStore = useAuthStore()
const popupStore = usePopupStore()
const route = useRoute()

const isInFavorites = computed(() => favoritesStore.isFavorite(props.product.id))
const isProductPage = computed(() => route.path.startsWith('/product/'))

async function toggleFavorite() {
  if (!authStore.isLoggedIn) {
    popupStore.showPopup('LoginPopup', { isVisible: true })
    return
  }
  await favoritesStore.toggleFavorite(props.product.id)
}
</script>

<template>
  <button
    type="button"
    class="favorite-button"
    :class="{ 'favorite-page': isProductPage }"
    :aria-label="isInFavorites ? 'Удалить из избранного' : 'Добавить в избранное'"
    @click.stop="toggleFavorite"
  >
    <BaseIcon v-if="!isInFavorites" name="FavouriteIcon" />
    <BaseIcon v-else name="FavouriteFullIcon" />
    <slot></slot>
  </button>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.favorite-button {
  border: 1px solid var(--grey-100);
  background-color: transparent;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;

  @include tablet {
    width: 36px;
    height: 36px;
  }

  @include tablet-bottom {
    width: 32px;
    height: 32px;
  }

  svg {
    width: 20px;
    height: 18px;

    @include tablet {
      width: 16px;
      height: 16px;
    }

    @include tablet-bottom {
      width: 12px;
      height: 12px;
    }
  }

  &.favorite-page {
    width: fit-content;
    border: none;
    padding: 0;
    border-radius: 0;
    justify-content: flex-start;
    gap: 8px;

    @include tablet-bottom {
      gap: 4px;
    }

    svg {
      width: 20px;
      height: 20px;
    }

    span {
      @include fluid-text(20, 10);
    }
  }

  .like-active {
    color: var(--blue);
  }
}
</style>
