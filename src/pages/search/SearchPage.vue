<script setup>
import { useCatalogStore } from '@/shared/stores/catalog'
import BaseCatalogPage from '@/shared/templates/BaseCatalogPage.vue'
import CallbackSection from '@/widgets/callback-section/CallbackSection.vue'
import { computed, onMounted, ref, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ name: 'SearchPage' })

const props = defineProps({
  category: {
    type: [String, null],
    default: null,
  },
})

const catalogStore = useCatalogStore()
const activeCategory = ref(null)
const totalItemsValue = ref(0)
const route = useRoute()
const emit = defineEmits(['toggle-favorite'])

const searchQuery = computed(() => decodeURIComponent(route.query.query || ''))

const searchProducts = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()
  if (!query) return catalogStore?.getProducts || []
  return catalogStore.getProducts.filter((product) => product.name.toLowerCase().includes(query))
})

const categories = computed(() => {
  let products = searchProducts.value
  const categoryIds = [...new Set(products.map((product) => product.categoryId))]
  const allCategories = catalogStore.getCategories || []
  const matchedCategories = allCategories.filter((cat) => categoryIds.includes(cat.id))

  return matchedCategories.map((category) => ({
    ...category,
    to: `/search/${category.slug}?query=${encodeURIComponent(searchQuery.value)}`,
  }))
})

const filteredSearchProducts = computed(() => {
  let products = [...searchProducts.value]
  if (activeCategory.value) {
    products = products.filter((product) => product.categoryId === activeCategory.value)
  }

  return products
})

watch(
  searchQuery,
  async (newQuery, oldQuery) => {
    if (newQuery !== oldQuery) {
      await updateSearchTotals()
    }
  },
  { immediate: true },
)

onMounted(async () => {
  if (props.category) {
    activeCategory.value = props.category
  }
  await nextTick()
  await updateSearchTotals()
})

function handleToggleFavorite(product) {
  emit('toggle-favorite', product)
}

async function updateSearchTotals() {
  const categoryIds = categories.value.map((c) => c.id)

  if (categoryIds.length === 0) {
    totalItemsValue.value = 0
    return
  }

  const total = await catalogStore.getCategoriesTotal(categoryIds)
  totalItemsValue.value = total
}
</script>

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

<style lang="scss"></style>
