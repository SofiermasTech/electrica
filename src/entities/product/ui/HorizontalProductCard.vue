<script setup>
import ProductCardImages from './ProductCardImages.vue'
import FavoriteButton from '@/entities/product/ui/FavoriteButton.vue'
import ProductQuantity from '@/shared/ui/ProductQuantity.vue'
import { computed } from 'vue'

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
})

const emit = defineEmits(['add-to-cart', 'go-to-product'])

const formattedPrice = computed(() => props.product.price.toLocaleString('ru-RU'))
</script>

<template>
  <article class="product-card card-horizontal" @click="emit('go-to-product')">
    <ProductCardImages
      :images="props.product.images"
      :is-mobile="isMobile"
      :name="props.product.name"
    />
    <div class="product-card__info">
      <div class="product-card__top-info">
        <StockStatus :stock="true" />
        <p class="product-card__top-info-article article-number">
          Арт: {{ props.product?.partNumber || '—' }}
        </p>
      </div>
      <div class="product-card__text">
        <h3>{{ props.product.brand }}</h3>
        <p>{{ props.product.name }}</p>
      </div>
      <ul class="product-card__list">
        <li class="product-card__list-item">
          <p>
            Тип товара: <span>{{ props.product.series }}</span>
          </p>
        </li>
        <li class="product-card__list-item">
          <p>
            {{ props.product.attributes[0].name + ':' || '' }}
            <span>{{ props.product.attributes[0].value || '' }}</span>
          </p>
        </li>
        <li class="product-card__list-item">
          <p>
            {{ props.product.attributes[1].name + ':' || '' }}
            <span>{{ props.product.attributes[1].value || '' }}</span>
          </p>
        </li>
        <li class="product-card__list-item">
          <p>
            {{ props.product.attributes[2].name + ':' || '' }}
            <span>{{ props.product.attributes[2].value || '' }}</span>
          </p>
        </li>
      </ul>
    </div>
    <div class="product-card__right">
      <p class="product-card__price">{{ formattedPrice }} ₽</p>
      <div class="product-card__right-bottom">
        <base-button
          v-if="!isInCart"
          class="product-card__btn-card"
          @click.stop="emit('add-to-cart')"
        >
          <span>Добавить в корзину</span>
        </base-button>
        <ProductQuantity v-else :product-id="props.product.id" :initial-quantity="cartQuantity" />
        <FavoriteButton :product="props.product" @click.stop />
      </div>
    </div>
  </article>
</template>
