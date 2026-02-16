<script setup>
import IntroPages from '@widgets/intro-pages/IntroPages.vue'
import SliderOtherItems from '@/shared/ui/SliderOtherItems.vue'
import CallbackSection from '@/widgets/callback-section/CallbackSection.vue'
import { IMAGE_BASE_URL } from '@/api'
import { computed, onMounted, ref } from 'vue'
import LoadingSpinner from '../ui/LoadingSpinner.vue'

defineOptions({ name: 'BaseEventItemPage' })

const props = defineProps({
  item: {
    type: Object,
    default: () => ({}),
  },
  eventItems: {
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
    default: '',
  },
  eventTitle: {
    type: String,
    default: 'Другие элементы',
  },
  theme: {
    type: String,
    default: 'default',
  },
})

const imgLoading = ref(true)

const imageUrl = computed(() => {
  if (!props.item.images || props.item.images.length === 0) return ''
  return `${IMAGE_BASE_URL}${props.item.images[0]}`
})

onMounted(() => {
  if (!props.item?.images?.[0]) {
    imgLoading.value = false
    return
  }

  const img = new Image()
  img.src = imageUrl.value
  img.onload = () => {
    imgLoading.value = false
  }
})
</script>

<template>
  <div class="event-item-page" :class="`event-item-page--${theme}`">
    <IntroPages :title="item.title" :item="item" />
    <section class="event-item-page__body container">
      <div class="event-item-page__content">
        <div class="event-item-page__img">
          <LoadingSpinner v-if="imgLoading" />
          <img v-else :src="imageUrl" alt="" />
        </div>
      </div>
      <div class="additional">
        <div class="event-item-page__text" v-html="item.content"></div>
        <SliderOtherItems :items="eventItems" :exclude-id="excludeId" :title="eventTitle">
          <template #default="{ item }">
            <slot name="event-card" :item="item"></slot>
          </template>
        </SliderOtherItems>
      </div>
    </section>
  </div>

  <CallbackSection />
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.event-item-page {
  position: relative;

  .intro-pages {
    height: clamp(200px, 20vw, 400px);
  }

  .intro-pages__text {
    margin-right: -10%;
  }

  &__body {
    margin-top: clamp(30px, 3.5vw, 70px);
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;

    @include mobile {
      grid-template-columns: 1fr;
      grid-template-areas:
        'img'
        'text'
        'email'
        'slider';
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding-right: clamp(56px, 10vw, 200px);

    @include mobile {
      display: contents;
    }
  }

  &__img {
    border-radius: var(--br-block);
    width: 100%;
    position: relative;
    min-height: 200px;

    @include mobile {
      grid-area: img;
    }

    img {
      max-height: clamp(200px, 25vw, 475px);
      max-width: clamp(315px, 33vw, 660px);
      width: 100%;
      object-fit: cover;
      object-position: center;
      border-radius: var(--br-block);

      @include mobile {
        max-width: clamp(315px, 92vw, 560px);
      }
    }
  }

  &__text {
    @include fluid-text(14, 10);

    p {
      margin-bottom: clamp(12px, 1vw, 20px);
    }

    @include mobile {
      font-size: 12px;
      grid-area: text;
      max-width: clamp(315px, 92vw, 560px);
    }
  }

  &__text-accent {
    font-weight: 600;
  }

  .subscribe {
    @include mobile {
      max-width: clamp(315px, 92vw, 560px);
      grid-area: email;
    }
  }
}

.additional {
  margin-bottom: var(--section-offset);
  display: flex;
  flex-direction: column;
  gap: clamp(45px, 6vw, 120px);

  @include mobile {
    display: contents;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  .other-items {
    @include mobile {
      margin-bottom: 60px;
      margin-top: 60px;
      grid-area: slider;
    }
  }
}
</style>
