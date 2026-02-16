<script setup>
import BaseSlider from '@/shared/ui/BaseSlider.vue'
import SliderArrow from '@widgets/slider-arrow/SliderArrow.vue'
import { computed, ref } from 'vue'

defineOptions({ name: 'SliderOtherItems' })

const props = defineProps({
  items: {
    type: Array,
    required: true,
    default: () => [],
  },
  excludeId: {
    type: [String, Number],
    default: null,
  },
  title: {
    type: String,
    default: 'Еще',
  },
})

const otherSwiper = ref(null)
const otherIsBeginning = ref(true)
const otherIsEnd = ref(false)
const otherOptions = {
  loop: false,
  slidesPerView: 1,
  spaceBetween: 8,
  autoplay: false,
  pagination: false,
}

const filteredItems = computed(() => {
  if (!props.excludeId) return props.items
  return props.items.filter((item) => item.id !== props.excludeId)
})

function onSwiper(swiper) {
  otherSwiper.value = swiper
}
function updateNavigation({ isBeginning, isEnd }) {
  otherIsBeginning.value = isBeginning
  otherIsEnd.value = isEnd
}
</script>

<template>
  <section class="other-items">
    <div class="other-items__top">
      <h2 class="other-items__title">{{ props.title }}</h2>
      <SliderArrow :swiper="otherSwiper" :is-beginning="otherIsBeginning" :is-end="otherIsEnd" />
    </div>
    <div v-if="filteredItems.length > 0" class="other-items__content">
      <BaseSlider
        :slides="filteredItems"
        :options="otherOptions"
        @swiper-ready="onSwiper"
        @navigation-update="updateNavigation"
      >
        <template #default="{ item }">
          <slot :item="item"></slot>
        </template>
      </BaseSlider>
    </div>
    <div v-else class="other-items__empty">
      <p>Нет других элементов</p>
    </div>
  </section>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.other-items {
  max-width: clamp(320px, 50vw, 860px);
  width: 100%;

  @include mobile {
    max-width: clamp(315px, 92vw, 560px);
  }

  &__top {
    margin-bottom: clamp(28px, 2vw, 40px);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }

  &__title {
    font-weight: 500;
    @include fluid-text(56, 24);
    line-height: 110%;
    letter-spacing: -0.04em;
    color: var(--blue);

    @include mobile {
      font-size: 32px;
    }
  }

  &__content {
    .news-card__img img {
      max-height: 220px;
    }
  }

  .promo-card {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      'title img'
      'subtitle img'
      'date img';
    gap: clamp(14px, 2.5vw, 32px);

    @include tablet-bottom {
      grid-template-columns: 1fr;
      grid-template-rows: auto 1fr auto 100px;
      grid-template-areas:
        'title'
        'subtitle'
        'date'
        'img';
    }

    @include mobile {
      max-width: clamp(315px, 96vw, calc(600px - (var(--container-padding-y) * 2)));
    }

    &__date {
      align-self: flex-end;
    }
  }

  .promo-card__img {
    height: 100%;

    @include tablet-bottom {
      grid-row: span 1;
    }
    img {
      max-height: clamp(200px, 16vw, 320px);
      height: 100%;

      @include tablet-bottom {
        max-height: 100px;
        max-width: clamp(315px, 92vw, calc(600px - (var(--container-padding-y) * 2)));
      }
    }
  }
}
</style>
