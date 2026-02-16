<script setup>
import { useCartStore } from '@/shared/stores/cart.js'
import { useAuthStore } from '@/shared/stores/auth.js'
import { ref, watch, computed } from 'vue'

const props = defineProps({
  productId: {
    type: String,
    required: true,
  },
  initialQuantity: {
    type: Number,
    default: 1,
  },
})

const localQuantity = ref(props.initialQuantity)
const cartStore = useCartStore()
const authStore = useAuthStore()

watch(
  () => props.initialQuantity,
  (newValue) => {
    localQuantity.value = newValue
  },
)

const currentQuantity = computed(() => {
  const item = cartStore.cartItems.find((i) => i.id === props.productId)
  return item ? item.quantity : props.initialQuantity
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
    await cartStore.addToCart(props.productId)
  }
}

async function decrementQuantity() {
  if (localQuantity.value >= 2) {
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
      await cartStore.removeFromCart(props.productId, 'decrease')
    }
  } else {
    await cartStore.removeFromCart(props.productId, 'remove')
  }
}
</script>

<template>
  <div class="product-quantity">
    <button class="product-quantity__btn" @click.stop="decrementQuantity">-</button>
    <span class="product-quantity__value">{{ currentQuantity }}</span>
    <button class="product-quantity__btn" @click.stop="incrementQuantity">+</button>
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

    @include tablet-bottom {
      width: 24px;
      height: 24px;
    }
  }

  &__value {
    margin-inline: 8px;
    font-weight: 500;
    font-size: 14px;
    text-align: center;
    color: var(--black);

    @include tablet {
      font-size: 12px;
    }
  }
}
</style>
