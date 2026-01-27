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

<script>
import BaseSlider from '@/shared/ui/BaseSlider.vue'
import SliderArrow from '@widgets/slider-arrow/SliderArrow.vue'
import ProductCard from '@/entities/product/ProductCard.vue'
import { useCatalogStore } from '@/shared/stores/catalog'

export default {
  name: 'ProductSection',
  components: {
    BaseSlider,
    SliderArrow,
    ProductCard,
  },
  props: {
    title: {
      type: String,
      required: true,
    },
    filterType: {
      type: String,
      required: true,
      validator: (value) => ['new', 'isBestseller', 'recommended'].includes(value),
    },
  },
  data() {
    return {
      catalogStore: useCatalogStore(),
      productSwiper: null,
      productIsBeginning: true,
      productIsEnd: false,
      windowWidth: window.innerWidth,
      productOptions: {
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
      },
    }
  },
  computed: {
    // products() {
    //   return this.catalogStore.getProducts
    // },
    // isLoadingNewProducts() {
    //   return this.filterType === 'new' && this.catalogStore.isNewProductsLoading
    // },
    isLoading() {
      return this.catalogStore.isSectionLoading(this.filterType)
    },
    filteredProducts() {
      if (this.filterType === 'new') {
        // console.log(this.catalogStore.getNewProducts)
        // const data = this.catalogStore.getNewProducts
        // console.log(this.catalogStore.sectionProducts('new'))
        return this.catalogStore.sectionProducts('new')

        // return data
      } else {
        return this.catalogStore.sectionProducts(this.filterType)
      }
    },
    hasProducts() {
      return this.filteredProducts && this.filteredProducts.length > 0
    },
    isDesktop() {
      return this.windowWidth >= 768
    },
  },
  methods: {
    handleToggleFavorite(product) {
      this.$emit('toggle-favorite', product)
    },
    onProductsSwiperReady(swiper) {
      this.productSwiper = swiper
      this.productIsBeginning = swiper.isBeginning
      this.productIsEnd = swiper.isEnd

      swiper.on('slideChange', () => {
        this.productIsBeginning = swiper.isBeginning
        this.productIsEnd = swiper.isEnd
      })
      swiper.on('update', () => {
        this.productIsBeginning = swiper.isBeginning
        this.productIsEnd = swiper.isEnd
      })
    },
    onProductsNavigationUpdate({ isBeginning, isEnd }) {
      this.productIsBeginning = isBeginning
      this.productIsEnd = isEnd
    },
    updateWindowWidth() {
      this.windowWidth = window.innerWidth
    },
  },
  mounted() {
    window.addEventListener('resize', this.updateWindowWidth)
    this.updateWindowWidth()
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.updateWindowWidth)
  },
  created() {
    // this.catalogStore = useCatalogStore()
    this.catalogStore.loadSectionProducts(this.filterType)
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';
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

  &__title {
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
