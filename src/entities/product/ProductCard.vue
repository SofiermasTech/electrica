<script setup>
import { useCartStore } from '@/shared/stores/cart.js'
import { computed, onMounted, ref, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import VerticalProductCard from './ui/VerticalProductCard.vue'
import HorizontalProductCard from './ui/HorizontalProductCard.vue'

defineOptions({ name: 'ProductCard' })

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  isHorizontal: {
    type: Boolean,
    default: false,
  },
})

const cartStore = useCartStore()
const router = useRouter()
const isMobile = ref(window.innerWidth <= 1024)
const isAddingId = ref(null)

const isInCart = computed(() =>
  cartStore.cartItems.some((item) => {
    return (item.product_id || item.id) === props.product.id
  }),
)

const cartItemQuantity = computed(() => {
  const cartItem = cartStore.cartItems.find((item) => (item.product_id || item.id) === props.product.id)

  return cartItem ? cartItem.quantity : 0
})

function handleResize() {
  isMobile.value = window.innerWidth <= 1024
}

async function addToCart() {
  if (!props.product) {
    console.error('Товар не найден')
    return
  }

  isAddingId.value = props.product.id

  try {
    await cartStore.addToCart(props.product.id, 1)
  } finally {
    isAddingId.value = null
  }
}

function goToProduct() {
  router.push({ name: 'ProductPage', params: { id: props.product.id } })
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <component
    :is="isHorizontal ? HorizontalProductCard : VerticalProductCard"
    :product="props.product"
    :is-mobile="isMobile"
    :is-in-cart="isInCart"
    :cart-quantity="cartItemQuantity"
    :is-adding="isAddingId === props.product.id"
    @go-to-product="goToProduct"
    @add-to-cart="addToCart"
  />
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.product-card {
  max-width: clamp(214px, 22.5vw, 423px);
  height: 100%;
  width: 100%;
  padding-bottom: clamp(14px, 1vw, 20px);
  background-color: var(--white);
  border: 1px solid var(--blue-100);
  border-radius: var(--br-block);
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: relative;
  transition: all 0.3s ease;

  @include mobile {
    padding-bottom: 20px;
  }

  &__top {
    width: 100%;
    padding: clamp(14px, 1vw, 20px);
    border-radius: var(--br-block);
    display: flex;
    justify-content: space-between;
    position: absolute;
    z-index: 11;

    @include mobile {
      padding: 20px;
    }
  }

  &__top-info {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__images {
    width: 100%;
    position: relative;
    height: clamp(144px, 14vw, 280px);

    &.is-mobile {
      cursor: grab;
    }

    @include mobile {
      height: 200px;
    }
  }

  &__image-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;

    @media (max-width: 1024px) {
      display: none;
    }
  }

  &__image-item {
    flex-grow: 1;
    cursor: pointer;

    &:first-child .product-card__img {
      opacity: 1;
    }

    &:hover .product-card__img {
      opacity: 1;
    }

    @media (max-width: 1024px) {
      display: none;
    }
  }

  &__image-wrapper-mob {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
  }

  &__image-item-mob {
    flex-grow: 1;
  }

  &__img {
    max-height: clamp(194px, 15vw, 280px);
    height: 100%;
    background-color: var(--white);
    border-top-left-radius: var(--br-block);
    border-top-right-radius: var(--br-block);
    display: flex;
    align-items: center;
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.3s ease;

    &.active {
      opacity: 1;
    }

    @media (max-width: 1024px) {
      position: static;
      transform: none;
      opacity: 1;
      pointer-events: auto;
    }

    img {
      max-height: 85%;
      height: 100%;
      width: 100%;
      object-fit: contain;
      object-position: center;
      border-radius: 10px;
    }
  }

  &__img-empty {
    width: 96%;
    height: 94%;
    margin: 0 auto;
    background-color: var(--blue-0);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 16px;
    border-radius: var(--br-block);

    svg path {
      stroke: var(--blue-200);
    }
  }

  &__img-empty-text {
    @include fluid-text(16, 12);
    color: var(--blue-300);
  }

  .swiper {
    width: 100%;
    height: 100%;
  }

  .swiper-slide {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__pagination-list {
    display: flex;
    gap: 4px;
    align-items: center;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    z-index: 11;
  }

  &__pagination-item {
    width: 6px;
    height: 6px;
    background-color: var(--blue-100);
    border-radius: 50%;
    cursor: pointer;

    &.active-item {
      background-color: var(--blue-200);
    }
  }

  &__text {
    padding: 0 clamp(14px, 1vw, 20px);
    display: flex;
    flex-direction: column;
    gap: 8px;
    cursor: pointer;

    h3 {
      margin: 0;
      font-weight: 600;
      @include fluid-text(16, 12);

      @include mobile {
        font-size: 14px;
      }
    }

    p {
      margin: 0;
      max-width: 95%;
      width: 100%;
      font-weight: 400;
      @include fluid-text(14, 10);

      @include mobile {
        font-size: 12px;
      }
    }
  }

  &__bottom {
    margin-top: auto;
    height: 44px;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .product-quantity {
      max-width: max(140px, 45%);
      width: 100%;
    }

    .base-button {
      max-width: max(140px, 57%);
    }

    @media screen and (max-width: 1150px) {
      height: auto;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
    }

    @include mobile {
      flex-direction: row;
    }
  }

  &__price {
    font-weight: 600;
    line-height: 110%;
    color: var(--blue);
    @include fluid-text(24, 16);

    @include mobile {
      font-size: 20px;
    }
  }

  .loading-spinner {
    width: 40px;
    height: 36px;
    position: static;
    transform: none;
    display: flex;
    align-items: center;
    justify-content: center;

    span {
      width: 16px;
      height: 16px;
      border: 3px solid transparent;
      border-right-color: var(--blue);
    }
  }

  &.card-horizontal {
    max-width: 100%;
    flex-direction: row;
    align-items: center;
    height: clamp(160px, 18vw, 290px);
    gap: 16px;
    padding: 0;

    .product-card__images {
      margin: auto 0;
      border-radius: 16px;
      max-width: 30%;
      width: clamp(190px, 15vw, 280px);
      height: clamp(130px, 13vw, 240px);
    }

    .product-card__img {
      max-height: 240px;

      img {
        max-height: 240px;
      }
    }

    .product-card__img-empty {
      margin-left: 16px;
      border-radius: var(--br-block);
    }

    .product-card__pagination-list {
      bottom: 20px;
    }

    .product-card__info {
      max-width: 52%;
      padding-block: 0;
      display: flex;
      flex-direction: column;
      gap: 16px;

      @include tablet {
        gap: 12px;
      }
    }

    .product-card__top-info {
      flex-direction: row;
      gap: 40px;

      @include tablet {
        gap: 20px;
      }
    }

    .product-card__text {
      margin-top: 0;
      padding: 0;

      @include tablet {
        gap: 6px;
      }
    }

    .product-card__list {
      display: flex;
      flex-direction: column;
      gap: 6px;

      @include tablet-bottom {
        gap: 3px;
      }
    }

    .product-card__list-item {
      @include fluid-text(14, 10);
      color: var(--grey-200);

      span {
        font-weight: 600;
        color: var(--black);
      }
    }

    .product-card__right {
      margin-left: auto;
      height: 100%;
      padding-block: 16px;
      padding-right: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: flex-end;
    }

    .product-card__right-bottom {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .product-quantity {
      width: 136px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .swiper-slide,
    .product-card__img {
      transition: none;
    }
  }
}

.article-number {
  font-weight: 600;
  @include fluid-text(14, 10);
  color: var(--grey-200);
}
</style>
