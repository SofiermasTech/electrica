import { defineStore } from 'pinia'
import api from '@/api'
import { useAuthStore } from './auth.js'
import { useCartStore } from './cart.js'
// import { usePopupStore } from '@/shared/stores/popup.js'

export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: [],
    isLoading: false,
    error: null,
  }),
  getters: {
    getOrders: (state) => state.orders,
    hasOrders: (state) => state.orders.length > 0,
    isOrdersLoading: (state) => state.isLoading,
    getOrderError: (state) => state.error,
  },

  actions: {
    async createOrder(orderData) {
      // const popupStore = usePopupStore()

      const cartStore = useCartStore()
      if (!cartStore.cartItems.length) {
        this.error = 'Корзина пуста'
        throw new Error(this.error)
      }

      try {
        this.isLoading = true
        this.error = null

        const order = {
          ...orderData,
          products: cartStore.cartItems.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),
        }

        const response = await api.post('api/order', order)
        await cartStore.clearCart()

        // popupStore.showPopup('BaseSuccessPopup', {
        //   isVisible: true,
        //   title: 'Заявка успешно оформлена!',
        //   subtitle: 'Наш менеджер свяжется с вами',
        //   // redirectTo: this.$router.push('/'),
        // })
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Ошибка при создании заказа'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    async fetchOrders() {
      const authStore = useAuthStore()
      if (!authStore.isLoggedIn) {
        this.orders = []
        return
      }

      try {
        this.isLoading = true
        this.error = null
        const response = await api.get('api/orders')
        this.orders = Array.isArray(response.data) ? response.data : []
        // console.log(this.orders)
      } catch (error) {
        this.error = error.response?.data?.message || 'Ошибка при загрузке заказов'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    clearOrders() {
      this.orders = []
    },
    clearError() {
      this.error = null
    },
  },
})
