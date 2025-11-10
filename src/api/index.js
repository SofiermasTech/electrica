import axios from 'axios'
import { useAuthStore } from '@/shared/stores/auth.js'

let baseURL = import.meta.env.VITE_BASE_URL

if (baseURL === '/api') {
  baseURL = '/api'
} else if (!/^https?:\/\//i.test(baseURL)) {
  baseURL = `https://${baseURL}`
}

export const IMAGE_BASE_URL = baseURL || 'https://api.stage.provodok.shop'
const PUBLIC_ENDPOINTS = ['/token', '/token/refresh', '/client/restore-password']

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  validateStatus: (status) => status < 400,
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    const isPublicEndpoint = PUBLIC_ENDPOINTS.some((path) => config.url.includes(path))

    if (token && !isPublicEndpoint) {
      config.headers.Authorization = `Bearer ${token}`

      // if (import.meta.env.MODE === 'development') {
      //   console.log('Adding Authorization header:', config.headers.Authorization)
      // }
    }
    // else {
    //   console.log('No authToken or skipped for:', config.url)
    // }
    return config
  },
  (error) => {
    console.error('Interceptor error:', error)
    return Promise.reject(error)
  },
)

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalConfig = error.config
    console.error('API response error:', {
      url: error.config?.url,
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
    })

    if (
      error.response?.status === 401 &&
      !originalConfig._retry &&
      !originalConfig.url.includes('/token/refresh')
    ) {
      originalConfig._retry = true
      const authStore = useAuthStore()
      try {
        await authStore.refreshToken()
        return api(originalConfig)
      } catch (refreshError) {
        console.error('Refresh token failed:', refreshError)
        authStore.logout()
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  },
)

export default api
