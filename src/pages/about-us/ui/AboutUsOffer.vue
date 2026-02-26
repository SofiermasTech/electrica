<script setup>
import { slides } from '@/assets/data/aboutUsData.js'
import SliderArrow from '@widgets/slider-arrow/SliderArrow.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { computed, onMounted, ref } from 'vue'

defineOptions({ name: 'AboutUsOffer' })

const activeSlide = ref(-1)
const targetSlide = ref(0)
const swiperInstance = ref(null)
const swiperOptions = {
  modules: [Navigation],
  slidesPerView: 1,
  spaceBetween: 0,
  loop: false,
  allowTouchMove: true,
}

const progress = computed(() => {
  return (targetSlide.value / (slides.length - 1)) * 100
})
const isBeginning = computed(() => activeSlide.value <= 0)
const isEnd = computed(() => activeSlide.value >= slides.length - 1)

function updateProgress(swiper) {
  targetSlide.value = swiper.realIndex
  activeSlide.value = swiper.previousRealIndex || 0

  const dotItems = document.querySelectorAll('.we-offer__dot-item')
  dotItems.forEach((item) => {
    item.classList.remove('active', 'skip')
  })

  dotItems.forEach((item) => {
    const index = parseInt(item.getAttribute('data-index'), 10)
    if (index < targetSlide.value) {
      item.classList.add('skip')
    }
  })
}

function onProgressTransitionEnd(event) {
  if (
    event.propertyName === 'width' &&
    event.target.classList.contains('we-offer__progress-fill')
  ) {
    const dotItems = document.querySelectorAll('.we-offer__dot-item')
    const activeDot = document.querySelector(
      `.we-offer__dot-item[data-index="${targetSlide.value}"]`,
    )
    if (activeDot) {
      activeDot.classList.add('active')
      activeSlide.value = targetSlide.value
    }

    dotItems.forEach((item) => {
      const index = parseInt(item.getAttribute('data-index'), 10)
      if (index < targetSlide.value) {
        item.classList.add('skip')
      }
    })
  }
}

function onSwiper(swiper) {
  swiperInstance.value = swiper
}

onMounted(() => {
  const dotItems = document.querySelectorAll('.we-offer__dot-item')
  const firstDot = document.querySelector('.we-offer__dot-item[data-index="0"]')
  if (firstDot) {
    firstDot.classList.add('active')
    activeSlide.value = 0
  }
  dotItems.forEach((item) => {
    const index = parseInt(item.getAttribute('data-index'), 10)
    if (index < activeSlide.value) {
      item.classList.add('skip')
    }
  })
})
</script>

<template>
  <section class="we-offer" id="we-offer">
    <div class="we-offer__body container">
      <h2 class="we-offer__title h2">Что мы<br />предлагаем</h2>
      <div class="we-offer__slider">
        <div class="we-offer__wrapper">
          <swiper
            v-bind="swiperOptions"
            @slide-change="updateProgress"
            @swiper="onSwiper"
            role="slider"
            :aria-label="`Offer slider with ${slides.length} slides`"
            :aria-valuenow="activeSlide + 1"
            :aria-valuemax="slides.length"
          >
            <swiper-slide v-for="(slide, index) in slides" :key="index" class="we-offer__slide">
              <div class="we-offer__slide-text">
                <SliderArrow
                  v-if="swiperInstance"
                  :swiper="swiperInstance"
                  :is-beginning="isBeginning"
                  :is-end="isEnd"
                />
                <h3>{{ slide.title }}</h3>
                <p>{{ slide.text }}</p>
              </div>
              <div class="we-offer__slide-cards">
                <div
                  v-for="(card, cardIndex) in slide.cards"
                  :key="cardIndex"
                  class="we-offer__card"
                >
                  <h4>{{ card.title }}</h4>
                  <img
                    :src="card.image"
                    :alt="card.title"
                    :width="card.width"
                    :height="card.height"
                    loading="lazy"
                  />
                </div>
              </div>
            </swiper-slide>
          </swiper>
          <div class="we-offer__progress-line">
            <div class="we-offer__progress-line-dot">
              <div
                v-for="(slide, idx) in slides"
                :key="idx"
                class="we-offer__dot-item"
                :data-index="idx"
              >
                <span></span>
                <p>{{ slide.title }}</p>
              </div>
            </div>
            <div class="we-offer__progress">
              <div
                class="we-offer__progress-fill"
                :style="{ width: progress + '%' }"
                @transitionend="onProgressTransitionEnd"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/utils' as *;

.we-offer {
  background-color: var(--white);
  padding-top: clamp(40px, 3.5vw, 70px);
  padding-bottom: clamp(80px, 6vw, 120px);

  &__title {
    margin-bottom: -5%;

    @include mobile {
      font-size: 32px;
      margin-bottom: 32px;
    }
  }

  &__slider {
    max-height: clamp(350px, 50vw, 900px);
    height: 100%;

    @include mobile {
      max-height: 100%;
    }
  }

  &__slide {
    display: grid;
    grid-template-columns: 1fr 1fr;

    @include mobile {
      display: flex;
      flex-direction: column-reverse;
      gap: 32px;
    }
  }

  &__slide-text {
    align-self: flex-end;
    max-width: 75%;
    position: relative;

    @include mobile {
      align-self: flex-start;
      max-width: 100%;
    }

    h3 {
      font-weight: 500;
      @include fluid-text(32, 14);
      margin-bottom: 10px;
    }

    p {
      font-weight: 500;
      @include fluid-text(20, 10);
      color: var(--grey-200);
    }

    .slider-arrow {
      margin-bottom: 20px;

      @include tablet-bottom {
        margin-bottom: 12px;
      }
    }
  }

  &__slide-cards {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 12px;

    @include tablet-bottom {
      gap: 8px;
    }
  }

  &__card {
    min-height: clamp(140px, 17vw, 340px);
    background-color: var(--blue-0);
    border-radius: var(--br-block);
    padding: clamp(12px, 1.5vw, 28px);
    padding-bottom: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
    overflow: hidden;

    h4 {
      margin: 0;
      font-weight: 600;
      @include fluid-text(24, 10);
      color: var(--blue);

      @include tablet-bottom {
        font-weight: 500;
      }
    }

    img {
      margin-bottom: -15%;
      max-width: clamp(100px, 12vw, 250px);
    }
  }

  &__progress-line {
    position: relative;
  }

  &__progress-line-dot {
    width: 100%;
    // display: grid;
    // grid-template-columns: repeat(3, 1fr);
    display: flex;
    justify-content: space-between;
    position: absolute;
    left: 0;
    top: -4px;

    @include mobile {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
  }

  &__dot-wrapper {
    display: flex;
    justify-content: space-between;

    .we-offer__dot-item:last-child {
      p {
        margin-left: calc(100% - 10px);
      }
    }
  }

  &__dot-item {
    display: flex;
    flex-direction: column;
    gap: 12px;
    position: relative;
    z-index: 3;

    &:nth-child(2) {
      margin-left: 11%;

      @include mobile {
        justify-self: center;
        margin-left: 16px;
      }
    }

    &:last-child {
      justify-self: flex-end;

      @include mobile {
        width: fit-content;
        align-items: flex-end;
      }

      p {
        @include mobile {
          text-align: right;
        }
      }

      span {
        align-self: flex-end;
      }
    }

    &.skip {
      span {
        background-color: var(--blue);
      }
    }

    &.active {
      span {
        background-color: var(--blue);
        position: relative;

        &::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: -1;
          width: 24px;
          height: 24px;
          background-color: var(--white);
          border: 1px solid var(--blue);
          border-radius: 50%;
        }
      }

      p {
        color: var(--blue);
      }
    }

    span {
      background-color: var(--blue-300);
      border-radius: 50%;
      width: 12px;
      height: 12px;
    }

    p {
      font-weight: 500;
      @include fluid-text(16, 10);
      color: var(--blue-300);
    }
  }

  &__progress {
    margin-top: clamp(24px, 3vw, 60px);
    width: 100%;
    height: 4px;
    background-color: var(--grey-100);
    border-radius: 2px;
    overflow: hidden;
  }

  &__progress-fill {
    height: 100%;
    background-color: var(--blue);
    transition: width 0.5s ease;
  }
}
</style>
