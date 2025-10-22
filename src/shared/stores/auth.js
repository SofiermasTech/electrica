import { defineStore } from 'pinia'
import api from '@/api'
import { useOrderStore } from './order'
import { useCartStore } from './cart'
import { useFavoritesStore } from './favorites'
import { DEFAULT_MESSAGES } from '@/shared/config/errorsMessages.js'

export const useAuthStore = defineStore('authStore', {
  state: () => ({
    user: null,
    token: null,
    refreshTokenValue: null,
    isAuthenticated: false,
    error: null,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token && state.isAuthenticated,
    getUser: (state) => state.user,
    getError: (state) => state.error,
  },

  actions: {
    initializeAuth() {
      const token = localStorage.getItem('authToken')
      const refreshToken = localStorage.getItem('refreshToken')
      const user = localStorage.getItem('authUser')
      if (token && user) {
        try {
          this.token = token
          this.refreshTokenValue = refreshToken
          this.user = JSON.parse(user)
          this.isAuthenticated = true

          this.fetchUser().catch((error) => {
            console.error('Failed to fetch user during initialization:', error)
          })
        } catch (error) {
          console.error('Error parsing authUser from localStorage:', error)
          this.logout()
        }
      }
    },

    async fetchUser() {
      try {
        // console.log('[authStore] Fetching user with token:', localStorage.getItem('authToken'))
        const response = await api.get('api/client')
        // console.log('[authStore] Fetch user response:', response.data)
        this.user = {
          id: response.data.id || null,
          firstName: response.data.firstName,
          lastName: response.data.lastName,
          email: response.data.email,
          phone: response.data.phone,
        }
        // console.log('[authStore] User updated:', this.user)
        localStorage.setItem('authUser', JSON.stringify(this.user))
        const orderStore = useOrderStore()
        const cartStore = useCartStore()
        const favoritesStore = useFavoritesStore()
        cartStore.setNewUser(false)
        await cartStore.loadCart()
        await cartStore.mergeAnonymousCart()
        await Promise.all([orderStore.fetchOrders(), favoritesStore.fetchFavorites()])
      } catch (error) {
        console.error('Ошибка загрузки пользователя:', error)
        throw error
      }
    },

    // Регистрация (создание нового клиента) /api/register POST
    async register(formData) {
      try {
        this.error = null
        const response = await api.post('api/register', {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        })
        console.log('[authStore] Registration response:', response.data)
        await this.login({ email: formData.email, password: formData.password })
        await this.sendConfirmationLink(this.email)
        // alert('Проверьте вашу почту для подтверждения регистрации')
        // console.log('[authStore] User set:', this.user)
      } catch (error) {
        const status = error.response?.status
        const serverMessage = error.response?.data?.message

        const userMessage = DEFAULT_MESSAGES[status] || serverMessage || 'Ошибка при регистрации'

        this.error = userMessage
        console.error('Registration error:', { status, serverMessage, error })
      }
    },

    // Авторизация: /token POST
    async login(formData) {
      try {
        this.error = null
        // console.log('[authStore] Sending login data:', formData)
        const response = await api.post('/token', {
          email: formData.email,
          password: formData.password,
        })
        console.log('[authStore] Login response:', response.ok)
        this.token = response.data.token
        this.refreshTokenValue = response.data.refresh_token
        this.saveTokenToStorage()

        await this.fetchUser()
        // console.log('[authStore] User set:', this.user)
        this.isAuthenticated = true

        return { success: true }
      } catch (error) {
        const status = error.response?.status
        const serverMessage = error.response?.data?.message

        const userMessage =
          DEFAULT_MESSAGES[status] || serverMessage || 'Произошла неизвестная ошибка'

        this.error = userMessage

        console.error('Login error:', { status, serverMessage, error })
        return { success: false, message: userMessage }
      }
    },

    logout() {
      this.user = null
      this.token = null
      this.refreshTokenValue = null
      this.isAuthenticated = false
      this.error = null
      this.clearTokenStorage()
      const orderStore = useOrderStore()
      const cartStore = useCartStore()
      const favoritesStore = useFavoritesStore()
      orderStore.clearOrders()
      cartStore.clearCart()
      favoritesStore.clearFavorites()
    },

    clearError() {
      this.error = null
    },

    async updatePassword({ oldPassword, newPassword }) {
      try {
        if (!oldPassword || !newPassword) {
          throw new Error('Старый и новый пароли обязательны')
        }
        // console.log('[authStore] Sending password update:', { oldPassword, newPassword })
        const response = await api.patch('api/client/change-password', {
          oldPassword,
          newPassword,
        })
        // console.log('[authStore] Password update response:', response.data)
        this.error = null
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || error.message || 'Ошибка при изменении пароля'
        console.error('Ошибка при изменении пароля:', this.error)
        throw this.error
      }
    },

    // Отправка ссылки для подтверждения email
    async sendConfirmationLink(newEmail = null) {
      try {
        const response = await api.post('api/client/send-confirmation-link', {
          newEmail,
        })
        // console.log('[authStore] sendConfirmationLink:', { newEmail })
        // console.log('[authStore] sendConfirmationLink:', response)
        // console.log('[authStore] sendConfirmationLink:', response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Ошибка при отправке ссылки'
        console.error('Ошибка при отправке ссылки:', this.error)
        throw error
      }
    },

    // Подтверждение email
    async confirmEmail(uuid) {
      if (!uuid || typeof uuid !== 'string') {
        throw new Error('Invalid UUID')
      }
      try {
        const response = await api.post('api/client/email-confirmation', {
          uuid,
        })
        console.log('[authStore] Email confirmed:', response.data)
        await this.fetchUser()
        // console.log('[authStore] Email confirmation response:', response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Ошибка при подтверждении email'
        console.error('Email confirmation error:', error)
        throw error
      }
    },

    // Запрос на восстановление пароля
    async restorePassword(email) {
      try {
        const response = await api.post('api/client/restore-password', {
          email,
        })
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Ошибка при запросе восстановления пароля'
        throw error
      }
    },

    // Установка нового пароля
    async setNewPassword({ uuid, password }) {
      try {
        const response = await api.patch('api/client/set-new-password', {
          uuid,
          password,
        })
        // console.log('[authStore] Set new password response:', response.data)

        window.location.href = '/'
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Ошибка при установке нового пароля'
        throw error
      }
    },

    // Обновление данных пользователя
    async updateUser(data) {
      try {
        const response = await api.patch('api/client', data)
        this.user = { ...this.user, ...response.data }
        localStorage.setItem('authUser', JSON.stringify(this.user))
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Ошибка при обновлении данных'
        throw error
      }
    },

    // Обновление токена
    async refreshToken() {
      const refreshToken = localStorage.getItem('refreshToken')
      // if (!refreshToken) throw new Error('Отсутствует refresh_token')
      try {
        const response = await api.post('/token/refresh', {
          refresh_token: refreshToken,
        })
        this.token = response.data.token
        this.refreshTokenValue = response.data.refresh_token
        this.saveTokenToStorage()
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Ошибка при обновлении токена'
        throw error
      }
    },
    saveTokenToStorage() {
      localStorage.setItem('authToken', this.token)
      localStorage.setItem('refreshToken', this.refreshToken)
    },
    clearTokenStorage() {
      localStorage.removeItem('authToken')
      localStorage.removeItem('refreshToken')
    },
  },
})
