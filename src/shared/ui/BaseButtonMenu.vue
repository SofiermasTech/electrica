<script setup>
import { usePopupStore } from '@/shared/stores/popup.js'

defineOptions({ name: 'BaseButtonMenu' })

defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
})

const popupStore = usePopupStore()

function toggleMobMenu() {
  if (popupStore.currentPopupName === 'MenuNavMobile') {
    popupStore.hidePopup()
  } else {
    popupStore.showPopup('MenuNavMobile', {})
  }
}
</script>

<template>
  <button
    class="btn-menu"
    type="button"
    :class="{ 'active-open': isOpen, 'active-page': isActive }"
    @click="toggleMobMenu"
  >
    <span class="btn-menu__icon">
      <BaseIcon name="BurgerIcon" />
    </span>
  </button>
</template>

<style lang="scss">
.btn-menu {
  all: initial;
  background-color: var(--white);
  border-radius: var(--br-btn);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--black);

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      width: 13px;
      height: 13px;
    }
  }
}
</style>
