<script setup>
import { useCatalogStore } from '@/shared/stores/catalog.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import SearchPopup from '@/widgets/search-popup/SearchPopup.vue'
import BaseButtonClosePopup from '@/shared/ui/BaseButtonClosePopup.vue'
import BaseSearchField from '@/shared/ui/BaseSearchField.vue'
import BaseButtonSearch from '@/shared/ui/BaseButtonSearch.vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

defineOptions({ name: 'HeaderSearch' })

const catalogStore = useCatalogStore()
const popupStore = usePopupStore()
const searchQuery = ref('')
const router = useRouter()
const windowWidth = ref(window.innerWidth)

const filteredProducts = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()
  if (!query || !catalogStore) return []
  return catalogStore.getProducts.filter((product) => product.name.toLowerCase().includes(query))
})

watch(searchQuery, (newQuery) => {
    if (newQuery.trim().length > 0) {
      if (popupStore.currentPopupName !== 'search') {
        popupStore.showPopup('search')
      }
      popupStore.showSecondaryPopup('search', {
        searchQuery: newQuery,
        filteredProducts: filteredProducts,
      })
    } else {
      popupStore.hideSecondaryPopup()
    }
  },
)

function closeSearchPopup() {
  searchQuery.value = ''
  popupStore.hidePopup()
  popupStore.hideSecondaryPopup()
}

function handleSearch() {
  if (searchQuery.value.trim().length === 0) return
  router.push({
    path: '/search',
    query: { query: encodeURIComponent(searchQuery.value.trim()) },
  })
  closeSearchPopup()
}

function updateWindowWidth() {
  windowWidth.value = window.innerWidth
}

function openSearchField() {
  popupStore.showPopup('searchMob', { isOpen: true })
}

function closeSearchField() {
  popupStore.hidePopup('searchMob', { isOpen: false })
  searchQuery.value = ''
}

onMounted(() => {
  window.addEventListener('resize', updateWindowWidth)
  updateWindowWidth()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateWindowWidth)
})
</script>

<template>
  <div class="header-search">
    <BaseSearchField v-if="windowWidth > 1030" v-model="searchQuery" @search="handleSearch" />

    <BaseButtonSearch
      @click="openSearchField"
      v-if="windowWidth > 720 && windowWidth < 1030"
    />

    <SearchPopup
      v-if="popupStore.currentPopupName === 'search' || popupStore.secondaryPopupName === 'search'"
      :filteredProducts="filteredProducts"
      :searchQuery="searchQuery"
      @close="closeSearchPopup"
    />
  </div>
  <div
    class="header-search-mobile"
    v-if="
      (popupStore.currentPopupName === 'searchMob' || popupStore.secondaryPopupName === 'search') &&
      windowWidth < 1030
    "
  >
    <div class="container header-search-mobile__body">
      <BaseSearchField v-model="searchQuery" @search="handleSearch" />
      <BaseButtonClosePopup @click="closeSearchField" />
    </div>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.header-search {
  flex-grow: 1;
  background-color: var(--white);
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  border-radius: var(--br-btn);

  @include tablet {
    flex-grow: 0;
    flex-shrink: 0;
    width: 60px;
    border: 1px solid var(--grey-100);
    position: static;
  }

  @include tablet-bottom {
    width: 50px;
  }

  @media screen and (max-width: 720px) {
    background-color: none;
    width: 0;
  }

  &__input {
    flex-shrink: 0;
    width: 100%;
    height: 100%;
    padding: 16px;
    border: 1px solid var(--grey-100);
    border-radius: 10px;
    display: flex;
    align-items: center;
    position: relative;

    @include tablet-bottom {
      padding: 0;
      justify-content: center;
    }

    // @include tablet {
    //   display: none;
    // }

    input {
      width: 100%;
      border: none;
      font-size: 14px;
      outline: none;
      caret-color: var(--black);

      // @include tablet-bottom {
      //   display: none;
      // }

      &::placeholder {
        color: var(--grey-200);
      }
    }
  }

  &__input-btn {
    all: unset;
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--grey-200);
    transition: 0.3s;

    // @include tablet {
    //   display: none;

    //   // svg {
    //   //   width: 14px;
    //   //   height: 14px;
    //   // }
    // }

    @include tablet {
      color: var(--black);

      svg {
        width: 18px;
        height: 18px;
      }
    }

    &.active {
      color: var(--black);
    }
  }

  // &__btn-mob {
  //   height: 100%;
  //   background-color: transparent;
  //   border: none;
  // }
}

.header-search-mobile {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 122;
  background-color: var(--white);
  padding-block: 22px;

  @media screen and (max-width: 720px) {
    padding-block: 16px;

    &::before {
      content: '';
      width: 100vw;
      height: 100vh;
      position: absolute;
      top: 0;
      left: 0;
      background-color: #fff;
    }
  }

  &__body {
    display: flex;
    justify-content: space-between;
    gap: 40px;

    @include mobile {
      gap: 20px;
    }
  }

  .header-search__input {
    width: 100%;
    height: 50px;
    padding-inline: 20px;
    flex-shrink: 1;
  }

  .btn-close-popup {
    position: static;
  }
}
</style>
