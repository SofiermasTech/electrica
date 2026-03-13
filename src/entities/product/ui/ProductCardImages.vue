<script setup>
import { IMAGE_BASE_URL } from '@/api'
import { getImageUrl } from '@/shared/utils/imageHelpers.js'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/pagination'
import { computed, ref, watch, nextTick, onBeforeUnmount } from 'vue'

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
  isMobile: {
    type: Boolean,
    default: false,
  },
  name: {
    type: String,
    default: '',
  },
})

const swiperInstance = ref(null)
const activeSlide = ref(0)
const currentImage = ref(0)
const swiperOptions = {
  slidesPerView: 1,
  spaceBetween: 0,
  loop: true,
  allowTouchMove: true,
}

const imageUrl = computed(() => {
  return `${IMAGE_BASE_URL}${props.images[0]}`
})

watch(
  () => props.isMobile,
  async () => {
    if (swiperInstance.value) {
      swiperInstance.value.destroy(true, true)
      swiperInstance.value = null
    }

    activeSlide.value = 0
    currentImage.value = 0
  },
)

watch(
  () => props.images,
  () => {
    nextTick(() => {
      if (swiperInstance.value) {
        swiperInstance.value.update()
      }
      currentImage.value = 0
      activeSlide.value = 0
    })
  },
)

function onSwiper(swiper) {
  if (props.isMobile) {
    swiperInstance.value = swiper
    updatePagination()
  }
}

function updatePagination() {
  if (swiperInstance.value) {
    activeSlide.value = swiperInstance.value.realIndex
    currentImage.value = activeSlide.value
  }
}

function updateCurrentImage(index) {
  if (!props.isMobile) {
    currentImage.value = index
  }
}

function resetImage() {
  if (!props.isMobile) {
    currentImage.value = 0
  }
}

function selectSlide(index) {
  if (props.isMobile && swiperInstance.value) {
    swiperInstance.value.slideToLoop(index)
  } else {
    updateCurrentImage(index)
  }
}

onBeforeUnmount(() => {
  if (swiperInstance.value) {
    swiperInstance.value.destroy(true, true)
  }
})
</script>

<template>
  <div class="product-card__images" :class="{ 'is-mobile': isMobile }">
    <div v-if="isMobile" class="product-card__image-wrapper-mob">
      <swiper
        v-if="props.images?.length > 1"
        v-bind="swiperOptions"
        @swiper="onSwiper"
        @slide-change="updatePagination"
        role="slider"
        :aria-label="`Product image slider with ${props.images?.length} images`"
        :aria-valuenow="activeSlide + 1"
        :aria-valuemax="props.images?.length"
      >
        <swiper-slide v-for="(image, index) in props.images" :key="index" class="product-card__img">
          <img
            :src="getImageUrl(image)"
            :alt="props.name"
            width="376"
            height="234"
            :loading="index === 0 ? 'eager' : 'lazy'"
          />
        </swiper-slide>
      </swiper>
      <div v-else class="product-card__image-item-mob">
        <div class="product-card__img">
          <img
            v-if="props.images?.length === 1"
            :src="imageUrl"
            :alt="props.name"
            width="376"
            height="234"
            loading="eager"
          />
          <div v-if="props.images?.length === 0" class="product-card__img-empty">
            <BaseIcon name="ImageEmptyIcon" />
          </div>
        </div>
      </div>
    </div>
    <div v-else-if="!isMobile && props.images?.length > 1" class="product-card__image-wrapper">
      <div
        class="product-card__image-item"
        v-for="(image, index) in props.images"
        :key="index"
        @mouseenter="updateCurrentImage(index)"
        @mouseleave="resetImage"
      >
        <div class="product-card__img" :class="{ active: currentImage === index }">
          <img
            :src="getImageUrl(image)"
            :alt="props.name"
            width="376"
            height="234"
            :loading="index === 0 ? 'eager' : 'lazy'"
          />
        </div>
      </div>
    </div>
    <div v-else class="product-card__image-item">
      <div class="product-card__img">
        <img
          v-if="props.images?.length === 1"
          :src="imageUrl"
          :alt="props.name"
          width="376"
          height="234"
          loading="eager"
        />
        <div v-else class="product-card__img-empty">
          <BaseIcon name="ImageEmptyIcon" />
        </div>
      </div>
    </div>
    <ul class="product-card__pagination-list" v-if="props.images?.length > 1">
      <li
        v-for="(_, index) in props.images"
        :key="index"
        class="product-card__pagination-item"
        :class="{ 'active-item': isMobile ? activeSlide === index : currentImage === index }"
        @click="selectSlide(index)"
        role="button"
        :aria-label="`Go to image ${index + 1}`"
      ></li>
    </ul>
  </div>
</template>
