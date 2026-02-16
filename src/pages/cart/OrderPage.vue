<template>
  <BaseCartPage title="Оформление заказа" theme="order">
    <template #content>
      <OrderForm @submit-success="onSubmitSuccess" />
    </template>
  </BaseCartPage>
</template>

<script>
import BaseCartPage from '@/shared/templates/BaseCartPage.vue'
import OrderForm from '@/features/order-form/OrderForm.vue'
import { useOrderStore } from '@/shared/stores/order'
import { useAuthStore } from '@/shared/stores/auth'
import { usePopupStore } from '@/shared/stores/popup.js'
import { useCartStore } from '@/shared/stores/cart.js'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'

export default {
  name: 'OrderPage',
  components: {
    BaseCartPage,
    OrderForm,
  },
  data() {
    return {
      popupStore: usePopupStore(),
      cartStore: useCartStore(),
    }
  },
  methods: {
    async onSubmitSuccess(orderData) {
      // console.log('OrderPage: Получено submit-success', orderData)
      const orderStore = useOrderStore()
      const authStore = useAuthStore()

      try {
        if (!authStore.isLoggedIn) {
          console.warn('Пользователь не авторизован, заказ не сохранён')
          // this.showSuccess = true
          return
        }
        // console.log(orderData)
        await orderStore.createOrder(orderData)
        this.openSuccessPopup()
      } catch (error) {
        console.error('Ошибка при создании заказа:', error)
      }
    },
    openSuccessPopup() {
      this.popupStore.showPopup('BaseSuccessPopup', {
        isVisible: true,
        title: POPUP_TEXTS.success.title,
        subtitle: POPUP_TEXTS.success.subtitle,
        // redirectTo: this.$router.push('/'),
      })
    },
  },
  mounted() {
    //  Перенаправление, если корзина пуста
    if (!this.cartStore.cartItems.length) {
      this.$router.push({ name: 'HomePage' })
      return
    }
  },
}
</script>

<style lang="scss"></style>
