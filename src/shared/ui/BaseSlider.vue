<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination, Navigation, Autoplay } from 'swiper/modules'

// Импортируй стили Swiper
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { ref, computed } from 'vue'

defineOptions({ name: 'BaseSlider' })

const props = defineProps({
  slides: {
    type: Array,
    required: true,
    default: () => [],
  },
  options: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['swiper-ready', 'navigation-update'])

const swiperInstance = ref(null)
const isBeginning = ref(true)
const isEnd = ref(false)

const uniqueId = Math.random().toString(36).substring(2, 9)

const defaultOptions = {
  modules: [Pagination, Navigation, Autoplay],
  loop: true,
  slidesPerView: 4,
  spaceBetween: 8,
  pagination: {
    clickable: true,
    type: 'bullets',
  },
  navigation: {
    nextEl: '',
    prevEl: '',
  },
  autoplay: {
    delay: false,
    disableOnInteraction: false,
  },
}

const swiperOptions = computed(() => {
  const options = { ...defaultOptions, ...props.options }
  if (options.pagination) {
    options.pagination.el = `.swiper-pagination-${uniqueId}`
    options.pagination.type = options.pagination.type || 'bullets'
  }
  if (options.navigation) {
    options.navigation.nextEl = `.slider-arrow__item--right-${uniqueId}`
    options.navigation.prevEl = `.slider-arrow__item--left-${uniqueId}`
  }
  // console.log(this.slides)
  return options
})

function onSwiper(swiper) {
  swiperInstance.value = swiper
  updateNavigation()
  emit('swiper-ready', swiper)
}

function updateNavigation() {
  if (swiperInstance.value) {
    isBeginning.value = swiperInstance.value.isBeginning
    isEnd.value = swiperInstance.value.isEnd

    emit('navigation-update', {
      isBeginning: isBeginning.value,
      isEnd: isEnd.value,
    })
  }
}
</script>

<template>
  <div class="base-slider">
    <swiper v-bind="swiperOptions" @swiper="onSwiper" @slide-change="updateNavigation">
      <!-- Слайды -->
      <swiper-slide v-for="(item, index) in slides" :key="index" class="base-slider__slide">
        <slot :item="item" :index="index"></slot>
      </swiper-slide>

      <div
        v-if="swiperOptions.pagination"
        :class="`swiper-pagination swiper-pagination-${uniqueId}`"
      ></div>
    </swiper>
  </div>
</template>

<style lang="scss">
.base-slider {
  .swiper-wrapper {
    display: flex;
    align-items: stretch;
    box-sizing: border-box;
  }

  .swiper-slide {
    // width: 100% !important;
    height: auto;
  }
}
</style>
