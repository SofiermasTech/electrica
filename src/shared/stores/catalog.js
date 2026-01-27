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
    isNewProductsLoading: false,
    resetFilters: false,
    categoryTotals: 0,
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
      this.isNewProductsLoading = true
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
      } finally {
        this.isNewProductsLoading = false
      }
    },
    async loadSectionProducts(filterType) {
      if (filterType === 'new') {
        await this.loadNewProducts()
      } else {
        await this.loadProducts()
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
        // console.log(this.categories)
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
      const params = { ...filters }

      if (filters.searchTerm) {
        params.searchTerm = filters.searchTerm
      }

      if (filters.brands && filters.brands.length > 0) {
        params.brands = filters.brands
      }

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

      params.offset = filters.offset || 0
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
      try {
        this.isLoading = true

        const response = await api.get(`api/products/${id}`)
        const product = response.data
        // console.log(product)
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
    getNewProducts: (state) => state.newProducts,
    // isNewProductsLoading: (state) => state.isNewProductsLoading,
    getProductsByCategory: (state) => (category) => {
      return state.products.filter((product) => product.categoryId === category)
    },
    sectionProducts: (state) => (filterType) => {
      if (filterType === 'new') return state.newProducts
      return state.products.filter((p) => p[filterType])
    },
    isSectionLoading: (state) => (filterType) => {
      if (filterType === 'new') return state.isNewProductsLoading
      return state.isLoading
    },
  },
})
