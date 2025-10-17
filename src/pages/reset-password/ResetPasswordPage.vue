<template>
  <div class="reset-password">
    <h2>Смена пароля</h2>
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

<script>
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'

export default {
  name: 'ResetPassword',
  data() {
    return {
      authStore: useAuthStore(),
      popupStore: usePopupStore(),
      isLoading: true,
      error: '',
      success: false,
      form: {
        newPassword: '',
        confirmNewPassword: '',
      },
      errors: {
        newPassword: '',
        confirmNewPassword: '',
      },
      isSubmitting: false,
    }
  },
  computed: {
    hasChanges() {
      return (
        this.form.newPassword.length >= 8 && this.form.newPassword === this.form.confirmNewPassword
      )
    },
  },

  methods: {
    validateField(field) {
      const { newPassword, confirmNewPassword } = this.form
      if (field === 'newPassword') {
        if (!newPassword) {
          this.errors.newPassword = 'Введите пароль'
        } else if (newPassword.length < 8) {
          this.errors.newPassword = 'Пароль должен содержать минимум 8 символов'
        } else {
          this.errors.newPassword = ''
        }
      }
      if (field === 'confirmNewPassword') {
        if (!confirmNewPassword) {
          this.errors.confirmNewPassword = 'Повторите пароль'
        } else if (confirmNewPassword !== newPassword) {
          this.errors.confirmNewPassword = 'Пароли не совпадают'
        } else {
          this.errors.confirmNewPassword = ''
        }
      }
    },
    async submitForm() {
      if (!this.hasChanges) return
      this.isSubmitting = true
      this.error = ''
      const { newPassword } = this.form
      const uuid = this.$route.params.uuid
      try {
        console.log('[PasswordReset] Submitting new password:', { uuid, newPassword })
        await this.authStore.setNewPassword({ uuid, password: newPassword })
        this.success = false
        this.popupStore.showPopup('BaseSuccessPopup', {
          title: 'Пароль успешно изменён',
          subtitle: 'Теперь вы можете войти с новым паролем.',
          isVisible: true,
        })
        setTimeout(() => {
          this.$router.push({ name: 'HomePage' })
        }, 5000)
      } catch (error) {
        console.error('[PasswordReset] Error submitting form:', error)
        this.error = error.response?.data?.message || 'Ошибка при смене пароля'
      } finally {
        this.isSubmitting = false
      }
    },
  },
  async mounted() {
    const uuid = this.$route.params.uuid
    console.log('[PasswordReset] Processing uuid:', uuid)
    if (!uuid) {
      this.error = 'Неверная ссылка смены пароля'
      this.isLoading = false
      return
    }
    try {
      this.success = true
    } catch (error) {
      console.error('[PasswordReset] Invalid UUID:', error)
      this.error = 'Ссылка недействительна или истекла'
    } finally {
      this.isLoading = false
    }
  },
}
</script>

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
