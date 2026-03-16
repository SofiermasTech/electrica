<script setup>
import { useCartStore } from '@/shared/stores/cart.js'
import { useAuthStore } from '@/shared/stores/auth.js'
import { computed, ref } from 'vue'
import LoadingSpinner from './LoadingSpinner.vue'

const props = defineProps({
  productId: {
    type: String,
    required: true,
  },
})

const cartStore = useCartStore()
const authStore = useAuthStore()
const isQuantityLoading = ref(false)

const currentQuantity = computed(() => {
  if (authStore.isLoggedIn) {
    return cartStore.cartItems.find((i) => i.product_id === props.productId)?.quantity ?? 0
  } else {
    return cartStore.anonymousCart.find((i) => i.id === props.productId)?.quantity ?? 0
  }
})

async function incrementQuantity() {
  if (!authStore.isLoggedIn) {
    const existing = cartStore.anonymousCart.find((i) => i.id === props.productId)

    if (existing) {
      existing.quantity += 1
      cartStore.cartItems = [...cartStore.anonymousCart]
      cartStore.saveAnonymousCart()
    } else {
      const newItem = { id: props.productId, quantity: 1 }
      cartStore.anonymousCart.push(newItem)
      cartStore.cartItems = [...cartStore.anonymousCart]
      cartStore.saveAnonymousCart()
    }
  } else {
    isQuantityLoading.value = true
    try {
      await cartStore.addToCart(props.productId)
    } finally {
      isQuantityLoading.value = false
    }
  }
}

async function decrementQuantity() {
  if (currentQuantity.value >= 2) {
    if (!authStore.isLoggedIn) {
      const index = cartStore.anonymousCart.findIndex((i) => i.id === props.productId)
      if (index === -1) return

      if (cartStore.anonymousCart[index].quantity <= 1) {
        cartStore.anonymousCart.splice(index, 1)
      } else {
        cartStore.anonymousCart[index].quantity -= 1
      }

      cartStore.cartItems = [...cartStore.anonymousCart]
      cartStore.saveAnonymousCart()
    } else {
      isQuantityLoading.value = true
      try {
        await cartStore.removeFromCart(props.productId, 'decrease')
      } finally {
        isQuantityLoading.value = false
      }
    }
  } else {
    isQuantityLoading.value = true
    try {
      await cartStore.removeFromCart(props.productId, 'remove')
    } finally {
      isQuantityLoading.value = false
    }
  }
}
</script>

<template>
  <div class="product-quantity">
    <button
      class="product-quantity__btn"
      @click.stop.prevent="decrementQuantity"
      :disabled="isQuantityLoading"
    >
      -
    </button>
    <div class="product-quantity__value">
      <LoadingSpinner v-if="isQuantityLoading" />
      <span v-else>{{ currentQuantity }}</span>
    </div>
    <button
      class="product-quantity__btn"
      @click.stop.prevent="incrementQuantity"
      :disabled="isQuantityLoading"
    >
      +
    </button>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.product-quantity {
  width: fit-content;
  background-color: var(--white);
  border: 1px solid var(--grey-100);
  border-radius: 500px;
  padding: 5px 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &__btn {
    padding: 0;
    background-color: var(--grey-100);
    border: none;
    border-radius: 500px;
    width: 32px;
    height: 32px;
    font-weight: 500;

    &:disabled {
      background-color: var(--blue-0);
      color: var(--blue-200);
      cursor: not-allowed;
    }

    @include tablet-bottom {
      width: 24px;
      height: 24px;
    }
  }

  &__value {
    min-width: 10px;
    margin-inline: 8px;
    font-weight: 500;
    font-size: 14px;
    text-align: center;
    color: var(--black);

    .loading-spinner {
      width: 10px;
      height: 10px;
      position: static;
      transform: none;

      span {
        width: 10px;
        height: 10px;
        border: 2px solid transparent;
        border-right-color: var(--blue-300);
      }
    }

    @include tablet {
      font-size: 12px;
    }
  }
}
</style>
