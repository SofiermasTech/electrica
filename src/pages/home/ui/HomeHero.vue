<script setup>
import BaseCardTopSale from '@/shared/ui/BaseCardTopSale.vue'
import BannerHero from '@/widgets/promo-widget/BannerHero.vue'
import BaseSlider from '@/shared/ui/BaseSlider.vue'
import SliderArrow from '@widgets/slider-arrow/SliderArrow.vue'
import { popularProduct, blocks } from '@/assets/data/heroBlocks.js'
import { ref } from 'vue'

const heroSwiper = ref(null)
const heroIsBeginning = ref(true)
const heroIsEnd = ref(false)
const sliderHeroOptions = {
  spaceBetween: 10,
  slidesPerView: 1,
  autoplay: true,
  loop: false,
  pagination: false,
}

function onHeroSwiperReady(swiper) {
  heroSwiper.value = swiper
  heroIsBeginning.value = swiper.isBeginning
  heroIsEnd.value = swiper.isEnd
}

function onHeroNavigationUpdate({ isBeginning, isEnd }) {
  heroIsBeginning.value = isBeginning
  heroIsEnd.value = isEnd
}
</script>

<template>
  <section class="hero container">
    <div class="hero__body">
      <div class="hero__top-sale">
        <BaseSlider
          :slides="popularProduct"
          :options="sliderHeroOptions"
          @swiper-ready="onHeroSwiperReady"
          @navigation-update="onHeroNavigationUpdate"
        >
          <template #default="{ item, index }">
            <BaseCardTopSale
              :product-id="item.productId"
              :image="item.img"
              theme="hero"
              :key="index"
              @toggle-favorite="$emit('toggle-favorite', $event)"
            />
          </template>
        </BaseSlider>
        <SliderArrow :swiper="heroSwiper" :is-beginning="heroIsBeginning" :is-end="heroIsEnd" />
      </div>
      <BannerHero />
      <RouterLink
        v-for="block in blocks"
        :key="block.name"
        :to="block.link"
        :class="`hero__block hero__block--${block.name}`"
      >
        <div class="hero__block-content">
          <h2 class="hero__block-title">{{ block.title }}</h2>
          <div class="hero__block-bottom">
            <div class="hero__block-text">
              {{ block.text }}
            </div>
            <div class="hero__block-arrow">
              <BaseIcon name="ArrowUpRightIcon" />
            </div>
          </div>
        </div>
        <div class="hero__block-bottom-img">
          <img :src="block.img" alt="" :width="block.width" :height="block.height" loading="lazy" />
        </div>
      </RouterLink>
    </div>
  </section>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.hero {
  margin-top: 12px;
  margin-bottom: var(--section-offset);

  @media screen and (max-width: 720px) {
    margin-top: 0;
  }

  &__body {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: repeat(4, minmax(173px, 422px));
    grid-template-rows: clamp(350px, 28vw, 530px) clamp(220px, 21vw, 380px);
    gap: 8px;

    @include tablet {
      gap: 6px;
    }

    @media screen and (max-width: 992px) {
      grid-template-rows: min(290px, 38vw) minmax(130px, 16vw) min(175px, 28vw);
    }

    @media screen and (max-width: 720px) {
      max-height: fit-content;
      grid-template-columns: repeat(2, minmax(173px, 422px));
      grid-template-rows: auto;
    }

    @media screen and (max-width: 560px) {
      max-height: fit-content;
      display: flex;
      flex-direction: column;
    }
  }

  &__top-sale {
    grid-column: span 3;
    position: relative;

    @media screen and (max-width: 992px) {
      grid-column: span 4;
    }

    @media screen and (max-width: 720px) {
      grid-column: span 2;
    }

    .base-slider {
      max-height: 100%;
      height: 100%;
      display: flex;

      .swiper-slide {
        max-height: 100%;
        height: 100%;
      }
    }

    .slider-arrow {
      position: absolute;
      bottom: 20px;
      right: 20px;
      z-index: 10;
    }
  }

  &__block {
    width: 100%;
    height: 100%;
    padding: clamp(12px, 1.5vw, 28px);
    background-color: var(--blue-0);
    border-radius: var(--br-block);
    text-decoration: none;
    color: inherit;
    position: relative;
  }

  .banner-hero {
    @media screen and (max-width: 992px) {
      grid-column: span 4;
    }

    @media screen and (max-width: 720px) {
      grid-column: span 2;
    }
  }

  &__block--delivery,
  &__block--contacts,
  &__block--faq,
  &__block--about {
    overflow: hidden;

    @media screen and (max-width: 720px) {
      padding: 20px;
      min-height: min(200px, 22vh);
    }

    .hero__block-content {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      z-index: 3;
    }

    .hero__block-title {
      font-weight: 500;
      @include fluid-text(36, 16);
      line-height: 110%;
      letter-spacing: -0.04em;
      color: var(--blue);

      @include tablet-bottom {
        max-width: 60%;
      }

      @include mobile {
        font-size: 20px;
      }
    }

    .hero__block-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      z-index: 3;
    }

    .hero__block-text {
      @include fluid-text(16, 10);

      @include mobile {
        max-width: 70%;
      }
    }

    .hero__block-arrow {
      flex-shrink: 0;
      border: 1px solid var(--blue-0);
      border-radius: 50%;
      width: 70px;
      height: 70px;
      background-color: var(--white);
      display: flex;
      align-items: center;
      justify-content: center;

      @include laptop {
        width: 50px;
        height: 50px;
      }

      @include tablet {
        width: 36px;
        height: 36px;
      }

      @include tablet-bottom {
        position: absolute;
        top: 0;
        right: 0;
      }

      @include mobile {
        position: static;
        width: 50px;
        height: 50px;
      }

      svg {
        width: 10px;
        height: 10px;
        color: var(--blue);

        @include tablet {
          width: 8px;
          height: 8px;
        }
      }
    }

    .hero__block-bottom-img {
      position: absolute;
      bottom: 0;
      left: 0;

      @include mobile {
        left: 55%;
        width: 70%;
      }

      img {
        object-fit: contain;
        transform: translateY(100%);
        transition: 0.5s;

        @include tablet {
          max-width: 75%;
        }
      }
    }

    &:hover {
      .hero__block-bottom-img img {
        transform: translateY(0);
        transition: 0.5s;
      }
    }
  }
}
</style>
