<script setup>
const props = defineProps({
  viewMode: {
    type: String,
    default: 'vertical',
  },
})

const emit = defineEmits(['view-change'])

function changeView(mode) {
  emit('view-change', mode)
}
</script>

<template>
  <div class="sort-view">
    <button
      class="sort-view__btn sort-view__btn--vertical"
      type="button"
      :class="{ active: props.viewMode === 'vertical' }"
      aria-label="Вид сеткой"
      @click="changeView('vertical')"
    >
      <span>
        <BaseIcon name="VerticalSortIcon" />
      </span>
    </button>
    <button
      class="sort-view__btn sort-view__btn--horizontal"
      type="button"
      :class="{ active: props.viewMode === 'horizontal' }"
      aria-label="Вид списком"
      @click="changeView('horizontal')"
    >
      <span>
        <BaseIcon name="HorizontalSortIcon" />
      </span>
    </button>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.sort-view {
  display: flex;
  align-items: center;
  gap: 8px;

  @media screen and (max-width: 1200px) {
    margin-left: auto;
  }

  &__btn {
    border: 1px solid var(--blue-100);
    border-radius: var(--br-btn);
    background-color: transparent;
    color: var(--blue);
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;

    @include laptop-bottom {
      width: 36px;
      height: 36px;
    }

    @include tablet-bottom {
      width: 32px;
      height: 32px;
    }

    &.active {
      background-color: var(--blue-0);
      border-color: var(--blue-0);
    }

    span {
      display: flex;
      align-items: center;
      justify-content: center;

      svg {
        width: 20px;
        height: 20px;

        @include laptop-bottom {
          width: 14px;
          height: 14px;
        }
      }
    }
  }
}
</style>
