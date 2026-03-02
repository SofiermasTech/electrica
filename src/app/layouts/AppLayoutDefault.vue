<script setup>
import LoaderApp from '@/widgets/loader-app/LoaderApp.vue'
import { useAppStore } from '@/shared/stores/app.js'
// import { useCatalogStore } from '@/shared/stores/catalog.js'
import { useNewsStore } from '@/shared/stores/news.js'
import { useAuthStore } from '@/shared/stores/auth.js'
import HeaderApp from '@/widgets/header/HeaderBlock.vue'
import FooterBlock from '@/widgets/footer/FooterBlock.vue'
import MenuMobile from '@/widgets/menu-mobile/MenuMobile.vue'
import CookiesBanner from '@/widgets/cookies-banner/CookiesBanner.vue'
import PopupManager from '@/shared/ui/PopupManager.vue'

import { onMounted } from 'vue'

const appStore = useAppStore()
// const catalogStore = useCatalogStore()
const newsStore = useNewsStore()
const authStore = useAuthStore()

async function initializeApp() {
  appStore.startLoading()

  try {
    await Promise.all([
      // catalogStore.loadCategories(),
      // catalogStore.loadProducts(),
      authStore.initializeAuth(),
      newsStore.loadNews(),
    ])
    await new Promise((resolve) => setTimeout(resolve, 500))
  } catch (error) {
    console.error('Ошибка инициализации приложения:', error)
  } finally {
    appStore.stopLoading()
  }
}

onMounted(() => {
  initializeApp()
})
</script>

<template>
  <HeaderApp ref="headerContacts" />
  <main class="main">
    <LoaderApp :is-loading="appStore.isLoading" />
    <slot></slot>
    <MenuMobile />
    <CookiesBanner />

    <Transition name="base-popup" :duration="{ enter: 700, leave: 300 }">
      <PopupManager />
    </Transition>
  </main>
  <footer-block />
</template>

<style lang="scss">
.main {
  margin-top: clamp(100px, 10vw, 120px);
  flex-shrink: 1;
  overflow: hidden;

  @media screen and (max-width: 720px) {
    margin-top: 0;
    padding-top: 72px;
  }

  &--err {
    margin-top: 0;
    padding-top: 0;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
