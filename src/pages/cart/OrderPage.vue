<script setup>
import BaseCartPage from '@/shared/templates/BaseCartPage.vue'
import OrderForm from '@/features/order-form/OrderForm.vue'
import { useOrderStore } from '@/shared/stores/order'
import { useAuthStore } from '@/shared/stores/auth'
import { usePopupStore } from '@/shared/stores/popup.js'
import { useCartStore } from '@/shared/stores/cart.js'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'

defineOptions({ name: 'OrderPage' })

const popupStore = usePopupStore()
const cartStore = useCartStore()
const orderStore = useOrderStore()
const authStore = useAuthStore()
const router = useRouter()

async function onSubmitSuccess(orderData) {
  try {
    if (!authStore.isLoggedIn) {
      console.warn('Пользователь не авторизован, заказ не сохранён')
       return
    }
    await orderStore.createOrder(orderData)
    openSuccessPopup()
  } catch (error) {
    console.error('Ошибка при создании заказа:', error)
  }
}

function openSuccessPopup() {
  popupStore.showPopup('BaseSuccessPopup', {
    isVisible: true,
    title: POPUP_TEXTS.success.title,
    subtitle: POPUP_TEXTS.success.subtitle,
  })
}

onMounted(() => {
  //  Перенаправление, если корзина пуста
  if (!cartStore.cartItems.length) {
    router.push({ name: 'HomePage' })
    return
  }
})
</script>

<template>
  <BaseCartPage title="Оформление заказа" theme="order">
    <template #content>
      <OrderForm @submit-success="onSubmitSuccess" />
    </template>
  </BaseCartPage>
</template>

<style lang="scss"></style>
