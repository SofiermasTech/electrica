<script setup>
import { useNewsStore } from '@/shared/stores/news.js'
import NewsCard from '@/entities/news/NewsCard.vue'
import BaseEventPage from '@/shared/templates/BaseEventPage.vue'
import { computed, onMounted } from 'vue'

defineOptions({ name: 'NewsPage' })

const newsStore = useNewsStore()
const filters = [
  { value: 'all', label: 'Все' },
  { value: 'new', label: 'Новые' },
]

const allNews = computed(() => newsStore.getNews || [])
const filter = computed(() => newsStore.filter)
const getNewsArchive = computed(() => newsStore.getNewsArchive || [])

const filterCounts = computed(() => {
  const counts = {}
  filters.forEach((f) => {
    counts[f.value] = getNewsCount(f.value)
  })
  return counts
})

function setFilter(filter) {
  newsStore.setFilter(filter)
}

function getNewsCount(filter) {
  return newsStore.getNewsCount(filter)
}

onMounted(() => {
  if (!newsStore.news?.length) {
    newsStore.loadNews()
  }
})
</script>

<template>
  <BaseEventPage
    :items="allNews"
    :archive-items="getNewsArchive"
    :filter="filter"
    :filters="filters"
    title="Новости"
    archive-title="Архив"
    theme="news"
    @set-filter="setFilter"
    :counts="filterCounts"
  >
    <template #card-item="{ item, isFirst }">
      <NewsCard :news="item" :is-first="isFirst" />
    </template>
    <!-- <template #archive-card="{ item }">
      <NewsCard :news="item" :is-first="false" />
    </template> -->
  </BaseEventPage>
</template>

<style lang="scss"></style>
