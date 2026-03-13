<script setup>
import { useCatalogStore } from '@/shared/stores/catalog'
import { IMAGE_BASE_URL } from '@/api'
import { computed, ref, watch } from 'vue'

defineOptions({ name: 'BaseCardTopSale' })

const props = defineProps({
  data: {
    type: [Array, Object],
    default: () => [],
  },
  theme: {
    type: String,
    default: '',
  },
  activeCategory: {
    type: String,
    default: '',
  },
  productId: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
})

const catalogStore = useCatalogStore()
const product = ref(null)

const currentProduct = computed(() => {
  let productId = null

  // Ветка activeCategory
  if (props.activeCategory) {
    const category = props.data.find((item) => item.name === props.activeCategory)
    productId = category?.product?.id ?? null
  }
  // Ветка categories
  else if (props.theme === 'categories') {
    const item = props.data.find((item) => item.productId != null)
    productId = item?.productId ?? null
  }
  // Ветка hero
  else if (props.theme === 'hero') {
    productId = props.productId ?? null
  }

  return productId
})

watch(
  currentProduct,
  async (newId, oldId) => {
    if (!newId || newId === oldId) return

    try {
      let found = catalogStore.getProductById(newId)

      if (!found) {
        found = await catalogStore.fetchProductById(newId)
      }

      product.value = found || null
    } catch (err) {
      console.error('Ошибка загрузки продукта:', err)
      product.value = null
    }
  },
  { immediate: true },
)

const imageUrl = computed(() => {
  if (props.image) props.image

  if (product.value?.images.length > 0) {
    return `${IMAGE_BASE_URL}${product.value.images[0]}`
  }

  return ''
})
</script>

<template>
  <div class="top-sale" :class="`top-sale--${theme}`">
    <div class="top-sale__wrapper">
      <div class="top-sale__block-top">
        <span class="top-sale__top-sticker">
          <BaseIcon name="StickerSaleIcon" />
        </span>
        <p class="top-sale__top-text">ТОП-продаж</p>
      </div>
      <h2 class="top-sale__title">{{ product?.name || 'Товар еще не добавлен' }}</h2>
      <div class="top-sale__block-info">
        <div class="top-sale__info-item">
          <span>Бренд</span>
          <p>{{ product?.brand || '' }}</p>
        </div>
        <div class="top-sale__info-item">
          <span>Серия</span>
          <p>{{ product?.series || '' }}</p>
        </div>
        <div class="top-sale__info-item">
          <span>Цена</span>
          <p v-if="product?.id">{{ product?.price || '' }} ₽</p>
        </div>
      </div>
      <RouterLink
        v-if="product?.id"
        :to="`/product/${product.id}`"
        class="top-sale__link base-button"
        >На страницу товара</RouterLink
      >
    </div>
    <div class="top-sale__block-img" :class="{ 'svg-empty': !product?.id }">
      <img
        v-if="product?.images?.length > 0"
        :src="imageUrl"
        :alt="product?.name || 'Товар без изображения'"
        width="535"
        height="424"
      />
    </div>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.top-sale {
  width: 100%;
  height: 100%;
  padding: 24px;
  background-color: var(--blue-0);
  border-radius: var(--br-block);
  text-decoration: none;
  color: inherit;
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 24px;
  background-image: url('@/assets/images/hero-main-back.png');
  background-repeat: no-repeat;

  @media screen and (max-width: 720px) {
    flex-direction: column;
    gap: 20px;
  }

  &--hero {
    padding: 0;
    background-position: 400% center;

    @include desktop {
      background-position: -300% center;
    }

    @include laptop-bottom {
      background-position: right -250% center;
      background-size: 90%;
    }

    @media screen and (max-width: 720px) {
      padding: 24px;
      background-image: none;
    }

    @media screen and (max-width: 560px) {
      // height: 50vh;
      padding: 24px 0;
      display: flex;
      flex-direction: column;
      min-height: 470px;
      justify-content: space-between;

      &::before {
        content: '';
        width: 120vw;
        height: 100%;
        position: absolute;
        top: 0;
        left: -20px;
        right: 0;
        bottom: 0;
        z-index: -1;
        background-color: var(--blue-0);
      }

      &::after {
        content: '';
        width: 120vw;
        height: 100%;
        position: absolute;
        top: 0;
        left: -20px;
        right: 0;
        bottom: 0;
        z-index: 1;

        background-image: url('@/assets/images/hero-main-back.png');
        background-repeat: no-repeat;
        background-size: 130%;
        background-position: center -50%;
      }

      .top-sale__block-top,
      .top-sale__title,
      .top-sale__block-info {
        padding-inline: 12px;
      }
      .base-button {
        margin-inline: 12px;
      }
    }

    .top-sale__block-img {
      max-width: 40%;
      width: 100%;
      padding-right: clamp(24px, 3vw, 60px);
      padding-block: clamp(16px, 1.5vw, 24px);
      // backdrop-filter: opacity(70%);
      // background-image: url('@/assets/images/hero-main-back.png');
      // background-repeat: no-repeat;

      @media screen and (max-width: 720px) {
        padding: 0;
        z-index: 3;
      }

      @media screen and (max-width: 560px) {
        flex-grow: 1;
      }

      img {
        max-height: 90%;
        width: auto;

        @media screen and (max-width: 560px) {
          max-height: 100%;
        }
      }
    }
  }

  &--categories {
    padding: 32px 24px 40px;
    background-position: -50% center;
    background-size: 140%;

    @include tablet {
      padding: 14px 20px;
    }

    @include mobile {
      gap: 16px;
      margin: 0 auto;
      padding: 20px;
      min-height: min(470px, 55vh);
      max-width: 450px;
      background-position: 40% 200px;
      background-size: 200%;
    }

    .top-sale__wrapper {
      padding: 0;
    }
  }

  &__wrapper {
    max-height: 100%;
    height: 100%;
    max-width: 55%;
    width: 100%;
    padding: clamp(20px, 1.6vw, 32px) clamp(14px, 1.5vw, 32px) clamp(20px, 2.5vw, 40px);
    display: flex;
    flex-direction: column;
    gap: 24px;

    @media screen and (max-width: 720px) {
      max-width: 100%;
      display: contents;
    }
  }

  &__block-top {
    display: flex;

    @media screen and (max-width: 720px) {
      order: 1;
    }
  }

  &__top-sticker {
    background-color: var(--black);
    border-radius: 50%;
    // padding: 10px;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;

    @include laptop-bottom {
      width: 30px;
      height: 30px;
    }

    svg {
      width: 18px;
      height: 20px;
      color: var(--orange);

      @include laptop-bottom {
        width: 16px;
        height: 16px;
      }
    }
  }

  &__top-text {
    padding: 12px 14px;
    border-radius: 500px;
    background-color: var(--white);
    font-family: var(--font-family);
    font-weight: 600;
    font-size: 12px;

    @include laptop-bottom {
      font-size: 10px;
      padding-block: 10px;
    }
  }

  &__title {
    font-weight: 500;
    @include fluid-text(44, 20);
    line-height: 110%;
    letter-spacing: -0.04em;
    color: var(--blue);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;

    @media screen and (max-width: 720px) {
      order: 2;
    }

    @include mobile {
      font-size: 24px;
    }
  }

  &__block-info {
    margin-top: auto;
    display: flex;
    gap: 16px;

    @media screen and (max-width: 720px) {
      order: 4;
      z-index: 3;
    }

    @media screen and (max-width: 560px) {
      margin-top: 0;
    }
  }

  &__info-item {
    &:nth-of-type(1) {
      flex-shrink: 2;
    }

    // &:nth-of-type(2) {
    //   flex-grow: 2;
    // }

    &:last-child {
      flex-shrink: 0;
    }
    span {
      font-weight: 500;
      @include fluid-text(16, 10);
      color: var(--grey-200);
    }

    p {
      margin-top: 12px;
      font-weight: 600;
      @include fluid-text(20, 12);

      @include mobile {
        font-weight: 700;
      }
    }
  }

  &__link {
    margin-top: 8px;
    background-color: var(--black);
    text-decoration: none;

    &.base-button {
      background-color: var(--black);
    }

    @media screen and (max-width: 720px) {
      order: 5;
      margin-top: 0;
      z-index: 3;
    }
  }

  &__block-img {
    // flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;

    // &.svg-empty {
    //   position: absolute;
    //   top: 50%;
    //   left: 50%;
    //   transform: translate(-50%, -50%);
    //   max-width: 200px;
    //   max-height: 200px;
    //   height: 100%;
    //   width: 100%;
    //  color: var(--blue-100);

    //   svg {
    //     width: 100%;
    //     height: 100%;
    //   }
    // }

    img {
      max-height: 100%;
      width: 100%;
      object-fit: cover;
      object-position: center;
    }

    @media screen and (max-width: 720px) {
      max-width: 75%;
      max-height: 230px;
      align-self: center;
      order: 3;

      img {
        object-fit: contain;
      }
    }
  }
}
</style>
