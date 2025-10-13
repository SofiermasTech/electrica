<template>
  <div class="email-confirmation">
    <h2>Подтверждение email</h2>
    <p v-if="isLoading">Подтверждение...</p>
    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="success">Email успешно подтвержден! Перенаправляем...</p>
  </div>
</template>

<script>
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'

export default {
  name: 'EmailConfirmation',
  data() {
    return {
      authStore: useAuthStore(),
      popupStore: usePopupStore(),
      isLoading: true,
      error: '',
      success: false,
    }
  },
  async mounted() {
    const uuid = this.$route.params.uuid
    console.log('[EmailConfirmation] Processing uuid:', uuid)

    if (!uuid) {
      this.error = 'Неверная ссылка подтверждения'
      this.isLoading = false
      return
    }
    try {
      const response = await this.authStore.confirmEmail(uuid)
      console.log('[EmailConfirmation] Confirmation response:', response)

      this.success = true

      setTimeout(() => {
        this.$router.push({
          name: 'HomePage',
          query: { emailConfirmed: 'true' },
        })
      }, 2000)
    } catch (error) {
      console.error('[EmailConfirmation] Error confirming email:', error.response?.data || error)

      if (error.response?.status === 400) {
        this.error = 'Срок действия ссылки истек или она больше не активна'
      } else {
        this.error = error.response?.data?.message || 'Ошибка при подтверждении email'
      }
    } finally {
      this.isLoading = false
    }
  },
}
</script>

<style lang="scss">
.email-confirmation {
  max-width: 600px;
  margin: 50px auto;
  text-align: center;
}
.error {
  color: red;
}
</style>
