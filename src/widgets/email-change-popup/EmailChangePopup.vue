<script setup>
import { usePopupStore } from '@/shared/stores/popup.js'
import { useAuthStore } from '@/shared/stores/auth.js'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'
import { ERRORS_TEXT } from '@/shared/constants/errors.js'
import { ref } from 'vue'

defineOptions({ name: 'EmailChangePopup' })

const { title, subtitle, mode } = defineProps({
  title: {
    type: String,
    default: '',
  },
  subtitle: {
    type: String,
    default: '',
  },
  mode: {
    type: String,
    default: 'reset',
  },
})

const isVisible = ref(false)
const popupStore = usePopupStore()
const authStore = useAuthStore()
const formData = ref({ email: '' })
const error = ref(null)

function closePopup() {
  popupStore.hidePopup()
  formData.value.email = ''
  error.value = null
}
async function handleSubmitSuccess(formData) {
  error.value = ''

  try {
    console.log('[EmailChangePopup] Sending request:', formData)
    if (mode === 'change' && !authStore.isLoggedIn) {
      throw new Error('Для смены email необходимо авторизоваться')
    }
    console.log('[EmailChangePopup] authStore:', authStore)
    let response
    if (mode === 'change') {
      try {
        response = await authStore.sendConfirmationLink(formData.email)
      } catch (err) {
        if (err.response?.status === 400) {
          error.value = ERRORS_TEXT.emailNew
        } else {
          error.value = ERRORS_TEXT.emailFormError
        }
        return
      }
    } else if (mode === 'reset') {
      try {
        response = await authStore.restorePassword(formData.email)
      } catch (err) {
        if (err.response?.status === 400) {
          const serverError = err.response.data

          if (serverError?.key === 'NONEXISTENT_USER') {
            error.value = ERRORS_TEXT.emailNotFound
          } else {
            error.value = ERRORS_TEXT.emailResetError
          }
        } else {
          error.value = ERRORS_TEXT.emailFormError
        }
        return
      }
    }

    console.log('[EmailChangePopup] Response from server:', response)
    closePopup()
    popupStore.showPopup('BaseSuccessPopup', {
      isVisible: true,
      title: POPUP_TEXTS.success.title,
      subtitle: POPUP_TEXTS.success.subtitleEmail,
    })

    // позже удалить
    // if (mode === 'change' && response.uuid) {
    //   console.log('[EmailChangePopup] Simulating email confirmation with uuid:', response.uuid)
    //   await authStore.confirmEmail(response.uuid, formData.email)
    // }

  } catch (error) {
    console.error('[EmailChangePopup] Error sending request:', error.response?.data || error)
    error.value = 'Ошибка при отправке запроса'
  }
}
</script>

<template>
  <BasePopup :is-visible="isVisible" class="email-change-popup">
    <template #title>
      <h2 class="base-popup__title">{{ title }}</h2>
    </template>
    <template #subtitle>
      <p class="base-popup__subtitle">{{ subtitle }}</p>
    </template>
    <template #popup-content>
      <BaseForm
        :fields="[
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
        ]"
        @close="closePopup"
        @submit-success="handleSubmitSuccess"
        buttonText="Отправить ссылку"
        :form-data="formData"
      />
      <div v-if="error" class="form-error-message">{{ error }}</div>
    </template>
  </BasePopup>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.email-change-popup {
  .base-popup__body {
    max-width: clamp(320px, 30vw, 450px);
  }
  .base-popup__title {
    @include fluid-text(24, 14);
    margin-bottom: clamp(10px, 1vw, 16px);
  }

  .base-popup__subtitle {
    margin-bottom: clamp(16px, 2.2vw, 24px);
    color: var(--grey-200);
    @include fluid-text(14, 10);
  }

  .base-input__btn-edit {
    display: none;
  }

  .form-error-message {
    margin-top: 8px;
    margin-bottom: 0;
  }
}
</style>
