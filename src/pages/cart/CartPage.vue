<script setup>
import CardPopup from '@/entities/cart/CardPopup.vue'
import { useCartStore } from '@/shared/stores/cart.js'
import { useCatalogStore } from '@/shared/stores/catalog.js'
import BaseCartPage from '@/shared/templates/BaseCartPage.vue'
import BaseTitleEmptyPage from '@/shared/ui/BaseTitleEmptyPage.vue'
import { computed } from 'vue'

defineOptions({ name: 'CartPage' })

const cartStore = useCartStore()
const catalogStore = useCatalogStore()

const cartItems = computed(() => cartStore.cartItems)

const cartItemsWithDetails = computed(() => {
  return cartStore.cartItems.map((item) => ({
    id: item.id,
    quantity: item.quantity,
    product: catalogStore.getProductById(item.id) || {},
  }))
})

async function removeItem(productId) {
  try {
    await cartStore.removeFromCart(productId)
  } catch (error) {
    console.error('Error removing item from cart:', error)
  }
}
</script>

<template>
  <BaseCartPage title="Корзина" theme="default">
    <template #cart-empty>
      <div v-if="cartItems.length === 0" class="cart__empty">
        <BaseTitleEmptyPage
          :title="'В корзине нет добавленных позиций'"
          :subtitle="'Перейдите в каталог, чтобы добавить товары в корзину'"
        />
        <div class="cart__empty-img">
          <img
            src="@/assets/images/empty-cart.png"
            alt=""
            width="452"
            height="454"
            loading="lazy"
          />
        </div>
      </div>
    </template>

    <template #content>
      <CardPopup
        v-for="item in cartItemsWithDetails"
        :key="item.id"
        :item="item"
        @remove="removeItem"
      />
    </template>
  </BaseCartPage>
</template>

<style lang="scss"></style>
