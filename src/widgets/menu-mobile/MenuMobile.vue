<script setup>
import CatalogButton from '@widgets/header/ui/CatalogButton.vue'
import UserActions from '@widgets/header/ui/UserActions.vue'
import BaseButtonMenu from '@/shared/ui/BaseButtonMenu.vue'
import BaseButtonSearch from '@/shared/ui/BaseButtonSearch.vue'
import { useFavoritesStore } from '@/shared/stores/favorites.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ name: 'MenuMobile' })

const favoritesStore = useFavoritesStore()
const popupStore = usePopupStore()
const route = useRoute()

const favoritesCount = computed(() => {
  return favoritesStore ? favoritesStore.favoritesCount : 0
})

const isPageForMenuBtn = computed(() => {
  return (
    route.path.startsWith('/promo') ||
    route.path.startsWith('/news') ||
    route.path.startsWith('/contacts') ||
    route.path.startsWith('/faq') ||
    route.path.startsWith('/about-us') ||
    route.name === 'HomePage'
  )
})

const isPageForCatalogBtn = computed(() => {
  return (
    route.path.startsWith('/catalog') ||
    route.path.startsWith('/product') ||
    route.path.startsWith('/order')
  )
})

const isPageForCartBtn = computed(() => {
  return route.path.startsWith('/cart')
})

const isPageForSearchBtn = computed(() => {
  return route.path.startsWith('/search')
})

function toggleSearchField() {
  if (popupStore.currentPopupName === 'searchMob') {
    popupStore.hidePopup()
  } else if (
    popupStore.currentPopupName === 'searchMob' ||
    popupStore.currentPopupName === 'search'
  ) {
    popupStore.hidePopup()
  } else {
    setTimeout(() => {
      popupStore.showPopup('searchMob', {})
    }, 100)
  }
}
</script>

<template>
  <section class="menu-mob">
    <div class="container">
      <div class="menu-mob__btns">
        <BaseButtonMenu
          :isOpen="popupStore.currentPopupName === 'MenuNavMobile'"
          :isActive="isPageForMenuBtn"
        />
        <CatalogButton
          :isOpen="popupStore.currentPopupName === 'menu'"
          :isActive="isPageForCatalogBtn"
        />
        <BaseButtonSearch
          @click="toggleSearchField"
          :isOpen="
            popupStore.currentPopupName === 'searchMob' ||
            popupStore.currentPopupName === 'search'
          "
          :isActive="isPageForSearchBtn"
        />
        <UserActions
          :favorites-count="favoritesCount"
          :isOpen="popupStore.currentPopupName === 'CartPopup'"
          :isActive="isPageForCartBtn"
        />
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.menu-mob {
  width: 100vw;
  position: fixed;
  left: 0;
  bottom: 0;
  z-index: 222;
  padding-block: 10px;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  border: 1px solid var(--grey-100);
  background-color: var(--blue-0);
  display: none;

  @media screen and (max-width: 720px) {
    display: block;
  }

  &__btns {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    grid-template-rows: 50px;
    align-items: stretch;
    justify-items: stretch;
  }

  .btn-menu,
  .btn-catalog,
  .btn-search-mob {
    span {
      color: var(--black);
    }

    &.active-page {
      @media screen and (max-width: 720px) {
        background-color: var(--blue);
        border: 1px solid var(--blue);

        svg {
          color: var(--white);
        }
      }
    }
    &.active-open {
      @media screen and (max-width: 720px) {
        background-color: transparent;
        border: 1px solid var(--blue);

        svg {
          color: var(--blue);
        }
      }
    }
  }

  // .btn-catalog {
  //   &.active-page {
  //     @media screen and (max-width: 720px) {
  //       background-color: var(--blue);
  //       border: 1px solid var(--blue);

  //       svg {
  //         color: var(--white);
  //       }
  //     }
  //   }
  //   &.active-open {
  //     @media screen and (max-width: 720px) {
  //       background-color: transparent;
  //       border: 1px solid var(--blue);

  //       svg {
  //         color: var(--blue);
  //       }
  //     }
  //   }
  // }

  .user-actions {
    grid-column: span 3;
  }

  .header-search {
    width: 100%;
    height: 50px;
    align-content: stretch;
  }

  .btn-search-mob {
    height: 50px;
    background-color: var(--white);
    border: 1px solid var(--grey-100);
    border-radius: var(--br-btn);

    &.active {
      @media screen and (max-width: 720px) {
        background-color: var(--blue);

        svg {
          color: var(--white);
        }
      }
    }
  }
}
</style>
