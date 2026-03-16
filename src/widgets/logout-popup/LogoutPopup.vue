<script setup>
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import { useRouter } from 'vue-router'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'

defineOptions({ name: 'LogoutPopup' })

defineProps({
  isVisible: {
    type: Boolean,
    required: true,
  },
  redirectTo: {
    type: String,
    default: '/',
  },
})

const authStore = useAuthStore()
const popupStore = usePopupStore()
const router = useRouter()

function closePopup() {
  popupStore.hidePopup()
}

function logout() {
  authStore.logout()
  router.push({ name: 'HomePage' })
  closePopup()
}
</script>

<template>
  <BasePopup :is-visible="isVisible" :custom-class="'logout-popup'" @close="closePopup">
    <template #title>
      <h2 class="base-popup__title">{{ POPUP_TEXTS.logout.title }}</h2>
    </template>
    <template #popup-content>
      <div class="logout-popup__content">
        <p class="logout-popup__text">{{ POPUP_TEXTS.logout.text }}</p>
        <div class="logout-popup__wrapper-btn">
          <base-button class="logout-popup__btn-close" @click="closePopup">
            <span>Отменить</span>
          </base-button>
          <base-button class="logout-popup__btn-out" @click="logout">
            <span>Выйти</span>
          </base-button>
        </div>
      </div>
    </template>
  </BasePopup>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.logout-popup {
  &.base-popup__body {
    max-width: clamp(330px, 25vw, 450px);
  }
  .base-popup__title {
    max-width: 300px;
    margin-bottom: 12px;
    font-weight: 600;
    @include fluid-text(20, 14);
    line-height: 110%;
    color: var(--black);
  }

  &__text {
    margin-bottom: 24px;
    @include fluid-text(20, 14);
    line-height: 120%;
    color: var(--grey-200);
  }

  &__wrapper-btn {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    align-items: center;
  }

  &__btn-close {
    &.base-button {
      width: 100%;
      background-color: var(--white);
      border: 1px solid var(--blue-200);

      span {
        color: var(--black);
      }
    }
  }

  &__btn-out {
    &.base-button {
      width: 100%;
      background-color: var(--red);
    }
  }
}
</style>
