<script setup>
import SliderArrow from '@widgets/slider-arrow/SliderArrow.vue'
import BaseSlider from '@/shared/ui/BaseSlider.vue'
import { reviewSlides } from '@/assets/data/aboutUsData.js'
import { ref } from 'vue'

defineOptions({ name: 'AboutUsReviews' })

const reviewSwiper = ref(null)
const reviewIsBeginning = ref(true)
const reviewIsEnd = ref(false)

const reviewOptions = {
  loop: false,
  slidesPerView: 4,
  spaceBetween: 8,
  autoplay: false,
  pagination: false,
  breakpoints: {
    320: {
      slidesPerView: 1.4,
    },
    400: {
      slidesPerView: 1.6,
    },

    490: {
      slidesPerView: 2.2,
    },
    700: {
      slidesPerView: 3.2,
    },
    800: {
      slidesPerView: 3.5,
    },
    821: {
      slidesPerView: 4,
    },
  },
}

function onReviewsSwiperReady(swiper) {
  reviewSwiper.value = swiper
  reviewIsBeginning.value = swiper.isBeginning
  reviewIsEnd.value = swiper.isEnd
}
function onReviewsNavigationUpdate({ isBeginning, isEnd }) {
  reviewIsBeginning.value = isBeginning
  reviewIsEnd.value = isEnd
}
</script>

<template>
  <section class="reviews container">
    <div class="reviews__top">
      <h2 class="reviews__title h2">Отзывы наших&nbsp;клиентов</h2>
      <SliderArrow :swiper="reviewSwiper" :is-beginning="reviewIsBeginning" :is-end="reviewIsEnd" />
    </div>
    <BaseSlider
      :slides="reviewSlides"
      :options="reviewOptions"
      @swiper-ready="onReviewsSwiperReady"
      @navigation-update="onReviewsNavigationUpdate"
    >
      <template #default="{ item }">
        <div class="reviews__slide">
          <p class="reviews__slide-name">{{ item.name }}</p>
          <span class="reviews__slide-date">{{ item.job }}</span>
          <p class="reviews__slide-text">{{ item.text }}</p>
        </div>
      </template>
    </BaseSlider>
  </section>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.reviews {
  padding-top: clamp(40px, 7.5vh, 70px);
  padding-bottom: clamp(50px, 9vh, 80px);
  display: flex;
  flex-direction: column;
  gap: clamp(30px, 2.5vw, 50px);

  &__top {
    display: flex;
    justify-content: space-between;

    @include tablet-bottom {
      padding-inline: var(--container-padding-y);
    }
  }

  &__slide {
    border-radius: var(--br-block);
    padding: 24px;
    background-color: var(--white);
    height: fit-content;

    @include tablet-bottom {
      padding: 20px;
    }
  }

  &__slide-name {
    font-weight: 500;
    @include fluid-text(16, 12);
  }

  &__slide-date {
    margin-block: 8px 16px;
    display: block;
    @include fluid-text(16, 10);
    color: var(--grey-200);

    @include tablet {
      margin-block: 8px 12px;
    }
  }

  &__slide-text {
    @include fluid-text(16, 10);
  }

  .slider-arrow {
    @include mobile {
      display: none;
    }
  }

  &.container {
    @include tablet-bottom {
      max-width: 100%;
      padding-inline: 0;
      margin: 0;
    }
  }

  .base-slider {
    width: 100%;
    .swiper-wrapper {
      @include tablet-bottom {
        padding-inline: 20px;
      }
    }
  }
}
</style>
