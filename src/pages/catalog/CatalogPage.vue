<script setup>
import { useCatalogStore } from '@/shared/stores/catalog'
import BaseCatalogPage from '@/shared/templates/BaseCatalogPage.vue'
import CallbackSection from '@/widgets/callback-section/CallbackSection.vue'
import { computed, ref, watch } from 'vue'

const props = defineProps({
  category: {
    type: String,
    default: null,
  },
  subcategory: {
    type: String,
    default: null,
  },
})

const catalogStore = useCatalogStore()
const totalItemsValue = ref(0)
const emit = defineEmits(['toggle-favorite'])

const categories = computed(() => {
  const categories = catalogStore.getCategories
  return categories.map((category) => ({
    ...category,
    to: `/catalog/${category.slug}`,
  }))
})

const activeCategory = computed(() => {
  // console.log(this.category)
  const category = categories.value.find((c) => c.slug === props.category)
  return category.id || null
})

const activeCategoryName = computed(() => {
  if (props.category) {
    const category = categories.value.find((c) => c.slug === props.category)
    return category.name || 'Выбранная категория'
  }
  return 'Каталог'
})

const activeCategorySubtitle = computed(() => {
  if (props.category) {
    const category = categories.value.find((c) => c.slug === props.category)
    return category.subtitle || 'Выбранная категория'
  }
  return ''
})
const products = computed(() => {
  if (props.category) {
    const category = categories.value.find((c) => c.slug === props.category)
    return catalogStore.getProductsByCategory(category.id)
  }
  return catalogStore.getProducts
})

// watch(
//   viewMode,
//   (newValue) => {
//     localStorage.setItem('viewMode', newValue)
//   },
//   { immediate: true },
// )

watch(
  () => props.category,
  async (newSlug, oldSlug) => {
    if (newSlug === oldSlug) return

    if (!newSlug) return

    const category = categories.value.find((c) => c.slug === newSlug)
    if (!category) return

    // ждём ответ сервера
    const total = await catalogStore.getCategoryTotal(category.id)
    totalItemsValue.value = total
    // console.log('Total items:', total)
  },
  { immediate: true },
)

function handleToggleFavorite(product) {
  emit('toggle-favorite', product)
}
</script>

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

<style lang="scss"></style>
