<template>
  <button class="base-button-call" type="button" @click="openCallbackPopup">Заказать звонок</button>
</template>

<script setup>
import { usePopupStore } from '@/shared/stores/popup.js'

defineOptions({ name: 'BaseButtonCall' })

const popupStore = usePopupStore()

function openCallbackPopup() {
  popupStore.showPopup('CallbackPopup', {
    isVisible: true,
  })
}
</script>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.base-button-call {
  width: fit-content;
  padding: 0;
  padding-bottom: 1px;
  background-color: transparent;
  border: none;
  border-bottom: 1px solid var(--blue);
  @include fluid-text(14, 10);
  color: var(--blue) !important;
  text-decoration: none;
}
</style>
