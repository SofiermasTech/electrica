<script setup>
import { computed, ref } from 'vue'
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import BaseButtonForgotPass from '@/shared/ui/BaseButtonForgotPass.vue'
import { loginFields, registrationFields } from '@/shared/config/loginFields.js'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'

defineOptions({ name: 'LoginPopup' })

defineProps({
  isVisible: {
    type: Boolean,
    default: false,
  },
})

const authStore = useAuthStore()
const popupStore = usePopupStore()
const isLoading = ref(false)
const currentForm = ref('login')

const FORM_TYPES = {
  LOGIN: 'login',
  REGISTRATION: 'registration',
}

const currentFields = computed(() => {
  return currentForm.value === FORM_TYPES.LOGIN ? loginFields : registrationFields
})

function closePopup() {
  currentForm.value = FORM_TYPES.LOGIN
  authStore.clearError()
  popupStore.hidePopup()
}
async function handleSubmitSuccess(formData) {
  isLoading.value = true
  authStore.clearError()

  try {
    if (currentForm.value === FORM_TYPES.LOGIN) {
      const res = await authStore.login(formData)
      console.log(res.success)
      if (res.success === true) {
        closePopup()
      }
      console.trace('Закрытие попапа инициировано здесь: 1')
    } else {
      const res = await authStore.register(formData)

      if (res.success === true) {
        popupStore.showPopup('BaseSuccessPopup', {
          isVisible: true,
          title: POPUP_TEXTS.success.regTitle,
          subtitle: POPUP_TEXTS.success.regSubtitle,
        })
      }
    }
  } catch (error) {
    console.error('Ошибка:', error)
  } finally {
    isLoading.value = false
  }
}

function toggleForm() {
  authStore.clearError()
  currentForm.value = currentForm.value === FORM_TYPES.LOGIN ? FORM_TYPES.REGISTRATION : FORM_TYPES.LOGIN
}

function openChangePassPopup() {
  popupStore.showPopup('EmailChangePopup', {
    isVisible: true,
    title: POPUP_TEXTS.resetPass.title,
    subtitle: POPUP_TEXTS.resetPass.subtitle,
    mode: 'reset',
  })
}
</script>

<template>
  <BasePopup
    :is-visible="isVisible"
    :custom-class="currentForm === FORM_TYPES.LOGIN ? 'login-popup' : 'reg-popup'"
    @close="closePopup"
  >
    <template #title>
      <h2 class="base-popup__title">
        {{ currentForm === FORM_TYPES.LOGIN ? 'Вход в аккаунт' : 'Регистрация' }}
      </h2>
    </template>
    <template v-if="currentForm === FORM_TYPES.REGISTRATION" #subtitle>
      <p class="reg-popup__subtitle">
        Для подтверждения почты, вам будет выслана ссылка. Пожалуйста, проверьте свой почтовый адрес
        и перейдите по ней
      </p>
    </template>
    <template #popup-content>
      <div v-if="authStore.getError" class="form-error-message">{{ authStore.getError }}</div>
      <BaseForm
        :fields="currentFields"
        :key="currentForm"
        @submit-success="handleSubmitSuccess"
        :is-loading="isLoading"
        :button-text="currentForm === FORM_TYPES.LOGIN ? 'Войти' : 'Отправить'"
      />
      <BaseButtonForgotPass v-if="currentForm === FORM_TYPES.LOGIN" @click="openChangePassPopup" />
      <button class="login-popup__btn-reg" type="button" @click="toggleForm">
        {{ currentForm === FORM_TYPES.LOGIN ? 'Нет аккаунта?' : 'Уже есть аккаунт?' }}
      </button>
    </template>
  </BasePopup>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.login-popup {
  &__btn-reg {
    width: 100%;

    background-color: transparent;
    border: none;
    font-weight: 600;
    @include fluid-text(16, 12);
    text-align: center;
    color: var(--blue) !important;

    @include tablet {
      padding-top: 8px;
    }
  }

  .btn-forgot-pass {
    width: 100%;
    padding-block: 24px;
    color: var(--blue) !important;
    @include fluid-text(16, 12);

    @include tablet {
      padding-block: 20px 8px;
    }
  }
}

.reg-popup {
  .base-popup__title {
    margin-bottom: 12px;
  }

  &__subtitle {
    margin-bottom: 32px;
    max-width: 460px;
    font-size: 14px;
    color: var(--grey-200);

    @include tablet {
      font-size: 12px;
      margin-bottom: 24px;
    }
  }

  .popup-form {
    display: grid;
    grid-template-columns: 1fr 1fr;

    @include mobile {
      grid-template-columns: 1fr;
    }

    .base-input-label.base-input-label--checkbox,
    .popup-form__btn-submit.base-button {
      grid-column: span 2;

      @include mobile {
        grid-column: span 1;
      }
    }
  }

  .login-popup__btn-reg {
    margin-top: 16px;
  }
}

.form-error-message {
  @include fluid-text(14, 10);
  color: var(--red);
  margin-top: -20px;
  margin-bottom: 12px;
}

// input[type='password'] {
//   .base-input__error {
//     position: static;
//   }
// }
</style>
