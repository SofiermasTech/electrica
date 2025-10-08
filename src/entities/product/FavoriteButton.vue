<template>
  <button
    type="button"
    class="favorite-button"
    :class="{ 'favorite-page': isProductPage }"
    @click.stop="toggleFavorite"
  >
    <BaseIcon v-if="!isInFavorites" name="FavouriteIcon" />
    <svg
      v-else
      class="like-active"
      width="18"
      height="16"
      viewBox="0 0 18 16"
      fill="#1C71B7"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.9127 0.5C11.2093 0.5 9.73852 1.4975 8.99935 2.9525C8.26018 1.4975 6.78935 0.5 5.08602 0.5C2.64435 0.5 0.666016 2.5475 0.666016 5.0675C0.666016 7.5875 2.18018 9.8975 4.13685 11.795C6.09352 13.6925 8.99935 15.5 8.99935 15.5C8.99935 15.5 11.811 13.7225 13.8618 11.795C16.0493 9.74 17.3327 7.595 17.3327 5.0675C17.3327 2.54 15.3543 0.5 12.9127 0.5Z"
        fill="#1C71B7"
      />
    </svg>
    <slot></slot>
  </button>
</template>

<script>
import { useFavoritesStore } from '@/shared/stores/favorites.js'
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'

export default {
  name: 'FavoriteButton',
  props: {
    product: {
      type: Object,
      required: true,
    },
  },
  computed: {
    isInFavorites() {
      const favoritesStore = useFavoritesStore()
      // console.log(this.product.id)
      return favoritesStore.isFavorite(this.product.id)
    },
    isProductPage() {
      return this.$route.path.startsWith('/product/')
    },
  },
  methods: {
    async toggleFavorite() {
      const authStore = useAuthStore()
      if (!authStore.isLoggedIn) {
        const popupStore = usePopupStore()
        popupStore.showPopup('LoginPopup', { isVisible: true })
        return
      }
      const favoritesStore = useFavoritesStore()
      // console.log(this.product.id)
      await favoritesStore.toggleFavorite(this.product.id)
    },
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.favorite-button {
  border: 1px solid var(--grey-100);
  background-color: transparent;
  border-radius: 50%;
  // padding: 12px;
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
