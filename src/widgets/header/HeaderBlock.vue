<script setup>
import CatalogButton from '@widgets/header/ui/CatalogButton.vue'
import UserActions from '@widgets/header/ui/UserActions.vue'
import HeaderSearch from '@widgets/header/ui/HeaderSearch.vue'
import HeaderContacts from '@widgets/header/ui/HeaderContacts.vue'
import { useFavoritesStore } from '@/shared/stores/favorites.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import CartPopup from '@/entities/cart/CartPopup.vue'
import MenuBlock from '@widgets/menu/MenuBlock.vue'
import { lockScroll, unlockScroll } from '@/shared/config/scrollLock.js'
import { navLinks } from '@/shared/config/navLinks.js'
import BaseAddressText from '@/shared/ui/BaseAddressText.vue'
import BaseLogo from '@/shared/ui/BaseLogo.vue'
import MenuNavMobile from '../mobile-nav-menu/MenuNavMobile.vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ name: 'HeaderApp' })

const favoritesStore = useFavoritesStore()
const popupStore = usePopupStore()
const isHidden = ref(false)
const lastScrollPosition = ref(0)
const activeCategory = ref(null)
const windowWidth = ref(window.innerWidth)
const isHeaderTransparent = ref(false)
const route = useRoute()

//  const navLinks = computed(() => {
//     return navLinks
//   })
const favoritesCount = computed(() => {
  return favoritesStore ? favoritesStore.favoritesCount : 0
})

const isModalOpen = computed(() => {
  const namePopup = popupStore.currentPopupName
  const namePopupSec = popupStore.secondaryPopupName

  const basePopups = [
    'menu',
    'CartPopup',
    'search',
    'ContactEmail',
    'ContactForm',
    'MenuNavMobile',
    'searchMob',
  ]

  // Особое условие: вложенный попап с результатами поиска открыт вместе с searchMob
  if (namePopup === 'searchMob' && namePopupSec === 'search') return true

  // Основной попап открыт
  if (basePopups.includes(namePopup)) return true

  return false
})

watch(isModalOpen, (newValue) => {
  if (newValue && popupStore.currentPopupName !== null && windowWidth.value < 720) {
    isHidden.value = false
    isHeaderTransparent.value = true
  } else {
    isHeaderTransparent.value = false
  }
  if (newValue) {
    lockScroll()
  } else {
    unlockScroll()
  }
})

watch(
  () => route.path,
  () => {
    closePopup()
  },
)

function handleScroll() {
  // Текущая позиция скролла
  const currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop
  if (currentScrollPosition < 150) {
    isHidden.value = false
    return
  }
  if (currentScrollPosition < 0) {
    return
  }
  // Проверяем направление скролла
  if (currentScrollPosition > lastScrollPosition.value) {
    isHidden.value = true
  } else {
    isHidden.value = false
  }
  // Обновляем последнюю позицию скролла
  lastScrollPosition.value = currentScrollPosition

  if (isModalOpen.value) {
    isHidden.value = false
  }
}
function closePopup() {
  popupStore.hidePopup()
  activeCategory.value = null
}
function handleKeydown(event) {
  if (event.key === 'Escape') {
    closePopup()
  }
}
function updateWindowWidth() {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', updateWindowWidth)
  updateWindowWidth()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', updateWindowWidth)
  if (isModalOpen.value) {
    unlockScroll()
  }
})
</script>

<template>
  <header
    class="header"
    :class="{
      'header-hidden': isHidden,
      'transparent-header': isHeaderTransparent && popupStore.currentPopupName === 'menu',
    }"
  >
    <div class="header__wrapper">
      <div class="container">
        <div class="header__body">
          <BaseLogo />
          <div class="header__top">
            <nav class="header__nav">
              <ul class="header__nav-list">
                <li v-for="link in navLinks" :key="link.key" class="header__nav-item">
                  <RouterLink :to="link.path" class="header__nav-item-link">
                    <span v-if="link.icon" class="header__nav-item-icon">
                      <BaseIcon :name="link.icon" />
                    </span>
                    <p>{{ link.name }}</p>
                  </RouterLink>
                </li>
              </ul>
            </nav>
            <BaseAddressText />
          </div>
          <div class="header__bottom">
            <!-- Кнопка каталога -->
            <CatalogButton
              class="header__btn-catalog"
              :active="popupStore.currentPopupName === 'menu'"
            />
            <HeaderSearch />
            <!-- <BaseButtonSearch v-if="windowWidth < 720" /> -->
            <HeaderContacts />
            <UserActions
              class="header__user-actions"
              :favorites-count="favoritesCount"
              :isOpen="popupStore.currentPopupName === 'CartPopup'"
            />
          </div>
        </div>
      </div>
    </div>
    <CartPopup :isOpen="popupStore.currentPopupName === 'CartPopup'" />
    <MenuBlock
      :open="popupStore.currentPopupName === 'menu'"
      :activeCategory="activeCategory"
      @update:activeCategory="(val) => (activeCategory = val)"
    />
    <MenuNavMobile :isVisible="popupStore.currentPopupName === 'MenuNavMobile'" />
    <Transition name="overlay" :duration="{ enter: 500, leave: 300 }">
      <div class="header__overlay" v-if="isModalOpen" @click="closePopup"></div>
    </Transition>
  </header>
</template>

<style scoped lang="scss">
@use '@/assets/styles/utils' as *;

.header {
  width: 100vw;
  max-height: 100vh;
  height: fit-content;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 101;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease-in-out;

  @media screen and (max-width: 720px) {
    background-color: var(--white);
  }

  &.header-hidden {
    transform: translateY(-100%);
  }

  &.transparent-header {
    .header__wrapper {
      opacity: 0;
    }
  }

  &__wrapper {
    margin-bottom: 12px;
    width: 100%;
    position: relative;
    z-index: 101;
    background-color: #fff;
    padding-bottom: 8px;
    opacity: 1;

    @media screen and (max-width: 720px) {
      padding-bottom: 8px;
      margin-bottom: 0;
      // background-color: transparent;
    }
  }

  &__body {
    width: 100%;
    display: grid;
    grid-template-columns: 180px 1fr;
    grid-template-rows: 45px 77px;
    grid-template-areas: none;

    @include laptop-bottom {
      grid-template-columns: 130px 1fr;
      grid-template-rows: 32px 60px;
    }

    @include tablet-bottom {
      grid-template-columns: 110px 1fr;
      grid-template-rows: 32px 50px;
      grid-template-areas:
        'top top'
        'logo btns';
    }

    @media screen and (max-width: 720px) {
      padding-top: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 69px;
    }
  }

  &__top {
    padding-block: 12px;
    padding-left: 24px;
    width: 100%;
    background-color: var(--white);
    display: flex;
    justify-content: space-between;
    line-height: 0.9;

    @include laptop-bottom {
      padding-block: 7px 8px;
      padding-left: 8px;
    }

    @include tablet-bottom {
      grid-area: top;
    }

    @media screen and (max-width: 720px) {
      display: none;
    }
  }

  &__nav {
  }

  &__nav-list {
    display: flex;
    align-items: center;
    gap: clamp(10px, 1vw, 24px);
  }

  &__nav-item {
  }

  &__nav-item-link {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    font-weight: 500;
    font-size: 12px;
    color: var(--black);
    text-decoration: none;

    @include laptop-bottom {
      font-size: 10px;
    }
  }

  &__nav-item-icon {
    width: 20px;
    height: 20px;
    color: var(--orange);
  }

  &__bottom {
    background-image: linear-gradient(to bottom, #fff 50%, transparent);
    width: 100%;
    display: flex;
    justify-content: space-between;

    @include tablet-bottom {
      grid-area: btns;
    }

    @media screen and (max-width: 720px) {
      width: fit-content;
      height: 100%;
      border-radius: var(--br-btn);
    }
  }

  &__btn-catalog {
    @media screen and (max-width: 720px) {
      display: none;
    }
  }

  .header-search {
    @media screen and (max-width: 720px) {
      display: none;
    }
  }

  &__user-actions {
    @media screen and (max-width: 720px) {
      display: none;
    }
  }

  &__overlay {
    position: absolute;
    z-index: 100;
    width: 100%;
    height: 100vh;
    background-color: var(--grey-300);
    display: flex;
    justify-content: flex-start;
    align-items: flex-end;
    transition: opacity 0.5s;

    // @media screen and (max-width: 720px) {
    //  background-color: #fff;
    // }
  }
}

// .logo {
//   width: 100%;
//   background-color: var(--black);
//   border-radius: var(--br-btn);
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   &__img {
//     width: 70%;
//     object-fit: contain;
//     object-position: center;
//   }
// }

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}
.overlay-enter-active,
.overlay-leave-active {
  transition: 0.5s ease;
}
.overlay-enter-to,
.overlay-leave-from {
  opacity: 1;
}
</style>

<style lang="scss">
.header {
  .header-search {
    @media screen and (max-width: 720px) {
      border: none;
    }
  }
}
</style>
