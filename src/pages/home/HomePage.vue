<script setup>
import HomeHero from '@/pages/home/ui/HomeHero.vue'
import HomePopularCat from '@/pages/home/ui/HomePopularCat.vue'
import ProductSection from '@widgets/product-section/ProductSection.vue'
import HomeWorkWithUs from '@/pages/home/ui/HomeWorkWithUs.vue'
import HomeAboutUs from '@/pages/home/ui/HomeAboutUs.vue'
import CallbackSection from '@/widgets/callback-section/CallbackSection.vue'
import HomeNews from '@/pages/home/ui/HomeNews.vue'
import { useFavoritesStore } from '@/shared/stores/favorites.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'

defineOptions({ name: 'HomePage' })

const favoritesStore = useFavoritesStore()
const popupStore = usePopupStore()
const route = useRoute()
const router = useRouter()

const sectionsTitle = {
  newProducts: 'Новые товары',
  bestOffers: 'Лучшие предложения',
}

function handleToggleFavorite(product) {
  favoritesStore.isFavorite(product.id)
    ? 'Товар добавлен в избранное'
    : 'Товар удалён из избранного'
}

onMounted(() => {
  if (route.query.emailConfirmed === 'true') {
    popupStore.showPopup('BaseSuccessPopup', {
      isVisible: true,
      title: POPUP_TEXTS.changeDataTitle,
    })
  }

  router.replace({ query: {} })
})
</script>

<template>
  <HomeHero />
  <HomePopularCat />
  <ProductSection
    :title="sectionsTitle.newProducts"
    filter-type="new"
    @toggle-favorite="handleToggleFavorite"
    style="margin-bottom: 16px"
  />
  <ProductSection
    :title="sectionsTitle.bestOffers"
    filter-type="isBestseller"
    @toggle-favorite="handleToggleFavorite"
  />
  <HomeWorkWithUs />
  <HomeAboutUs />
  <CallbackSection />
  <HomeNews />
</template>

<style lang="scss"></style>
