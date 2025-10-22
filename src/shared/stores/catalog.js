import { defineStore } from 'pinia'
import api from '@/api'
import { toSlug } from '@/shared/config/categoryNames.js'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    products: [],
    categories: [],
    isLoading: false,
    newProducts: [],
    resetFilters: false,
  }),
  actions: {
    async loadProducts() {
      this.isLoading = true
      try {
        const response = await api.get('api/products', { params: { limit: 15 } })
        // console.log(response)
        this.products = response.data.products ? response.data.products : []
        // console.log(this.products)
      } catch (error) {
        console.error('Ошибка загрузки продуктов:', error)
      } finally {
        this.isLoading = false
      }
    },
    async loadNewProducts() {
      try {
        const response = await api.get('api/products', {
          params: { sortBy: 'created_at', limit: 16 },
        })
        // console.log(response.data.products)
        this.newProducts = response.data.products
        // console.log(this.newProducts)
      } catch (error) {
        console.error('Error loading new products:', error)
        this.newProducts = []
      }
    },
    async loadCategories() {
      this.isLoading = true
      try {
        const response = await api.get('api/categories')
        const rawCategories = Array.isArray(response.data) ? response.data : []
        // console.log('[CatalogStore] Categories loaded:', response.data)
        this.categories =
          rawCategories.length > 0
            ? rawCategories.map((category) => ({
                ...category,
                slug: toSlug(category.name),
              }))
            : []
        // console.log(this.categories)
      } catch (error) {
        console.error('[CatalogStore] Ошибка загрузки категорий:', error)
      } finally {
        this.isLoading = false
      }
    },
    async loadFilteredProducts({ sortBy, sortOrder, ...filters }) {
      this.isLoading = true
      const params = { ...filters }

      console.log(filters)
      //  Поиск
      if (filters.searchTerm) {
        params.searchTerm = filters.searchTerm
      }

      // Категории
      if (filters.categoryIds && filters.categoryIds.length > 0) {
        params['categoryIds[]'] = filters.categoryIds
      }
      // console.log(filters.categoryIds)
      // Бренды
      if (filters.brands && filters.brands.length > 0) {
        params.brands = filters.brands
        // console.log(filters.brands)
      }

      // Диапазон цен
      if (typeof filters.priceFrom === 'number' && filters.priceFrom >= 0) {
        params['priceFrom'] = filters.priceFrom
      }
      if (typeof filters.priceTo === 'number' && filters.priceTo > 0) {
        params['priceTo'] = filters.priceTo
      }

      // Динамические атрибуты
      if (filters.dynamicFilters) {
        Object.entries(filters.dynamicFilters).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            value.forEach((v) => {
              // теперь добавляем каждое значение отдельно
              if (!params[`dynamicFilters[${key}][]`]) {
                params[`dynamicFilters[${key}][]`] = []
              }
              params[`dynamicFilters[${key}][]`].push(v)
            })
          } else {
            params[`dynamicFilters[${key}]`] = value
          }
        })
      }

      if (sortBy) params.sortBy = sortBy
      if (sortOrder) params.sortOrder = sortOrder

      params.page = filters.page || 1
      params.limit = filters.limit || 15

      // console.log(params)
      try {
        const response = await api.get('api/products', { params })
        this.products = response.data.products || []

        // console.log(this.products)
        // console.log(this.totalItems)
      } catch (error) {
        console.error('Error loading filtered products:', error)
        this.products = []
        // this.totalItems = 0
      } finally {
        this.isLoading = false
      }
    },
    toggleFiltersReset() {
      this.resetFilters = !this.resetFilters
    },
  },
  getters: {
    getProducts(state) {
      // console.log(state.products)
      return state.products
    },
    getProductById: (state) => (id) => {
      return state.products.find((product) => product.id === id)
    },
    // Уникальные категории
    getCategories(state) {
      // console.log(state.categories)
      return state.categories
    },
    getNewProducts(state) {
      console.log(state.newProducts)
      return state.newProducts
    },
    // Товары по категории
    getProductsByCategory: (state) => (category) => {
      return state.products.filter((product) => product.categoryId === category)
    },
  },
})
