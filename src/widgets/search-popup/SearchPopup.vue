<script setup>
import { IMAGE_BASE_URL } from '@/api'

defineOptions({ name: 'SearchPopup' })

defineProps({
  filteredProducts: {
    type: Array,
    default: () => [],
  },
  searchQuery: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['close'])

function closeSearchPopup() {
  emit('close')
}

function getImageUrl(imagePath) {
  if (!imagePath) return ''
  return `${IMAGE_BASE_URL}${imagePath}`
}
</script>

<template>
  <Transition>
    <div class="search-popup" v-if="searchQuery.length > 0">
      <div class="search-popup__top" v-if="filteredProducts.length > 0">
        <p>Найдено {{ filteredProducts.length }} товара</p>
        <RouterLink
          :to="{ path: '/search', query: { query: searchQuery } }"
          @click="closeSearchPopup"
          >Показать все</RouterLink
        >
      </div>
      <div class="search-popup__result" :class="{ empty: filteredProducts.length === 0 }">
        <RouterLink
          :to="`/product/${product.id}`"
          class="popup-card"
          v-for="product in filteredProducts"
          :key="product.id"
        >
          <div class="popup-card__img">
            <img
              v-if="product.images.length > 0"
              :src="getImageUrl(product.images[0])"
              :alt="product.brand"
              loading="lazy"
              width="68"
              height="68"
            />
            <div v-else class="product-card__img-empty">
              <BaseIcon name="ImageEmptyIcon" />
            </div>
          </div>
          <div class="popup-card__info">
            <p class="popup-card__text">{{ product.name }}</p>
            <p class="popup-card__price">{{ product.price.toLocaleString('ru-RU') }} ₽</p>
          </div>
        </RouterLink>
        <p class="search-popup__empty" v-if="filteredProducts.length === 0">
          По запросу ничего не найдено
        </p>
      </div>
    </div>
  </Transition>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.search-popup {
  max-height: 40vh;
  padding: 20px;
  border-radius: 10px;
  background-color: var(--white);
  display: flex;
  flex-direction: column;
  gap: 20px;

  @include tablet {
    margin-top: 28px;
    width: clamp(330px, 40vw, 400px);
    margin-left: var(--container-padding-y);
    position: absolute;
    left: 0;
    top: 80px;
    z-index: 155;

    @include mobile {
      width: calc(100vw - 40px);
      max-width: 520px;
      max-height: 65vh;
      padding: 12px;
      margin-top: 8px;
    }
  }

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;

    p {
      margin: 0;
      font-weight: 500;
      font-size: 14px;
      color: var(--grey-200);
    }

    a {
      font-size: 14px;
      text-decoration: underline;
      text-underline-offset: 2px;
      color: var(--blue);
    }
  }

  &__result {
    max-height: 80%;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;

    &.empty {
      max-height: 90%;
      scrollbar-width: none;
      scrollbar-color: transparent transparent;

      &::-webkit-scrollbar {
        width: 0;
      }

      &::-webkit-scrollbar-track {
        background: transparent;
      }

      &::-webkit-scrollbar-thumb {
        background-color: transparent;
        border-radius: 20px;
      }
    }
  }

  .popup-card {
    max-width: clamp(310px, 35vw, 530px);
    text-decoration: none;
    color-scheme: inherit;

    @include hover {
      border: 1px solid var(--blue-200);
    }

    @include mobile {
      max-width: 100%;
    }
  }

  .popup-card__img {
    width: 68px;
    height: 68px;
    border-radius: 10px;

    img {
      border-radius: 10px;
      height: 85%;
    }

    .product-card__img-empty {
      width: 65%;
      height: 65%;
      opacity: .6;
    }
  }

  .popup-card__text {
    color: var(--black);
  }

  &__empty {
    font-weight: 500;
    font-size: 14px;
    text-align: center;
    color: var(--grey-200);
  }
}

.v-enter-from,
.v-leave-to {
  transform: translateY(-50px);
}
.v-enter-active {
  transition: 0.3s ease-in-out;
}
.v-enter-to,
.v-leave-from {
  transform: translateY(0);
}
</style>
