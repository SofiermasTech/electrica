<script setup>
import ProductCard from '@/entities/product/ProductCard.vue'
import { useFavoritesStore } from '@/shared/stores/favorites.js'
import { useAuthStore } from '@/shared/stores/auth.js'
import BaseTitleEmptyPage from '@/shared/ui/BaseTitleEmptyPage.vue'
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

defineOptions({ name: 'FavoritesPage' })

const favoritesStore = useFavoritesStore()
const authStore = useAuthStore()
const router = useRouter()

const favorites = computed(() => favoritesStore.favorites)

function handleToggleFavorite(product) {
  favoritesStore.isFavorite(product.id) ? 'добавлен в избранное' : 'удалён из избранного'
}

onMounted(() => {
  if (!authStore.isLoggedIn) {
    router.push({ name: 'HomePage' })
  }
})
</script>

<template>
  <section class="favorites-page">
    <BaseTitleEmptyPage
      v-if="favorites.length === 0"
      :title="'В избранном нет добавленных позиций'"
      :subtitle="'Перейдите в каталог, чтобы добавить товары в избранное'"
    />
    <div v-else class="favorites-page__list">
      <ProductCard
        v-for="product in favorites"
        :key="product.product_id"
        :product-id="product.product_id"
        :product="product"
        @toggle-favorite="handleToggleFavorite"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/assets/styles/utils' as *;

.favorites-page {
  &__empty {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  &__empty-title {
    font-weight: 500;
    font-size: 48px;
    line-height: 110%;
    letter-spacing: -0.04em;
    color: var(--blue);
  }

  &__empty-text {
    font-weight: 500;
    font-size: 16px;
    color: var(--grey-200);
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;

    @include tablet-bottom {
      grid-template-columns: repeat(2, 1fr);
    }

    @include mobile {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;

      .product-card {
        max-width: clamp(280px, calc(100vw - 24px), 335px);
        width: 100%;

        &__images {
          height: 200px;
        }
      }

      .product-card__images {
        height: 200px;
      }
    }
    .product-card__images {
      height: 200px;
    }
  }
}
</style>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.favorites-page {
  &__list {
    @include mobile {
      .product-card__images {
        height: 200px;
      }
    }
  }
}
</style>
