import { defineStore } from 'pinia'
import api from '@/api'
import { toSlug, categorySubtitle } from '@/shared/config/categoryNames.js'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    products: [],
    categories: [],
    maxPrice: null,
    isLoading: false,
    newProducts: [],
    bestProducts: [],
    isNewProductsLoading: false,
    isBestProductsLoading: false,
    resetFilters: false,
    categoryTotals: 0,
  }),
  actions: {
    async loadProducts() {
      this.isLoading = true
      try {
        const response = await api.get('api/products')
        this.products = response.data.products ? response.data.products : []
        // console.log(this.products)
      } catch (error) {
        console.error('Ошибка загрузки продуктов:', error)
      } finally {
        this.isLoading = false
      }
    },
    async loadNewProducts() {
      this.isNewProductsLoading = true
      try {
        const response = await api.get('api/products', {
          params: { sortBy: 'created_at', limit: 16 },
        })
        this.newProducts = response.data.products
      } catch (error) {
        console.error('Error loading new products:', error)
        this.newProducts = []
      } finally {
        this.isNewProductsLoading = false
      }
    },
    async loadBestProducts() {
      this.isBestProductsLoading = true
      try {
        const response = await api.get('api/products', {
          params: { isBestseller: true, limit: 16 },
        })
        this.bestProducts = response.data.products
      } catch (error) {
        console.error('Error loading bestseller products:', error)
        this.bestProducts = []
      } finally {
        this.isBestProductsLoading = false
      }
    },
    async loadCategories() {
      this.isLoading = true
      try {
        const response = await api.get('api/categories')
        const rawCategories = Array.isArray(response.data) ? response.data : []

        this.categories =
          rawCategories.length > 0
            ? rawCategories.map((category) => {
                const foundSubtitle = categorySubtitle.find((item) => item.name === category.name)

                return {
                  ...category,
                  slug: toSlug(category.name),
                  subtitle: foundSubtitle ? foundSubtitle.subtitle : '',
                }
              })
            : []
      } catch (error) {
        console.error('[CatalogStore] Ошибка загрузки категорий:', error)
      } finally {
        this.isLoading = false
      }
    },
    async getCategoryTotal(categoryId, filters = {}) {
      try {
        const params = {
          'categoryIds[]': categoryId,
          ...filters,
        }

        const response = await api.get('/api/products/total', { params })

        const maxPriceData = await this.getMaxPrice(categoryId)
        this.maxPrice = maxPriceData || ''

        return response.data.total || 0
      } catch (error) {
        console.error('Ошибка при получении общего количества товаров:', error)
        return 0
      }
    },
    async getCategoriesTotal(categoryIds = [], filters = {}) {
      try {
        const params = {
          ...filters,
        }

        if (Array.isArray(categoryIds) && categoryIds.length > 0) {
          categoryIds.forEach((id) => {
            params['categoryIds[]'] = params['categoryIds[]'] || []
            params['categoryIds[]'].push(id)
          })
        }

        const response = await api.get('/api/products/total', { params })

        return response.data.total || 0
      } catch (error) {
        console.error('Ошибка при получении общего количества товаров категорий:', error)
        return 0
      }
    },
    async getMaxPrice(categoryId) {
      const response = await api.get('/api/products/max-price', {
        params: {
          'categoryIds[]': categoryId,
        },
      })
      return response.data.maxPrice
    },
    async loadFilteredProducts({ sortBy, sortOrder, ...filters }) {
      this.isLoading = true
      const params = {}

      // category
      if (filters.categoryIds?.length) {
        params['categoryIds[]'] = filters.categoryIds
      }

      if (filters.searchTerm) {
        params.searchTerm = filters.searchTerm
      }
      // brands
      if (filters.brands?.length) {
        params['brands[]'] = filters.brands
      }

      // price
      if (typeof filters.priceFrom === 'number') {
        params.priceFrom = filters.priceFrom
      }

      if (typeof filters.priceTo === 'number') {
        params.priceTo = filters.priceTo
      }

      // dynamicFilters
      if (filters.dynamicFilters) {
        Object.entries(filters.dynamicFilters).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            params[`dynamicFilters[${key}][]`] = value
          } else {
            params[`dynamicFilters[${key}]`] = value
          }
        })
      }

      if (sortBy) params.sortBy = sortBy
      if (sortOrder) params.sortOrder = sortOrder

      if (filters.offset) {
        params.offset = filters.offset
      }
      params.limit = filters.limit || 15

      try {
        const response = await api.get('api/products', { params })
        this.products = response.data.products || []
      } catch (error) {
        console.error('Error loading filtered products:', error)
        this.products = []
      } finally {
        this.isLoading = false
      }
    },
    toggleFiltersReset() {
      this.resetFilters = !this.resetFilters
    },
    async fetchProductById(id) {
      const cached = this.products.find((p) => p.id === id)
      if (cached) return cached

      try {
        this.isLoading = true

        const response = await api.get(`api/products/${id}`)
        const product = response.data
        // console.log(product)
        this.products.push(product)
        return product
      } catch (error) {
        console.error('Error loading product:', error)
        return null
      } finally {
        this.isLoading = false
      }
    },
  },
  getters: {
    getProducts: (state) => state.products,
    getProductById: (state) => (id) => {
      return state.products.find((product) => product.id === id)
    },
    getCategories: (state) => state.categories,
    currentMaxPrice: (state) => state.maxPrice,
    getSectionProducts: (state) => (type) => {
      if (type === 'new') return state.newProducts
      if (type === 'isBestseller') return state.bestProducts
      return state.products
    },
    getProductsByCategory: (state) => (category) => {
      return state.products.filter((product) => product.categoryId === category)
    },
    isSectionLoading: (state) => (filterType) => {
      if (filterType === 'new') return state.isNewProductsLoading
      if (filterType === 'isBestseller') return state.isNewProductsLoading
      return state.isLoading
    },
  },
})
