<template>
  <transition name="cart" :duration="{ enter: 700, leave: 300 }">
    <section class="cart-popup" v-if="isOpen">
      <!-- <div class="cart-popup__overlay" @click="closePopup"> -->
      <div class="cart-popup__body" @click.stop>
        <div class="cart-popup__header">
          <p class="cart-popup__title">Товары в корзине</p>
          <button class="cart-popup__btn-clear" @click="clearCart" type="reset">
            <span>Очистить корзину</span>
          </button>
        </div>
        <div class="cart-popup__content">
          <CardPopup
            v-for="item in cartItemsWithDetails"
            :key="item.id"
            :item="item"
            @remove="removeItem"
          />
        </div>
        <div class="cart-popup__bottom">
          <div class="cart-popup__total">
            <p class="cart-popup__total-title">Итого к оплате</p>
            <span class="cart-popup__total-sum">{{ totalPrice.toLocaleString('ru-RU') }} ₽</span>
          </div>
          <RouterLink to="/cart" @click="closePopup" class="cart-popup__link">
            <base-button>
              <span>Перейти в корзину</span>
            </base-button>
          </RouterLink>
        </div>
      </div>
      <!-- </div> -->
    </section>
  </transition>
</template>

<script>
import { useCartStore } from '@/shared/stores/cart.js'
import { useCatalogStore } from '@/shared/stores/catalog.js'
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import CardPopup from '@/entities/cart/CardPopup.vue'

export default {
  name: 'CartPopup',
  components: {
    CardPopup,
  },
  props: {
    isOpen: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      cartStore: useCartStore(),
      authStore: useAuthStore(),
      catalogStore: useCatalogStore(),
      popupStore: usePopupStore(),
    }
  },
  computed: {
    cartItemsWithDetails() {
      // console.log(this.cartStore.cartItems)
      return this.cartStore.cartItems.map((item) => ({
        id: item.id,
        quantity: item.quantity,
        product: this.catalogStore.getProductById(item.id) || {},
      }))
    },
    totalPrice() {
      return this.cartItemsWithDetails.reduce((total, item) => {
        // console.log(item.product.price)
        // console.log(total)
        // console.log(item.quantity)
        return total + (item.product.price || 0) * item.quantity
      }, 0)
    },
  },
  watch: {
    cartItemsWithDetails(newValue) {
      if (newValue.length === 0) {
        // this.closePopup()
        if (this.popupStore.activePopup === 'CartPopup') {
          this.popupStore.hidePopup()
        }
      }
    },
  },
  methods: {
    closePopup() {
      this.popupStore.hidePopup()
    },
    clearCart() {
      this.cartStore.clearCart()
      this.closePopup()
    },
    async removeItem(productId) {
      try {
        await this.cartStore.removeFromCart(productId, 'remove')
        if (this.cartStore.cartItemsCount === 0) {
          this.closePopup()
        }
      } catch (error) {
        console.error('Error removing item from cart:', error)
        // Можно добавить уведомление для пользователя
      }
    },
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.cart-popup {
  margin-left: auto;
  width: fit-content;
  height: calc(100vh - 130px);
  flex-grow: 1;
  position: relative;
  z-index: 103;
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;

  @include tablet {
    height: 60vh;
  }

  @media screen and (max-width: 720px) {
    position: fixed;
    top: 86px;
    left: 50%;
    z-index: 200;
    transform: translateX(-50%);
  }

  &__body {
    width: 35vw;
    height: 100%;
    padding: 32px 40px 28px 24px;
    background-color: var(--white);
    border-radius: 10px 0 0 10px;
    display: flex;
    flex-direction: column;
    gap: 20px;

    @include laptop-bottom {
      width: 45vw;
      padding: 20px 24px 14px 14px;
    }

    @include tablet-bottom {
      width: 50vw;
    }

    @media screen and (max-width: 720px) {
      width: calc(100vw - 40px);
      max-width: 520px;
      border-radius: 10px;
    }
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 8px;
  }

  &__title {
    font-weight: 600;
    @include fluid-text(24, 12);
    line-height: 110%;
  }

  &__btn-clear {
    @include fluid-text(16, 10);
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-skip-ink: none;
    text-align: right;
    background-color: transparent;
    border: none;

    span {
      color: var(--blue);
    }
  }

  &__content {
    max-height: 65%;
    // margin-right: 12px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .popup-card__text {
    @include fluid-text(16, 10);
  }

  .popup-card__price {
    @include fluid-text(14, 12);
  }

  .popup-card__img {
    @include tablet {
      width: 60px;
      height: 60px;
    }
  }

  &__bottom {
    margin-top: auto;
    padding-top: 24px;
    border-top: 1px solid var(--grey-100);
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  &__total {
    display: flex;
    justify-content: space-between;
  }

  &__total-title {
    font-weight: 600;
    @include fluid-text(16, 10);
    color: var(--grey-200);
  }

  &__total-sum {
    font-weight: 600;
    @include fluid-text(16, 10);
  }

  &__link {
    width: 100%;
    text-decoration: none;

    .base-button {
      width: 100%;
    }
  }
}

.cart-enter-from,
.cart-leave-to {
  opacity: 0;
}
.cart-enter-active,
.cart-leave-active {
  transition: 0.3s ease;
}
.cart-enter-to,
.cart-leave-from {
  opacity: 1;
}

.cart-enter-from .cart-popup__body {
  transform: translateX(100%);
}
.cart-enter-active .cart-popup__body,
.cart-leave-active.cart-popup__body {
  transition: 0.7s ease;
}
.cart-enter-to .cart-popup__body {
  transform: translateX(0);
}
</style>
