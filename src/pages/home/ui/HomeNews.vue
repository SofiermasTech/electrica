<script setup>
import { useNewsStore } from '@/shared/stores/news.js'
import NewsCard from '@/entities/news/NewsCard.vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'HomeNews' })

const newsStore = useNewsStore()

const is800px = ref(window.matchMedia('(max-width: 800px)').matches)
const is600px = ref(window.matchMedia('(max-width: 600px)').matches)
const media800 = ref(null)
const media600 = ref(null)

const latestNews = computed(() => {
  let limit = 3

  if (is600px.value) {
    limit = 3
  } else if (is800px.value) {
    limit = 2
  }

  return newsStore.getLatestNews.slice(0, limit)
})

function updateMediaQueries() {
  is800px.value = media800.value.matches
  is600px.value = media600.value.matches
}

onMounted(() => {
  if (!newsStore.news.length) {
    newsStore.loadNews()
  }

  media800.value = window.matchMedia('(max-width: 800px)')
  media600.value = window.matchMedia('(max-width: 600px)')
  updateMediaQueries()

  media800.value.addEventListener('change', updateMediaQueries)
  media600.value.addEventListener('change', updateMediaQueries)
})

onBeforeUnmount(() => {
  media800.value.removeEventListener('change', updateMediaQueries)
  media600.value.removeEventListener('change', updateMediaQueries)
})
</script>

<template>
  <section class="news container">
    <div class="news__top">
      <h2 class="news__top-title h2">Блог</h2>
      <RouterLink to="/news" class="news__top-link base-button">Все новости</RouterLink>
    </div>
    <div class="news__cards">
      <NewsCard
        v-for="(news, index) in latestNews"
        :key="news.id"
        :news="news"
        :is-first="is600px ? true : index === 0"
      />
    </div>
  </section>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.news {
  margin-bottom: 56px;

  &__top {
    margin-bottom: 36px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    @include tablet-bottom {
      padding-inline: var(--container-padding-y);
    }
  }

  &__top-link {
    &.base-button {
      background-color: var(--grey-100);
      color: var(--black);
      text-decoration: none;
    }
  }

  &__cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;

    @include laptop-bottom {
      gap: 8px;
    }
    @include tablet-bottom {
      grid-template-columns: repeat(3, 1fr);

      padding-inline: 20px;
    }

    @include mobile {
      display: flex;
      width: 100%;
      -ms-scroll-chaining: auto;
      overscroll-behavior: auto;
      -webkit-scroll-snap-type: x mandatory;
      -ms-scroll-snap-type: x mandatory;
      scroll-snap-type: x mandatory;
      overflow-x: scroll;
      -ms-overflow-style: none;
      scrollbar-width: none;

      .news-card {
        flex-shrink: 0;
        gap: 20px;
        width: min(70vw, 280px);

        &__bottom {
          order: 1;
        }
      }

      .news-card:first-child {
        display: flex;
        flex-direction: column;
      }
    }
  }

  &.container {
    @include tablet-bottom {
      max-width: 100%;
      padding-inline: 0;
    }
  }
}
</style>
