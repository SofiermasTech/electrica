<script setup>
defineOptions({ name: 'BaseButtonFotgotPass' })
</script>

<template>
  <button class="btn-forgot-pass" type="button" @click="openChangePassPopup">
    <span>Забыли пароль?</span>
  </button>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.btn-forgot-pass {
  padding: 12px;
  background-color: transparent;
  border: none;
  font-weight: 600;
  @include fluid-text(14, 10);
  text-align: center;

  span {
    color: var(--blue);
  }
}
</style>
