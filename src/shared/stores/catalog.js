import { defineStore } from 'pinia'
import productsData from '@/assets/data/catalog.json'
import api from '@/api' // Импорт API для запросов
import { toSlug } from '../config/categoryNames'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    products: [],
    categories: [], // Добавляем отдельное состояние для категорий
    isLoading: false, // Добавляем в state для глобального лоадинга
    newProducts: [],
  }),
  actions: {
    async loadProducts() {
      this.isLoading = true
      try {
        const response = await api.get('/api/products')
        this.products = Array.isArray(response.data.products) ? response.data.products : []
        // console.log(response.data.products)
        if (this.products.length === 0) {
          console.warn('Server returned empty products, using mock data')
          this.products = productsData
        }
      } catch (error) {
        console.error('Ошибка загрузки продуктов:', error)
        this.products = productsData // Fallback на мок-данные
      } finally {
        this.isLoading = false
      }
    },
    async loadNewProducts() {
      try {
        const response = await api.get('/api/products', {
          params: { sortBy: 'created_at', limit: 12 },
        })
        this.newProducts = response.data
        // console.log(this.newProducts)
      } catch (error) {
        console.error('Error loading new products:', error)
        this.newProducts = []
      }
    },
    async loadCategories() {
      this.isLoading = true
      try {
        const response = await api.get('/api/categories')
        const rawCategories = Array.isArray(response.data) ? response.data : []
        // console.log('[CatalogStore] Categories loaded:', response.data)
        this.categories =
          rawCategories.length > 0
            ? rawCategories.map((category) => ({
                ...category,
                slug: toSlug(category.name), // добавляем slug
              }))
            : [...new Set(productsData.map((product) => product.category))]
        // console.warn('Server returned empty categories, using mock data')
        // console.log(this.categories)
      } catch (error) {
        console.error('[CatalogStore] Ошибка загрузки категорий:', error)
        // Fallback на локальные категории из products
        this.categories = [...new Set(productsData.map((product) => product.category))]
      } finally {
        this.isLoading = false
      }
    },
    async loadSortedProducts(sortType) {
      this.isLoading = true
      let params = {}
      switch (sortType) {
        case 'cheap-first':
          params = { sortBy: 'price', sortOrder: 'ASC' }
          break
        case 'expensive-first':
          params = { sortBy: 'price', sortOrder: 'DESC' }
          break
        case 'bestsellers':
          params = {}
          break
        default:
          params = {}
      }
      try {
        const response = await api.get('/api/products', { params })
        this.products = response.data.products
        // console.log(this.products)
      } catch (error) {
        console.error('Error loading sorted products:', error)
        this.products = []
      } finally {
        this.isLoading = false
      }
    },
    async loadFilteredProducts(filters) {
      this.isLoading = true
      const params = {}
      // console.log(filters)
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
      // params.page = filters.page || 1
      // params.limit = filters.limit || 3

      // console.log(params)
      try {
        const response = await api.get('/api/products', { params })
        this.products = response.data.products || []
        // this.totalItems = response.data.total || this.products.length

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
      // console.log(state.newProducts)
      return state.newProducts
    },
    getSubcategoriesByCategory: (state) => (category) => {
      return [
        ...new Set(
          state.products
            .filter((product) => product.category === category)
            .map((product) => product.subcategory)
            .filter((subcategory) => subcategory),
        ),
      ]
    },
    // Товары по категории
    getProductsByCategory: (state) => (category) => {
      return state.products.filter((product) => product.categoryId === category)
    },
    // Товары по категории и подкатегории
    getProductsByCategoryAndSubcategory: (state) => (category, subcategory) => {
      return state.products.filter(
        (product) => product.categoryId === category && product.subcategory === subcategory,
      )
    },
  },
})
