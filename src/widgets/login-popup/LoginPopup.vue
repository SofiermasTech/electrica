<script setup>
import { computed, ref } from 'vue'
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import BaseButtonForgotPass from '@/shared/ui/BaseButtonForgotPass.vue'
import { ERRORS_TEXT } from '@/shared/constants/errors.js'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'

defineOptions({ name: 'LoginPopup' })

defineProps({
  isVisible: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['submit-success'])
const authStore = useAuthStore()
const popupStore = usePopupStore()
const isLoading = ref(false)

const currentForm = ref('login')
const baseForm = ref(null)
const loginFields = [
  { name: 'email', type: 'email', placeholder: 'E-mail', required: true },
  { name: 'password', type: 'password', placeholder: 'Пароль', required: true },
]

const registrationFields = [
  {
    name: 'firstName',
    type: 'text',
    placeholder: 'Имя',
    required: true,
    rules: [
      {
        validator: (value) => value.length >= 2,
        message: ERRORS_TEXT.nameLength,
      },
      {
        validator: (value) => /^[a-zA-Zа-яА-Я]+$/.test(value),
        message: ERRORS_TEXT.onlyCharacter,
      },
    ],
  },
  {
    name: 'lastName',
    type: 'text',
    placeholder: 'Фамилия',
    required: true,
    rules: [
      {
        validator: (value) => value.length >= 2,
        message: ERRORS_TEXT.nameLength,
      },
      {
        validator: (value) => /^[a-zA-Zа-яА-Я]+$/.test(value),
        message: ERRORS_TEXT.onlyCharacter,
      },
    ],
  },
  {
    name: 'email',
    type: 'email',
    placeholder: 'E-mail',
    required: true,
    rules: [
      {
        validator: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        message: ERRORS_TEXT.emailPattern,
      },
    ],
  },
  {
    name: 'phone',
    type: 'tel',
    placeholder: 'Телефон',
    required: true,
    rules: [
      {
        validator: (v) => {
          const clean = v.replace(/\D/g, '')
          return clean.length >= 11 && clean.length <= 12
        },
        message: ERRORS_TEXT.phoneLength,
      },
    ],
  },
  {
    name: 'password',
    type: 'password',
    placeholder: 'Пароль',
    required: true,
    rules: [
      {
        validator: (value) => value.length >= 8,
        message: ERRORS_TEXT.passLenght,
      },
      {
        validator: (value) =>
          /[A-ZА-Я]/.test(value) && /[0-9]/.test(value) && /[^A-ZА-Яa-zа-я0-9]/.test(value),
        message: ERRORS_TEXT.passCharacter,
      },
    ],
  },
  {
    name: 'confirmPassword',
    type: 'password',
    placeholder: 'Повторите пароль',
    required: true,
    rules: [
      {
        validator: (value, formData) => value === formData.password,
        message: ERRORS_TEXT.passConfirm,
      },
    ],
  },
  {
    name: 'checkbox',
    type: 'checkbox',
    required: true,
    label: 'Я согласен/на на обработку персональных данных',
  },
]

const currentFields = computed(() => {
  return currentForm.value === 'login' ? loginFields : registrationFields
})

function closePopup() {
  currentForm.value = 'login'
  authStore.clearError()
  popupStore.hidePopup()
}
async function handleSubmitSuccess(formData) {
  isLoading.value = true
  authStore.clearError()

  try {
    if (currentForm.value === 'login') {
      const res = await authStore.login(formData)

      if (res.success) {
        emit('submit-success')
        closePopup()
        console.log(res)
      }
    } else {
      await authStore.register(formData)

      popupStore.showPopup('BaseSuccessPopup', {
        isVisible: true,
        title: POPUP_TEXTS.success.regTitle,
        subtitle: POPUP_TEXTS.success.regSubtitle,
      })
    }
  } catch (error) {
    console.error('Ошибка:', error)
  } finally {
    isLoading.value = false
  }
}

function toggleForm() {
  authStore.clearError()
  currentForm.value = currentForm.value === 'login' ? 'registration' : 'login'

  // if (baseForm.value) {
  //   baseForm.resetForm()
  // }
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
    :custom-class="currentForm === 'login' ? 'login-popup' : 'reg-popup'"
    @close="closePopup"
  >
    <template #title>
      <h2 class="base-popup__title">
        {{ currentForm === 'login' ? 'Вход в аккаунт' : 'Регистрация' }}
      </h2>
    </template>
    <template v-if="currentForm === 'registration'" #subtitle>
      <p class="reg-popup__subtitle">
        Для подтверждения почты, вам будет выслана ссылка. Пожалуйста, проверьте свой почтовый адрес
        и перейдите по ней
      </p>
    </template>
    <template #popup-content>
      <div v-if="authStore.getError" class="form-error-message">{{ authStore.getError }}</div>
      <!-- <div v-if="isLoading" class="loading">Загрузка...</div> -->
      <BaseForm
        :fields="currentFields"
        :key="currentForm"
        ref="baseForm"
        @close="closePopup"
        @submit-success="handleSubmitSuccess"
        :is-loading="isLoading"
        :button-text="currentForm === 'login' ? 'Войти' : 'Отправить'"
      />
      <BaseButtonForgotPass v-if="currentForm === 'login'" @click="openChangePassPopup" />
      <button class="login-popup__btn-reg" type="button" @click="toggleForm">
        {{ currentForm === 'login' ? 'Нет аккаунта?' : 'Уже есть аккаунт?' }}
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
