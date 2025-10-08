<template>
  <div class="product-quantity">
    <button class="product-quantity__btn" @click.stop="decrementQuantity">-</button>
    <span class="product-quantity__value">{{ initialQuantity }}</span>
    <button class="product-quantity__btn" @click.stop="incrementQuantity">+</button>
  </div>
</template>

<script>
import { useCartStore } from '@/shared/stores/cart.js'
import { useAuthStore } from '@/shared/stores/auth.js'

export default {
  props: {
    productId: {
      type: String,
      required: true,
    },
    initialQuantity: {
      type: Number,
      default: 1,
    },
  },
  data() {
    return {
      localQuantity: this.initialQuantity,
      cartStore: useCartStore(),
      authStore: useAuthStore(),
    }
  },
  watch: {
    initialQuantity(newValue) {
      this.localQuantity = newValue
    },
  },
  methods: {
    async incrementQuantity() {
      if (!this.authStore.isLoggedIn) {
        this.localQuantity++
        await this.updateCart()
      } else {
        await this.cartStore.addToCart(this.productId)
      }
    },
    async decrementQuantity() {
      if (this.localQuantity >= 2) {
        if (!this.authStore.isLoggedIn) {
          this.localQuantity--
          await this.updateCart()
        } else {
          await this.cartStore.removeFromCart(this.productId, 'decrease')
        }
      } else {
        await this.cartStore.removeFromCart(this.productId, 'remove')
      }
    },
    async updateCart() {
      const item = this.cartStore.anonymousCart.find((item) => item.id === this.productId)
      if (!this.authStore.isLoggedIn) {
        if (item) {
          // console.log(item.quantity)
          // console.log(this.localQuantity)
          item.quantity = this.localQuantity
          this.cartStore.saveAnonymousCart()
        }
      }
      // else {
      //   // console.log(this.cartStore.cartItems)
      //   try {
      //     await this.cartStore.addToCart(this.productId, this.localQuantity) // Обновляем количество
      //   } catch (error) {
      //     console.error('Error updating cart:', error)
      //     this.localQuantity =
      //       this.cartStore.cartItems.find((item) => item.id === this.productId)?.quantity ||
      //       this.initialQuantity
      //   }
      // }
    },
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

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
