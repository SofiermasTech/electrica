<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'SortPanel' })

const props = defineProps({
  sortType: {
    type: String,
    default: 'bestsellers',
  },
})
const emit = defineEmits(['update:sortType'])

const isListOpen = ref(false)
const windowWidth = ref(window.innerWidth)

const sortOptions = [
  { value: 'bestsellers', label: 'По популярности' },
  { value: 'cheap-first', label: 'Сначала дешевые' },
  { value: 'expensive-first', label: 'Сначала дорогие' },
]

async function setSort(sortType) {
  emit('update:sortType', sortType)

  console.log(sortType)

  if (windowWidth.value < 600) {
    isListOpen.value = false
  }
}

function toggleList() {
  isListOpen.value = !isListOpen.value
}

function updateWindowWidth() {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', updateWindowWidth)
  updateWindowWidth()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateWindowWidth)
})
</script>

<template>
  <div class="sort-panel">
    <p class="sort-panel__title" @click="toggleList">
      <span>Сортировать по</span>
      <span class="sort-panel__title-dot">:</span>
      <span class="sort-panel__title-arrow" :class="{ open: isListOpen }">
        <BaseIcon name="SelectArrowIcon" />
      </span>
    </p>
    <ul class="sort-panel__list" v-if="windowWidth > 600 || isListOpen">
      <li
        v-for="option in sortOptions"
        :key="option.value"
        class="sort-panel__item"
        :class="{ active: props.sortType === option.value }"
        @click="setSort(option.value)"
      >
        <button type="button">{{ option.label }}</button>
      </li>
    </ul>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.sort-panel {
  display: flex;
  align-items: center;
  gap: 20px;

  @include tablet {
    gap: 12px;
  }

  &__title {
    font-weight: 500;
    @include fluid-text(16, 10);
    color: var(--grey-200);
    display: flex;
    align-items: center;

    @include mobile {
      color: var(--black);
      gap: 8px;
    }
  }

  &__title-dot {
    @include mobile {
      display: none;
    }
  }

  &__title-arrow {
    display: none;

    @include mobile {
      margin-top: 1px;
      display: inline-flex;
      width: 6px;
      height: 6px;
      transform: rotate(0);

      &.open {
        transform: rotate(-180deg);
      }
    }
  }

  &__list {
    display: flex;
    align-items: center;
    gap: 20px;

    @include laptop {
      gap: 16px;
    }

    @include tablet {
      gap: 12px;
    }

    @include mobile {
      width: fit-content;
      padding: 10px 24px;
      flex-direction: column;
      align-items: flex-start;
      background-color: var(--white);
      border: 1px solid var(--blue-100);
      border-radius: 6px;
      position: absolute;
      bottom: calc(-100% + -36px);
      right: 0;
      z-index: 99;
    }
  }

  &__item {
    @include mobile {
    }
    button {
      background-color: transparent;
      border: none;
      font-weight: 500;
      @include fluid-text(16, 10);
      color: var(--grey-200);
    }

    &.active {
      button {
        color: var(--black);
      }
    }
  }
}
</style>
