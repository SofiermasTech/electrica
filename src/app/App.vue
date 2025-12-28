<template>
  <HeaderApp ref="headerContacts" v-if="!isErrorPage" />
  <main class="main" :class="{ 'main--err': isErrorPage }">
    <LoaderApp :is-loading="appStore.isLoading" />
    <router-view />
    <Transition name="base-popup" :duration="{ enter: 700, leave: 300 }">
      <PopupManager />
    </Transition>
    <MenuMobile v-if="!isErrorPage" />
    <CookiesBanner v-if="!isErrorPage" />
  </main>

  <FooterApp v-if="!isErrorPage" />
</template>

<script>
import LoaderApp from '@/widgets/loader-app/LoaderApp.vue'
import { useAppStore } from '@/shared/stores/app.js'
import { useCatalogStore } from '@/shared/stores/catalog.js'
import HeaderApp from '@/widgets/header/HeaderBlock.vue'
import FooterApp from '@/widgets/footer/FooterBlock.vue'
import PopupManager from '@/shared/ui/PopupManager.vue'
import MenuMobile from '@/widgets/menu-mobile/MenuMobile.vue'
import CookiesBanner from '@/widgets/cookies-banner/CookiesBanner.vue'

export default {
  components: {
    LoaderApp,
    HeaderApp,
    FooterApp,
    PopupManager,
    MenuMobile,
    CookiesBanner,
  },
  data() {
    return {
      appStore: useAppStore(),
      catalogStore: useCatalogStore(),
    }
  },
  computed: {
    isErrorPage() {
      return this.$route.name === 'ErrorPage'
    },
  },
  methods: {
    async initializeApp() {
      this.appStore.startLoading()

      try {
        await Promise.all([this.catalogStore.loadCategories(), this.catalogStore.loadProducts()])
        await new Promise((resolve) => setTimeout(resolve, 500))
      } catch (error) {
        console.error('Ошибка инициализации приложения:', error)
      } finally {
        this.appStore.stopLoading()
      }
    },
  },
  mounted() {
    this.initializeApp()
  },
}
</script>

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
