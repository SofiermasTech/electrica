<template>
  <button type="button" class="btn-close-popup">
    <BaseIcon name="CloseIcon" />
  </button>
</template>

<script setup>
defineOptions({ name: 'BaseButtonClosePopup' })
</script>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.btn-close-popup {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  position: absolute;
  top: -28px;
  right: -24px;

  @include tablet-bottom {
    width: 24px;
    height: 24px;
    top: -20px;
    right: -20px;
  }

  svg {
    width: 10px;
    height: 10px;

    @include tablet-bottom {
      width: 8px;
      height: 8px;
    }
  }
}
</style>
