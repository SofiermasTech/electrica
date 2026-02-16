<script setup>
import BreadcrumbsList from '@widgets/intro-pages/BreadcrumbsList.vue'
import { useCatalogStore } from '@/shared/stores/catalog'
import { imagesIntro } from '@/shared/config/categoryNames.js'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ name: 'IntroPages' })

defineProps({
  title: {
    type: String,
    default: '',
  },
  subtitleCat: {
    type: String,
    default: '',
  },
  item: {
    type: Object,
    default: null,
  },
})

const catalogStore = useCatalogStore()
const route = useRoute()

const currentRouteTitle = computed(() => {
  const lastRoute = route.matched[route.matched.length - 1]
  if (!lastRoute || !lastRoute.meta.breadcrumb) {
    return ''
  }

  return typeof lastRoute.meta.breadcrumb === 'function'
    ? lastRoute.meta.breadcrumb(route)
    : lastRoute.meta.breadcrumb
})

const isCatalogPage = computed(() => route.path.startsWith('/catalog'))

const isPromoItemPage = computed(() => {
  return route.path.startsWith('/promo') && !route.path.endsWith('/promo')
})

const currentCategorySlug = computed(() => route.params.category || null)

const currentCategory = computed(() => {
  if (!currentCategorySlug.value) return null
  return catalogStore.getCategories.find((cat) => cat.slug === currentCategorySlug.value) || null
})

const currentCategoryImage = computed(() => {
  if (!currentCategory.value) return null
  const imageObj = imagesIntro.find((img) => img.categoryID === currentCategory.value.id)
  return imageObj ? imageObj.img : null
})
</script>

<template>
  <div class="container">
    <div
      class="intro-pages"
      :class="{ 'catalog-intro': isCatalogPage, 'promo-intro': isPromoItemPage }"
    >
      <BreadcrumbsList />
      <div class="intro-pages__text">
        <h2 class="intro-pages__title">{{ title || currentRouteTitle }}</h2>
        <p v-if="isCatalogPage" class="intro-pages__subtitle">
          {{ subtitleCat || '' }}
        </p>
      </div>
      <div v-if="isCatalogPage" class="intro-pages__img">
        <img v-if="currentCategoryImage" :src="currentCategoryImage" :alt="currentCategory?.name" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/utils' as *;

.intro-pages {
  height: clamp(160px, 20vw, 300px);
  margin-top: 12px;
  background-image: radial-gradient(
    160.58% 121.28% at 84.47% 95.14%,
    #e3eff9 2.49%,
    #fafdff 41.49%,
    #e7f1fb 93.71%
  );
  border-radius: var(--br-block);
  display: grid;
  grid-template-columns: 2fr 1.3fr;
  grid-template-areas:
    'bread img'
    'text img';
  position: relative;

  @include tablet {
    grid-template-columns: 2fr 1fr;
  }

  &.promo-intro {
    @include mobile {
      height: fit-content;
    }
  }

  @include mobile {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    gap: 20px;
    padding-bottom: 20px;
  }

  &.catalog-intro {
    height: clamp(160px, 19vw, 320px);

    @include mobile {
      height: 300px;
      padding: 0;
    }
  }

  .breadcrumb {
    grid-area: bread;
    padding: clamp(20px, 2.2vw, 44px) clamp(20px, 2vw, 36px) 8px;
  }

  &__text {
    padding: 8px clamp(20px, 2vw, 36px) clamp(20px, 2vw, 36px);
    grid-area: text;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 16px;

    @include tablet {
      gap: 12px;
    }

    @include mobile {
      padding-block: 0;
    }
  }

  &__title {
    max-width: 90%;
    font-weight: 500;
    @include fluid-text(60, 20);
    line-height: 110%;
    letter-spacing: -0.04em;
    color: var(--blue);

    @include mobile {
      max-width: 94%;
    }
  }

  &__subtitle {
    max-width: 60%;
    @include fluid-text(16, 10);

    @include mobile {
      max-width: 80%;
    }
  }

  &__img {
    position: relative;
    grid-area: img;
    overflow: hidden;

    @include mobile {
      width: 100%;
      height: 150px;
      align-self: flex-end;
    }

    img {
      position: absolute;
      right: -5%;
      top: 7%;
      max-width: 130%;
      width: 105%;

      @include desktop {
        top: 10%;
      }

      @include mobile {
        max-width: 300px;
        height: 100%;
        right: 0;
      }
    }
  }

  .timer {
    @include mobile {
      position: static;
      margin-left: 20px;
    }
  }
}
</style>
