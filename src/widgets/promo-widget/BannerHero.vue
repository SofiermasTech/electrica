<template>
  <div class="banner-hero">
    <div class="banner-hero__text">
      <h3 class="banner-hero__title">Нужен совет или помощь?<br />Оставьте заявку</h3>
      <p class="banner-hero__subtitle">
        Мы свяжемся с вами в ближайшее время и поможем с&nbsp;выбором и&nbsp;консультацией
      </p>
    </div>
    <base-button class="banner-hero__btn" type="button" @click="openCallbackPopup">
      <span>Оставить заявку</span>
    </base-button>
  </div>
</template>

<script>
import { usePopupStore } from '@/shared/stores/popup.js'

export default {
  name: 'BannerHero',
  // components: {
  //   BaseSlider,
  //   BaseTimer,
  // },
  data() {
    return {
      popupStore: usePopupStore(),
    }
  },
  methods: {
    openCallbackPopup() {
      this.popupStore.showPopup('CallbackPopup', {
        isVisible: true,
      })
    },
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';
.banner-hero {
  width: 100%;
  height: 100%;
  padding: 20px 24px;
  border-radius: var(--br-block);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  position: relative;
  background-image: url('@/assets/images/banner-hero.webp');
  background-size: cover;

  @include laptop-bottom {
    padding: 16px;
  }

  @include tablet {
    padding: 12px;
    gap: 16px;
  }

  @media screen and (max-width: 992px) {
    background-image: url('@/assets/images/banner-hero-tablet.png');
    background-position: center;
    padding: 14px;
    // padding-left: 10%;
  }

  @media screen and (max-width: 720px) {
    min-height: 150px;
  }

  @include mobile {
    background-image: url('@/assets/images/banner-hero.png');
    background-position: top;
    padding: 20px;
    min-height: 290px;
  }

  &__text {
    color: var(--white);
  }

  &__title {
    margin-bottom: 16px;
    @include fluid-text(24, 10);
    font-weight: 600;

    @include laptop-bottom {
      margin-bottom: 10px;
    }

    @include mobile {
      font-size: 16px;
    }
  }

  &__subtitle {
    max-width: 80%;
    @include fluid-text(16, 10);

    @media screen and (max-width: 992px) {
      display: none;
    }

    @include mobile {
      max-width: 220px;
      width: 65%;
      display: block;
    }
  }

  &__btn {
    &.base-button {
      background-color: var(--white);

      span {
        color: var(--black);
      }
    }
  }
}
</style>
