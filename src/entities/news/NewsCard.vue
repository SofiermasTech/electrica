<script setup>
import { IMAGE_BASE_URL } from '@/api'
import { computed } from 'vue'

defineOptions({ name: 'NewsCard' })

const props = defineProps({
  news: {
    type: Object,
    required: true,
  },
  isFirst: {
    type: Boolean,
    default: false,
  },
})

const imageUrl = computed(() => {
  if (!props.news.images || props.news.length === 0) return ''
  return `${IMAGE_BASE_URL}${props.news.images[0]}`
})

function formatDate(date) {
  return new Date(date).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  })
}
</script>

<template>
  <article class="news-card">
    <h3 class="news-card__title">{{ props.news.title }}</h3>
    <div class="news-card__text-wrapper">
      <div class="news-card__text" v-html="props.news.content"></div>
    </div>
    <div class="news-card__bottom">
      <p class="news-card__bottom-date">{{ formatDate(props.news.createdAt) }}</p>
      <RouterLink class="news-card__bottom-link" :to="`/news/${props.news.id}`"
        >Читать статью</RouterLink
      >
    </div>
    <div class="news-card__img" v-if="isFirst">
      <img :src="imageUrl" alt="" loading="lazy" width="342" height="300" />
    </div>
  </article>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.news-card {
  padding: clamp(20px, 1.5vw, 32px);
  background-color: var(--blue-0);
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  &:first-child {
    grid-column: span 2;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      'title img'
      'subtitle img'
      'bottom bottom';
    gap: 24px;

    .news-card__bottom {
      grid-column: span 2;

      @include mobile {
        grid-column: span 1;
      }
    }

    @include mobile {
      grid-column: span 1;
      grid-row: span 2;
      grid-template-columns: 1fr;
      grid-template-rows: auto auto clamp(210px, 55vw, 250px) auto;
      grid-template-areas:
        'title'
        'subtitle'
        'img'
        'bottom';
      gap: 20px;
    }
  }

  &__title {
    grid-area: title;
    font-weight: 500;
    @include fluid-text(32, 16);
    line-height: 110%;
    letter-spacing: -0.04em;
  }

  &__text-wrapper {
    grid-area: subtitle;

    @include mobile {
      flex-grow: 1;
    }
  }

  &__text {
    @include fluid-text(16, 10);
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  &__bottom {
    grid-area: bottom;
    margin-top: auto;
    display: flex;
    justify-content: space-between;
    gap: 8px;
  }

  &__bottom-date {
    @include fluid-text(16, 10);
    color: var(--grey-200);
  }

  &__bottom-link {
    @include fluid-text(16, 10);
    text-decoration: underline;
    text-underline-offset: 4px;
    text-align: right;
    color: var(--blue);
  }

  &__img {
    grid-area: img;
    grid-row: span 2;
    width: 100%;

    @include mobile {
      grid-row: span 1;
      height: 100%;
    }

    img {
      width: 100%;
      height: 100%;
      border-radius: 14px;
      object-fit: cover;
      object-position: center;

      @include mobile {
        max-height: clamp(210px, 55vw, 250px);
        max-width: clamp(315px, 88vw, 560px);
      }
    }
  }
}
</style>
