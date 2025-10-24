<template>
  <BaseCatalogPage
    :title="filteredSearchProducts.length > 0 ? 'Результат поиска' : 'Нет результатов по запросу'"
    subtitle="Найдено в категориях:"
    :products="searchProducts"
    v-model:totalItems="totalItemsValue"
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
      totalItemsValue: 0,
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
      const categoryIds = [...new Set(products.map((product) => product.categoryId))]
      const allCategories = this.catalogStore.getCategories || []
      const matchedCategories = allCategories.filter((cat) => categoryIds.includes(cat.id))

      return matchedCategories.map((category) => ({
        ...category,
        to: `/search/${category.slug}?query=${encodeURIComponent(this.searchQuery)}`,
      }))
    },
    filteredSearchProducts() {
      let products = [...this.searchProducts]
      if (this.activeCategory) {
        products = products.filter((product) => product.categoryId === this.activeCategory)
      }

      return products
    },
  },
  watch: {
    async searchQuery() {
      await this.updateSearchTotals()
    },
  },
  methods: {
    handleToggleFavorite(product) {
      this.$emit('toggle-favorite', product)
    },
     async updateSearchTotals() {
      const categoryIds = this.categories.map((c) => c.id)

      if (categoryIds.length === 0) {
        this.totalItemsValue = 0
        return
      }

      const total = await this.catalogStore.getCategoriesTotal(categoryIds)
      this.totalItemsValue = total
    },
  },
  async created() {
    if (this.category) {
      this.activeCategory = this.category
    }

    this.$nextTick(async () => {
      await this.updateSearchTotals()
    })
  },
}
</script>

<style lang="scss"></style>
