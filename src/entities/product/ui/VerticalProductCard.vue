<script setup>
import FavoriteButton from '@/entities/product/ui/FavoriteButton.vue'
import ProductQuantity from '@/shared/ui/ProductQuantity.vue'
import { computed } from 'vue'
import ProductCardImages from './ProductCardImages.vue'
import LoadingSpinner from '@/shared/ui/LoadingSpinner.vue'

defineOptions({ name: 'VerticalProductCard' })

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  isMobile: {
    type: Boolean,
    default: false,
  },
  isInCart: {
    type: Boolean,
    default: false,
  },
  cartQuantity: {
    type: Number,
    default: 0,
  },
  isAdding: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['add-to-cart', 'go-to-product'])

const formattedPrice = computed(() => props.product.price.toLocaleString('ru-RU'))
</script>

<template>
  <article class="product-card card-vertical" @click="emit('go-to-product')">
    <div class="product-card__top">
      <div class="product-card__top-info">
        <!-- Поменять потом статус -->
        <StockStatus :stock="true" />
        <p class="product-card__top-info-article article-number">
          Арт: {{ props.product?.partNumber || '—' }}
        </p>
      </div>
      <FavoriteButton :product="props.product" @click.stop />
    </div>
    <ProductCardImages
      :images="props.product.images ?? []"
      :is-mobile="isMobile"
      :name="props.product.name"
    />
    <div class="product-card__text">
      <h3>{{ props.product.brand }}</h3>
      <p>{{ props.product.name }}</p>
    </div>
    <div class="product-card__bottom">
      <p class="product-card__price">{{ formattedPrice }} ₽</p>
      <LoadingSpinner v-if="isAdding" />
      <base-button
        v-else-if="!isInCart && !isAdding"
        class="product-card__btn-card"
        @click.stop="emit('add-to-cart')"
      >
        <span>Добавить в корзину</span>
      </base-button>
      <ProductQuantity v-else :product-id="props.product.id" :initial-quantity="cartQuantity" />
    </div>
  </article>
</template>
