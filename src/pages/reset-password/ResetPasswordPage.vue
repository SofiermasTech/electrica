<script setup>
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ERRORS_TEXT } from '@/shared/constants/errors.js'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'

defineOptions({ name: 'ResetPassword' })

const authStore = useAuthStore()
const popupStore = usePopupStore()
const isLoading = ref(true)
const error = ref('')
const success = ref(false)
const form = ref({
  newPassword: '',
  confirmNewPassword: '',
})
const errors = ref({
  newPassword: '',
  confirmNewPassword: '',
})
const isSubmitting = ref(false)
const route = useRoute()
const router = useRouter()

const hasChanges = computed(() => {
  return (
    form.value.newPassword.length >= 8 &&
    form.value.newPassword === form.value.confirmNewPassword &&
    form.value.newPassword.trim() !== ''
  )
})

function validateField(field) {
  const { newPassword, confirmNewPassword } = form.value
  if (field === 'newPassword') {
    if (!newPassword.trim()) {
      errors.value.newPassword = ERRORS_TEXT.resetPassEmpty
    } else if (newPassword.length < 8) {
      errors.value.newPassword = ERRORS_TEXT.passLenght
    } else {
      errors.value.newPassword = ''
    }
  }
  if (field === 'confirmNewPassword') {
    if (!confirmNewPassword.trim()) {
      errors.value.confirmNewPassword = ERRORS_TEXT.repeatPass
    } else if (confirmNewPassword !== newPassword) {
      errors.value.confirmNewPassword = ERRORS_TEXT.passConfirm
    } else {
      errors.value.confirmNewPassword = ''
    }
  }
}

async function submitForm() {
  if (!hasChanges.value) return

  isSubmitting.value = true
  error.value = ''

  const { newPassword } = form.value
  const uuid = route.params.uuid

  try {
    // console.log('[PasswordReset] Submitting new password:', { uuid, newPassword })
    await authStore.setNewPassword({ uuid, password: newPassword })
    success.value = false
    popupStore.showPopup('BaseSuccessPopup', {
      title: POPUP_TEXTS.success.resetPassTitle,
      subtitle: POPUP_TEXTS.success.resetPassSubtitle,
      isVisible: true,
    })
    setTimeout(() => {
      router.push({ name: 'HomePage' })
    }, 5000)
  } catch (error) {
    console.error('[PasswordReset] Error submitting form:', error)
    error.value = error.response?.data?.message || ERRORS_TEXT.passResetErr
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  const uuid = route.params.uuid
  // console.log('[PasswordReset] Processing uuid:', uuid)

  if (!uuid) {
    error.value = ERRORS_TEXT.linkPassError
    isLoading.value = false
    return
  }

  try {
    success.value = true
  } catch (error) {
    console.error('[PasswordReset] Invalid UUID:', error)
    error.value = ERRORS_TEXT.linkInvalid
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="reset-password">
    <!-- <h2>Смена пароля</h2> -->
    <p v-if="isLoading">Загрузка...</p>
    <p v-if="error" class="error">{{ error }}</p>
    <div v-if="success">
      <form class="order-form__form" @submit.prevent="submitForm" novalidate>
        <fieldset class="order-form__fieldset">
          <legend class="order-form__title">Введите новый пароль</legend>
          <div class="order-form__wrapper-passwords">
            <BaseInput
              type="password"
              placeholder="Введите новый пароль"
              v-model="form.newPassword"
              :error="errors.newPassword"
              @input="validateField('newPassword')"
            />
            <BaseInput
              type="password"
              placeholder="Повторите новый пароль"
              v-model="form.confirmNewPassword"
              :error="errors.confirmNewPassword"
              @input="validateField('confirmNewPassword')"
            />
          </div>
        </fieldset>
        <base-button
          type="submit"
          :disabled="!hasChanges || isSubmitting"
          :class="{ disabled: !hasChanges || isSubmitting }"
          ><span>Сохранить изменения</span></base-button
        >
      </form>
    </div>
  </div>
</template>

<style lang="scss">
.reset-password {
  max-width: 600px;
  margin: 50px auto;
  text-align: center;

  .order-form__fieldset {
    max-width: 70%;
    width: 100%;
  }

  .order-form__wrapper-passwords {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
}
.error {
  color: red;
}
</style>
