import router from '@/shared/routers/index.js'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from '@/app/App.vue'
import components from '@/shared/ui'
import { useCatalogStore } from '@/shared/stores/catalog.js'
import { useFavoritesStore } from '@/shared/stores/favorites.js'
import { useCartStore } from '@/shared/stores/cart.js'
import { useAuthStore } from '@/shared/stores/auth.js'
import { createYmaps } from 'vue-yandex-maps'
import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import { VSkeletonLoader } from 'vuetify/components'
import '@/assets/styles/style.scss'
import '@/assets/styles/utils.scss'

const vuetify = createVuetify({
  components: {
    VSkeletonLoader,
  },
  theme: {
    defaultTheme: 'defaultTheme',
    themes: {
      defaultTheme: {
        colors: {
          background: '#FFFFFF',
        },
      },
    },
  },
})

const app = createApp(App)
const pinia = createPinia()

app.config.errorHandler = (err, instance, info) => {
  console.error('[Global Vue error handler]', err, info)
}

const apiKey = import.meta.env.VITE_MAP_KEY
if (!apiKey) {
  console.error('VITE_MAP_KEY не найден в переменных окружения!')
}

app.use(pinia)
app.use(router)
app.use(vuetify)
app.use(
  createYmaps({
    apikey: apiKey,
  }),
)

components.forEach((component) => {
  app.component(component.name, component)
})

async function initializeApp() {
  try {
    const authStore = useAuthStore()
    await authStore.initializeAuth()

    const catalogStore = useCatalogStore()
    // await catalogStore.loadProducts()
    await catalogStore.loadCategories()

    const favoritesStore = useFavoritesStore()
    await favoritesStore.fetchFavorites()

    const cartStore = useCartStore()
    await cartStore.loadCart()

    app.mount('#app')
  } catch (error) {
    console.error('Failed to initialize app:', error)
  }
}

initializeApp()
