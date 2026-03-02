<script setup>
import CatalogFilters from '@/features/catalog-filters/CatalogFilters.vue'
import CatalogSortPanel from '@/features/catalog-filters/CatalogSortPanel.vue'
import CatalogSortView from '@/features/catalog-filters/CatalogSortView.vue'
import ProductCard from '@/entities/product/ProductCard.vue'
import IntroPages from '@widgets/intro-pages/IntroPages.vue'
import BaseButtonFilters from '@/shared/ui/BaseButtonFilters.vue'
import FiltersPopup from '@/widgets/filters-popup/FiltersPopup.vue'
import { useCatalogStore } from '@/shared/stores/catalog.js'
import BasePagination from '../ui/BasePagination.vue'
import { VSkeletonLoader } from 'vuetify/components'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ name: 'BaseCatalogPage' })

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitleCat: {
    type: String,
    default: '',
  },
  subtitle: {
    type: String,
    required: true,
  },
  products: {
    type: Array,
    required: true,
  },
  totalItems: {
    type: Number,
    required: true,
  },
  categories: {
    type: Array,
    default: () => [],
  },
  activeCategory: {
    type: String,
    default: null,
  },
  showCategories: {
    type: Boolean,
    default: true,
  },
  category: {
    type: String,
    default: null,
  },
})

const route = useRoute()
const emit = defineEmits(['toggleFavorite', 'update:totalItems'])

const catalogStore = useCatalogStore()
const sortType = ref('bestsellers')
const appliedFilters = ref({})
const viewMode = ref(getInitialViewMode())
const windowWidth = ref(window.innerWidth)
const isPopupVisible = ref(false)
const perPage = ref(15)
const currentPage = ref(1)
const offset = ref(0)

const defaultFilters = {
  brands: [],
  dynamicFilters: {},
  priceFrom: null,
  priceTo: null,
}

const isLoading = computed(() => catalogStore.isLoading)
const showPagination = computed(() => props.totalItems > perPage.value)

watch(windowWidth, (newWidth) => {
  if (newWidth <= 600 && viewMode.value === 'horizontal') {
    viewMode.value = 'vertical'
  }
})

watch(
  viewMode,
  (newValue) => {
    localStorage.setItem('viewMode', newValue)
  },
  { immediate: true },
)

watch(
  () => route.params.category,
  async (newCategory, oldCategory) => {
    if (newCategory !== oldCategory) {
      // console.log(to.params.category)
      // console.log(from.params.category)
      appliedFilters.value = { ...defaultFilters }
      sortType.value = 'bestsellers'
      currentPage.value = 1

      await applyFiltersAndLoad()
    }
  },
)

function handleSortChange(newSortType) {
  sortType.value = newSortType
  currentPage.value = 1
  applyFiltersAndLoad()
}

async function handleApplyFilters(filters) {
  appliedFilters.value = { ...filters }
  currentPage.value = 1
  perPage.value = 15
  await applyFiltersAndLoad()
}

async function applyFiltersAndLoad(page = currentPage.value) {
  currentPage.value = page

  const categories = catalogStore.getCategories
  const currentCat = categories.find((c) => c.slug === props.category)

  let sortBy = null
  let sortOrder = null

  if (sortType.value === 'cheap-first') {
    sortBy = 'price'
    sortOrder = 'ASC'
  } else if (sortType.value === 'expensive-first') {
    sortBy = 'price'
    sortOrder = 'DESC'
  } else {
    sortBy = null
    sortOrder = null
  }

  offset.value = (currentPage.value - 1) * perPage.value

  try {
    await catalogStore.loadFilteredProducts({
      ...appliedFilters.value,
      searchTerm: route.query.search || null,
      categoryIds: currentCat ? [currentCat.id] : [],
      sortBy,
      sortOrder,
      offset: offset.value,
      limit: perPage.value,
    })

    let total

    if (currentCat) {
      // одна категория (каталог)
      total = await catalogStore.getCategoryTotal(currentCat.id, appliedFilters.value)
    } else {
      // несколько категорий (поиск)
      const categoryIds = categories.map((c) => c.id)
      total = await catalogStore.getCategoriesTotal(categoryIds, appliedFilters.value)
    }

    emit('update:totalItems', total)
  } catch (error) {
    console.error('Error loading products:', error)
  }
}

async function handlePageChange(page) {
  currentPage.value = page
  await applyFiltersAndLoad(page)

  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

function handleToggleFavorite(product) {
  emit('toggle-favorite', product)
}

function getInitialViewMode() {
  const isMobile = window.innerWidth <= 600
  const savedMode = localStorage.getItem('viewMode')
  return isMobile ? 'vertical' : savedMode || 'vertical'
}

function handleViewChange(mode) {
  if (windowWidth.value > 600) {
    viewMode.value = mode
    localStorage.setItem('viewMode', mode)
  }
}

function updateWindowWidth() {
  windowWidth.value = window.innerWidth
}

function openFilters() {
  isPopupVisible.value = true
}

function closePopup() {
  isPopupVisible.value = false
}

onMounted(() => {
  window.addEventListener('resize', updateWindowWidth)
  updateWindowWidth()

  // if (!route.params.category) {
    applyFiltersAndLoad()
  // }
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateWindowWidth)
})
</script>

<template>
  <div class="catalog">
    <IntroPages class="catalog__intro" :title="title" :subtitleCat="subtitleCat" />
    <slot name="categories">
      <div class="catalog__categories container" v-if="showCategories && !isLoading">
        <p class="catalog__categories-title">{{ subtitle }}</p>
        <ul class="catalog__categories-list">
          <li
            class="catalog__categories-item"
            v-for="category in categories"
            :key="category.slug"
            :class="{ active: activeCategory === category.id }"
          >
            <RouterLink
              class="base-button"
              :to="category.to"
              :class="{ 'base-button--active': activeCategory === category.id }"
            >
              <span>{{ category.name }}</span>
            </RouterLink>
          </li>
        </ul>
      </div>
      <v-skeleton-loader
        class="container"
        v-show="isLoading"
        type="subtitle"
        :width="'100%'"
        :height="'100%'"
      />
    </slot>

    <div class="catalog__content container">
      <CatalogFilters
        v-if="windowWidth > 1200"
        class="catalog__filters"
        @apply-filters="handleApplyFilters"
        :products="products"
        :category="category"
        :is-loading="isLoading"
        :reset-key="props.category"
      />
      <div class="catalog__sort">
        <div class="catalog__sort-wrapper" v-if="!isLoading">
          <BaseButtonFilters v-if="windowWidth <= 1200" @click="openFilters" />
          <CatalogSortPanel :sort-type="sortType" @update:sortType="handleSortChange" />
          <CatalogSortView
            :view-mode="viewMode"
            @view-change="handleViewChange"
            v-if="windowWidth > 600"
          />
        </div>
        <v-skeleton-loader v-show="isLoading" type="chip@4" :width="'100%'" :height="'60px'" />
      </div>
      <div
        class="catalog__cards"
        :class="{ horizontal: viewMode === 'horizontal', vertical: viewMode === 'vertical' }"
        v-if="products.length > 0"
      >
        <ProductCard
          v-show="!isLoading"
          v-for="product in products"
          :key="product.id"
          :product-id="product.id"
          :product="product"
          :is-horizontal="viewMode === 'horizontal'"
          @toggle-favorite="handleToggleFavorite"
        />
        <v-skeleton-loader
          v-for="index in perPage"
          :key="'skeleton-' + index"
          v-show="isLoading"
          type="image, article"
          :width="'100%'"
          :height="'200px'"
          :class="{ horizontal: viewMode === 'horizontal', vertical: viewMode === 'vertical' }"
        />
        <p v-if="products.length === 0">Нет результатов по запросу</p>
      </div>
      <BasePagination
        v-if="showPagination"
        :total-items="totalItems"
        :per-page="perPage"
        :current-page="currentPage"
        @page-change="handlePageChange"
      />
    </div>
  </div>
  <FiltersPopup
    v-if="isPopupVisible"
    @apply-filters="handleApplyFilters"
    :products="products"
    :category="category"
    @close="closePopup"
  />
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.catalog {
  min-height: 60vh;
  margin-bottom: var(--section-offset);
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 2.5vw, 50px);

  // &__intro {
  //   grid-area: intro;
  // }

  &__categories {
    margin-top: 20px;
    grid-area: cat;
    display: flex;
    align-items: center;
    gap: 32px;

    @include tablet {
      gap: 16px;
      flex-shrink: 0;
      -ms-scroll-chaining: auto;
      overscroll-behavior: auto;
      -webkit-scroll-snap-type: x mandatory;
      -ms-scroll-snap-type: x mandatory;
      scroll-snap-type: x mandatory;
      overflow-x: scroll;
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  }

  &__categories-title {
    font-weight: 500;
    @include fluid-text(16, 10);
    color: var(--grey-200);
  }

  &__categories-list {
    display: flex;
    gap: clamp(8px, 0.6vw, 16px);
    align-items: center;

    @include tablet-bottom {
      flex-shrink: 0;
    }
  }

  &__categories-item {
    user-select: none;

    .base-button {
      background-color: var(--blue-100);
      color: var(--black);
      text-decoration: none;

      span {
        color: var(--black);
      }
    }

    &.active {
      .base-button {
        background-color: var(--blue);
        color: var(--white);

        span {
          color: var(--white);
        }
      }
    }
  }

  &__content {
    margin-bottom: 32px;
    display: grid;
    grid-template-columns: clamp(266px, 21vw, 395px) 1fr;
    grid-template-rows: auto 1fr;
    row-gap: clamp(10px, 1.1vw, 24px);
    column-gap: clamp(20px, 2vw, 36px);
    grid-template-areas:
      'filters sort'
      'filters cards'
      'filters pag';

    @media screen and (max-width: 1200px) {
      grid-template-columns: 1fr;
      grid-template-areas: none;
    }
  }

  &__filters {
    grid-area: filters;

    @media screen and (max-width: 1200px) {
      display: none;
    }
  }

  &__sort-wrapper {
    max-height: 60px;
    height: fit-content;
    border: 1px solid var(--blue-100);
    border-radius: 12px;
    padding-block: 8px;
    padding-inline: 16px clamp(8px, 1.2vw, 24px);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;

    @media screen and (max-width: 1200px) {
      justify-content: flex-start;
      padding-block: 6px;
    }

    @include mobile {
      justify-content: space-between;
      position: relative;
      padding-block: 4px;
      padding-inline: 8px 12px;
    }
  }

  &__cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: clamp(160px, 18vw, 290px);
    // grid-auto-rows: clamp(160px, 18vw, 290px);
    gap: 8px;

    &.vertical {
      grid-template-rows: clamp(350px, 25vw, 460px);
      grid-auto-rows: clamp(350px, 25vw, 460px);
    }

    @media screen and (max-width: 1200px) {
      grid-template-columns: repeat(4, 1fr);
    }

    @media screen and (max-width: 920px) {
      grid-template-columns: repeat(3, 1fr);

      .card-vertical {
        max-width: clamp(200px, 30.5vw, 280px);
      }
    }

    @include mobile {
      display: flex;
      flex-direction: column;
      // align-items: center;

      .card-vertical {
        max-width: clamp(260px, calc(100vw - (var(--container-padding-y) * 2)), 500px);
        width: 100%;
        margin: 0 auto;
      }
    }

    &.horizontal {
      grid-template-columns: 1fr;
    }
  }

  .v-skeleton-loader .v-skeleton-loader__image,
  .v-skeleton-loader .v-skeleton-loader__heading,
  .v-skeleton-loader .v-skeleton-loader__text,
  .v-skeleton-loader .v-skeleton-loader__chip {
    background: var(--grey-100);
  }
}
</style>
