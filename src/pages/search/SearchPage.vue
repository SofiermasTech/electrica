<template>
  <BaseCatalogPage
    :title="filteredSearchProducts.length > 0 ? 'Результат поиска' : 'Нет результатов по запросу'"
    subtitle="Найдено в категориях:"
    :products="searchProducts"
    :categories="categories"
    :activeCategory="activeCategory"
    :category="category"
    @toggle-favorite="handleToggleFavorite"
  />
  <CallbackSection v-if="filteredSearchProducts.length > 0" />
</template>

<script>
import { useCatalogStore } from '@/shared/stores/catalog'
import BaseCatalogPage from '@/shared/layouts/BaseCatalogPage.vue'
import CallbackSection from '@/widgets/callback-section/CallbackSection.vue'

export default {
  name: 'SearchPage',
  components: {
    BaseCatalogPage,
    CallbackSection,
  },
  props: {
    category: {
      type: [String, null],
      default: null,
    },
  },
  data() {
    return {
      catalogStore: useCatalogStore(),
      activeCategory: null,
      appliedFilters: {},
    }
  },
  computed: {
    searchQuery() {
      return decodeURIComponent(this.$route.query.query || '')
    },
    searchProducts() {
      const query = this.searchQuery.toLowerCase().trim()
      if (!query) return this.catalogStore?.getProducts || []
      return this.catalogStore.getProducts.filter((product) =>
        product.name.toLowerCase().includes(query),
      )
    },
    categories() {
      let products = this.searchProducts
      // console.log(this.searchProducts)
      const categoryIds = [...new Set(products.map((product) => product.categoryId))]
      const allCategories = this.catalogStore.getCategories || []
      const matchedCategories = allCategories.filter((cat) => categoryIds.includes(cat.id))
      // console.log(categoryIds)
      // console.log(matchedCategories)
      return matchedCategories.map((category) => ({
        ...category,
        to: `/search/${category.slug}?query=${encodeURIComponent(this.searchQuery)}`,
      }))
    },
    filteredSearchProducts() {
      let products = [...this.searchProducts]
      // console.log(products)
      // console.log(this.activeCategory)
      // console.log(this.category)
      if (this.activeCategory) {
        products = products.filter((product) => product.categoryId === this.activeCategory)
      }

      return products
    },
  },
  methods: {
    handleToggleFavorite(product) {
      this.$emit('toggle-favorite', product)
    },
    handleApplyFilters(filters) {
    this.appliedFilters = { ...filters }
  },

  },
  async created() {
    await this.catalogStore.loadProducts()
    if (this.category) {
      this.activeCategory = this.category
    }
  },
}
</script>

<style lang="scss"></style>
