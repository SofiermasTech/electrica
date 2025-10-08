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
        // console.log(catalogStore.getProductsByCategory(category.id))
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

<style lang="scss">
// .catalog {
//   margin-bottom: var(--section-offset);
//   display: grid;
//   grid-template-columns: 350px 1fr;
//   row-gap: 20px;
//   column-gap: 32px;
//   grid-template-areas:
//     'intro intro'
//     'cat cat'
//     'filters sort'
//     'filters cards';

//   &__intro {
//     grid-area: intro;
//     margin-bottom: 40px;
//   }
//   &__categories {
//     grid-area: cat;
//     display: flex;
//     align-items: center;
//     gap: 32px;
//   }

//   &__categories-title {
//     font-weight: 500;
//     font-size: 16px;
//     color: var(--grey-200);
//   }

//   &__categories-list {
//     display: flex;
//     gap: 16px;
//     align-items: center;
//   }

//   &__categories-item {
//     .base-button {
//       background-color: var(--blue-100);
//       color: var(--black);
//       text-decoration: none;
//     }

//     &.active {
//       .base-button {
//         background-color: var(--blue);
//         color: var(--white);
//       }
//     }
//   }

//   &__filters {
//     grid-area: filters;
//   }

//   &__sort {
//     max-height: 60px;
//     height: fit-content;
//     border: 1px solid var(--blue-100);
//     border-radius: 12px;
//     padding-block: 8px;
//     padding-inline: 24px 16px;
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     gap: 12px;
//   }

//   &__cards {
//     display: grid;
//     grid-template-columns: repeat(3, 1fr);
//     gap: 8px;

//     &.horizontal {
//       grid-template-columns: 1fr;
//     }
//   }
// }
</style>
