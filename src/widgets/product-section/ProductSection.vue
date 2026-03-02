<script setup>
import BaseSlider from '@/shared/ui/BaseSlider.vue'
import SliderArrow from '@widgets/slider-arrow/SliderArrow.vue'
import ProductCard from '@/entities/product/ProductCard.vue'
import { useCatalogStore } from '@/shared/stores/catalog'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

defineOptions({ name: 'ProductSection' })

const { title, filterType } = defineProps({
  title: {
    type: String,
    required: true,
  },
  filterType: {
    type: String,
    required: true,
    validator: (value) => ['new', 'isBestseller', 'recommended'].includes(value),
  },
})

const catalogStore = useCatalogStore()
const productSwiper = ref(null)
const productIsBeginning = ref(true)
const productIsEnd = ref(false)
const productOptions = {
  loop: false,
  slidesPerView: 4,
  spaceBetween: 8,
  autoplay: false,
  pagination: false,
  breakpoints: {
    320: {
      slidesPerView: 1.2,
    },
    480: {
      slidesPerView: 1.5,
    },

    600: {
      slidesPerView: 2.6,
    },
    760: {
      slidesPerView: 3.2,
    },
    995: {
      slidesPerView: 4,
    },
  },
}

const windowWidth = ref(window.innerWidth)
const emit = defineEmits(['toggle-favorite'])
const isLoading = computed(() => {
  return catalogStore.isSectionLoading(filterType)
})

const filteredProducts = computed(() => catalogStore.getSectionProducts(filterType))

const hasProducts = computed(() => {
  // console.log(filteredProducts.value)
  return filteredProducts.value.length > 0
})

const isDesktop = computed(() => {
  return windowWidth.value >= 768
})

function handleToggleFavorite(product) {
  emit('toggle-favorite', product)
}

function onProductsSwiperReady(swiper) {
  productSwiper.value = swiper
  productIsBeginning.value = swiper.isBeginning
  productIsEnd.value = swiper.isEnd

  swiper.on('slideChange', () => {
    productIsBeginning.value = swiper.isBeginning
    productIsEnd.value = swiper.isEnd
  })
  swiper.on('update', () => {
    productIsBeginning.value = swiper.isBeginning
    productIsEnd.value = swiper.isEnd
  })
}

function onProductsNavigationUpdate({ isBeginning, isEnd }) {
  productIsBeginning.value = isBeginning
  productIsEnd.value = isEnd
}

function updateWindowWidth() {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  if (filterType === 'new' && !catalogStore.newProducts.length) {
    catalogStore.loadNewProducts()
  } else if (filterType === 'isBestseller' && !catalogStore.bestProducts.length) {
    catalogStore.loadBestProducts()
  } else {
    catalogStore.loadProducts()
  }

  window.addEventListener('resize', updateWindowWidth)
  updateWindowWidth()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateWindowWidth)
})

// catalogStore.loadSectionProducts(filterType)
</script>

<template>
  <section class="product">
    <div class="container">
      <div class="product__body">
        <div class="product__body-top">
          <h2 class="product__title h2">{{ title }}</h2>
          <SliderArrow
            v-if="isDesktop"
            :swiper="productSwiper"
            :is-beginning="productIsBeginning"
            :is-end="productIsEnd"
          />
        </div>
        <div class="product__body-content">
          <BaseSlider
            v-if="hasProducts && !isLoading"
            :slides="filteredProducts"
            :options="productOptions"
            @swiper-ready="onProductsSwiperReady"
            @navigation-update="onProductsNavigationUpdate"
          >
            <template #default="{ item }">
              <ProductCard
                :product-id="item.id"
                :product="item"
                @toggle-favorite="handleToggleFavorite"
              />
            </template>
          </BaseSlider>
          <div v-else class="product__body-content-empty">
            <v-skeleton-loader
              v-for="index in filteredProducts.slice(0, 4)"
              :key="'skeleton-' + index"
              type="image, article"
              :width="'100%'"
              :height="'100%'"
              class="product-section-skeleton"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;
.product {
  padding-block: 70px 80px;
  background-color: var(--blue-0);

  &__body {
    display: flex;
    flex-direction: column;
    gap: 32px;

    .base-slider > .swiper {
      @include tablet-bottom {
        padding-inline: 20px;
      }
    }
  }

  &__body-top {
    display: flex;
    justify-content: space-between;

    @include tablet-bottom {
      padding-inline: var(--container-padding-y);
    }
  }

  &__body-content {
    width: 100%;
    overflow: hidden;

    .product-card {
      @media screen and (max-width: 995px) {
        max-width: max(420px, 80%);
        // width: 280px;
      }
    }
  }

  &__body-content-empty {
    display: flex;
    gap: 16px;

    .product-section-skeleton {
      border: 1px solid var(--blue-100);
      padding-bottom: 40px;

      .v-skeleton-loader__image {
        background-color: var(--blue-100);
        border: 1px solid var(--blue-100);
        height: 180px;
      }
      .v-skeleton-loader__heading {
        background-color: var(--blue-100);
      }

      .v-skeleton-loader__text {
        background-color: var(--blue-100);
      }
    }
  }

  &__cards {
    display: flex;
    gap: 8px;
  }

  .container {
    @include tablet-bottom {
      max-width: 100%;
      padding-inline: 0;
      margin: 0;
    }
  }
}
</style>
