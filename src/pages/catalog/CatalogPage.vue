<template>
  <BaseCatalogPage
    :title="activeCategoryName"
    :subtitleCat="activeCategorySubtitle"
    subtitle="Категории:"
    :products="products"
    v-model:totalItems="totalItemsValue"
    :categories="categories"
    :activeCategory="activeCategory"
    :category="category"
    @toggle-favorite="handleToggleFavorite"
  />
  <CallbackSection />
</template>

<script>
import { useCatalogStore } from '@/shared/stores/catalog'
import BaseCatalogPage from '@/shared/layouts/BaseCatalogPage.vue'
import CallbackSection from '@/widgets/callback-section/CallbackSection.vue'

export default {
  components: {
    BaseCatalogPage,
    CallbackSection,
  },
  props: {
    category: {
      type: String,
      default: null,
    },
    subcategory: {
      type: String,
      default: null,
    },
  },
  data() {
    return {
      catalogStore: useCatalogStore(),
      totalItemsValue: 0,
    }
  },
  computed: {
    categories() {
      const categories = this.catalogStore.getCategories
      return categories.map((category) => ({
        ...category,
        to: `/catalog/${category.slug}`,
      }))
    },
    activeCategory() {
      // console.log(this.category)
      const category = this.categories.find((c) => c.slug === this.category)
      return category.id || null
    },
    activeCategoryName() {
      if (this.category) {
        const category = this.categories.find((c) => c.slug === this.category)
        return category.name || 'Выбранная категория'
      }
      return 'Каталог'
    },
    activeCategorySubtitle() {
      if (this.category) {
        const category = this.categories.find((c) => c.slug === this.category)
        return category.subtitle || 'Выбранная категория'
      }
      return ''
    },
    products() {
      const catalogStore = useCatalogStore()
      if (this.category) {
        const category = this.categories.find((c) => c.slug === this.category)
        return catalogStore.getProductsByCategory(category.id)
      }
      return catalogStore.getProducts
    },
  },
  watch: {
    viewMode(newValue) {
      localStorage.setItem('viewMode', newValue)
    },
    category: {
      immediate: true,
      async handler(newSlug) {
        if (!newSlug) return

        const category = this.categories.find((c) => c.slug === newSlug)
        if (!category) return

        // ждём ответ сервера
        const total = await this.catalogStore.getCategoryTotal(category.id)
        this.totalItemsValue = total
        // console.log('Total items:', total)
      },
    },
  },
  methods: {
    handleToggleFavorite(product) {
      this.$emit('toggle-favorite', product)
    },
  },
}
</script>

<style lang="scss"></style>
