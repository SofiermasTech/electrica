<script setup>
import { usePopupStore } from '@/shared/stores/popup.js'
import { lockScroll, unlockScroll } from '@/shared/config/scrollLock.js'
import LoginPopup from '@/widgets/login-popup/LoginPopup.vue'
import LogoutPopup from '@/widgets/logout-popup/LogoutPopup.vue'
import CallbackPopup from '@/widgets/callback-popup/CallbackPopup.vue'
import BaseSuccessPopup from '@/shared/ui/BaseSuccessPopup.vue'
import FiltersPopup from '@/widgets/filters-popup/FiltersPopup.vue'
import EmailChangePopup from '@/widgets/email-change-popup/EmailChangePopup.vue'
import { computed, onBeforeUnmount, watch } from 'vue'

defineOptions({ name: 'PopupManager' })

const popupStore = usePopupStore()
const currentPopupName = computed(() => popupStore.currentPopupName)
const currentPopupProps = computed(() => popupStore.currentPopupProps)
const isPopupVisible = computed(() => popupStore.isPopupVisible)

const popupComponents = {
  LoginPopup,
  LogoutPopup,
  CallbackPopup,
  BaseSuccessPopup,
  FiltersPopup,
  EmailChangePopup,
}

watch(isPopupVisible, (newValue) => {
  if (newValue) {
    lockScroll()
  } else {
    unlockScroll()
  }
})

function hidePopup() {
  popupStore.hidePopup()
}

onBeforeUnmount(() => {
  if (isPopupVisible.value) {
    unlockScroll()
  }
})
</script>

<template>
  <component
    v-if="isPopupVisible"
    :is="popupComponents[currentPopupName]"
    v-bind="currentPopupProps"
    @close="hidePopup"
  />
</template>

<style scoped lang="scss"></style>
