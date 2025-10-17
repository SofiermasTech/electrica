<template>
  <BaseCatalogPage
    :title="activeCategoryName"
    subtitle="Категории:"
    :products="products"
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
        // const categories = this.catalogStore.getCategories
        // console.log(this.categories)
        // console.log(this.category)
        const category = this.categories.find((c) => c.slug === this.category)
        // console.log(category.name)
        return category.name || 'Выбранная категория'
      }
      return 'Каталог'
    },
    products() {
      const catalogStore = useCatalogStore()
      if (this.category) {
        const category = this.categories.find((c) => c.slug === this.category)
        console.log(catalogStore.getProductsByCategory(category.id))
        return catalogStore.getProductsByCategory(category.id)
      }
      // console.log(catalogStore.getProducts)
      return catalogStore.getProducts
    },
  },
  watch: {
    viewMode(newValue) {
      localStorage.setItem('viewMode', newValue)
    },
  },
  methods: {
    handleToggleFavorite(product) {
      this.$emit('toggle-favorite', product)
    },
  },
  mounted() {
    this.catalogStore = useCatalogStore()
    this.catalogStore.loadProducts()
  },
}
</script>

<style lang="scss"></style>
