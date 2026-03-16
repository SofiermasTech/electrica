import { defineStore } from 'pinia'
import api from '@/api'
import { useAuthStore } from './auth.js'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    favorites: [],
    isLoading: false,
  }),
  getters: {
    isFavorite: (state) => (productId) => {
      // console.log(state.favorites)
      return (
        Array.isArray(state.favorites) &&
        state.favorites.some((product) => product.product_id === productId)
      )
    },
    favoritesCount: (state) => {
      return Array.isArray(state.favorites) ? state.favorites.length : 0
    },
  },
  actions: {
    async fetchFavorites() {
      const token = localStorage.getItem('authToken')
      if (!token) {
        this.favorites = []
        return
      }

      this.isLoading = true

      try {
        const response = await api.get('api/favourite-product')
        // console.log('Favorites response:', response)
        this.favorites = Array.isArray(response.data) ? response.data : []
      } catch (error) {
        console.error('Ошибка загрузки избранного:', error)
        this.favorites = []
      } finally {
        this.isLoading = false
      }
    },

    async addToFavorites(productId) {
      const authStore = useAuthStore()
      if (!authStore.isLoggedIn) {
        throw new Error('Авторизуйтесь для добавления в избранное')
      }
      if (!this.isFavorite(productId)) {
        try {
          // console.log(productId)
          await api.post('api/favourite-product', { productId })
          await this.fetchFavorites()
        } catch (error) {
          console.error('Ошибка добавления в избранное:', error)
          throw new Error('Не удалось добавить в избранное')
        }
      }
    },

    async removeFromFavorites(productId) {
      const previousFavorites = [...this.favorites]
      this.favorites = this.favorites.filter((item) => item.product_id !== productId)

      try {
        // console.log(productId)
        await api.delete('api/favourite-product', { data: { productId } })
      } catch (error) {
        this.favorites = previousFavorites
        console.error('Ошибка удаления из избранного:', error)
        throw new Error('Не удалось удалить из избранного')
      }
    },
    async toggleFavorite(productId) {
      const authStore = useAuthStore()
      if (!authStore.isLoggedIn) {
        throw new Error('Авторизуйтесь для добавления в избранное')
      }
      if (this.isFavorite(productId)) {
        await this.removeFromFavorites(productId)
      } else {
        await this.addToFavorites(productId)
      }
    },
    clearFavorites() {
      this.favorites = []
    },
  },
})
