import { defineStore } from 'pinia'
import api from '@/api'
import { useAuthStore } from './auth'

export const useCartStore = defineStore('cart', {
  state: () => ({
    cartItems: [],
    anonymousCart: [],
    isNewUser: false,
  }),
  getters: {
    cartItemsCount(state) {
      return Array.isArray(state.cartItems)
        ? state.cartItems.reduce((total, item) => total + item.quantity, 0)
        : 0
    },
  },
  actions: {
    setNewUser(isNew) {
      this.isNewUser = isNew
    },
    async loadCart() {
      const token = localStorage.getItem('authToken')

      if (token) {
        this.cartItems = []
        if (!this.isNewUser) {
          await this.fetchCart()
        }
      } else {
        const savedCart = localStorage.getItem('anonymousCart')
        if (savedCart) {
          try {
            const parsedItems = JSON.parse(savedCart)
            if (Array.isArray(parsedItems)) {
              this.anonymousCart = parsedItems
              this.cartItems = parsedItems
            } else {
              console.warn('Invalid cart data. Resetting.')
              this.anonymousCart = []
              this.cartItems = []
              this.saveAnonymousCart()
            }
          } catch (error) {
            console.error('Error loading anonymousCart:', error)
            this.anonymousCart = []
            this.cartItems = []
            this.saveAnonymousCart()
          }
        }
      }
    },

    saveAnonymousCart() {
      localStorage.setItem('anonymousCart', JSON.stringify(this.anonymousCart))
    },

    async fetchCart() {
      const token = localStorage.getItem('authToken')
      if (!token) return

      try {
        const response = await api.get('api/cart')

        this.cartItems = Array.isArray(response.data)
          ? response.data.map((item) => ({ id: item.product_id, quantity: item.quantity }))
          : []
      } catch (error) {
        console.error('Error fetching cart:', error)
        this.cartItems = []
      }
    },
    async addToCart(productId, quantity = 1) {
      const authStore = useAuthStore()
      const targetCart = authStore.isLoggedIn ? this.cartItems : this.anonymousCart
      const existingItem = targetCart.find((item) => item.id === productId)
      if (existingItem) {
        if (authStore.isLoggedIn) {
          try {
            await api.post('/api/cart', { productId: productId.toString() })
            await this.fetchCart()
          } catch (error) {
            console.error('Error updating cart quantity:', error)
            throw error
          }
        } else {
          existingItem.quantity += quantity
          this.cartItems = targetCart
          this.saveAnonymousCart()
        }
      } else {
        const newItem = { id: productId.toString(), quantity }
        targetCart.push(newItem)
        if (authStore.isLoggedIn) {
          this.cartItems = targetCart
          try {
            await api.post('/api/cart', { productId: productId.toString() })
            await this.fetchCart()
          } catch (error) {
            console.error('Error adding to cart:', error)
            throw error
          }
        } else {
          this.cartItems = targetCart
          this.saveAnonymousCart()
        }
      }
    },
    async removeFromCart(productId, action = 'remove') {
      const authStore = useAuthStore()
      if (authStore.isLoggedIn) {
        try {
          await api.delete('api/cart', { data: { productId: productId.toString(), action } })
          await this.fetchCart()
        } catch (error) {
          console.error('Error removing from cart:', error)
          throw error
        }
      } else {
        this.anonymousCart = this.anonymousCart.filter((item) => item.id !== productId)
        this.cartItems = this.anonymousCart
        this.saveAnonymousCart()
      }
    },
    async clearCart() {
      const authStore = useAuthStore()
      if (authStore.isLoggedIn) {
        try {
          for (const item of this.cartItems) {
            await api.delete('/api/cart', {
              data: { productId: item.id, action: 'remove' },
            })
          }
          await this.fetchCart()
        } catch (error) {
          console.error('Error clearing cart:', error)
          throw error
        }
      } else {
        this.anonymousCart = []
        this.cartItems = []
        this.saveAnonymousCart()
      }
    },
    async mergeAnonymousCart() {
      const token = localStorage.getItem('authToken')

      if (!token || !this.anonymousCart.length) return

      console.log('Merging anonymousCart:', this.anonymousCart)

      for (const item of this.anonymousCart) {
        for (let i = 0; i < item.quantity; i++) {
          await api.post('/api/cart', {
            productId: item.id,
          })
        }
      }

      this.anonymousCart = []
      this.saveAnonymousCart()

      await this.fetchCart()

      console.log('mergeAnonymousCart completed:', this.cartItems)
    },
  },
})
