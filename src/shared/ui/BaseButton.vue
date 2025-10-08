<template>
  <button class="base-button" :type="type">
    <slot></slot>
    <slot v-if="isLoading" name="loader">
      <div class="base-button__loading">
        <BaseIcon class="base-button__loading-icon" name="SpinnerIcon" />
      </div>
    </slot>
  </button>
</template>
<script>
export default {
  name: 'BaseButton',
  props: {
    type: {
      type: String,
      default: 'button',
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
  },
}
</script>
<style lang="scss">
@import '@/assets/styles/utils.scss';

.base-button {
  width: fit-content;
  border-radius: 500px;
  padding: 14px 20px;
  background-color: var(--blue);
  border: none;
  font-weight: 500;
  font-size: 12px;
  color: var(--white);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  span {
    color: var(--white);
  }

  @include laptop {
    font-size: 10px;
  }

  @include laptop-bottom {
    padding: 12px 16px;
  }

  &__loading {
    width: 16px;
    height: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  &__loading-icon {
    animation: rotate 1200ms infinite;
    width: 100%;
    color: var(--white);
  }

  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
}
</style>
