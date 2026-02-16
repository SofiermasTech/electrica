<script setup>
import { useAuthStore } from '@/shared/stores/auth.js'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ERRORS_TEXT } from '@/shared/constants/errors.js'

defineOptions({ name: 'EmailConfirmation' })

const authStore = useAuthStore()
const isLoading = ref(true)
const error = ref('')
const success = ref(false)
const route = useRoute()
const router = useRouter()

onMounted(async () => {
  const uuid = route.params.uuid
  console.log('[EmailConfirmation] Processing uuid:', uuid)

  if (!uuid) {
    error.value = ERRORS_TEXT.linkConfirmError
    isLoading.value = false
    return
  }
  try {
    const response = await authStore.confirmEmail(uuid)
    console.log('[EmailConfirmation] Confirmation response:', response)

    success.value = true

    setTimeout(() => {
      router.push({
        name: 'HomePage',
        query: { emailConfirmed: 'true' },
      })
    }, 1500)
  } catch (error) {
    console.error('[EmailConfirmation] Error confirming email:', error.response?.data || error)

    if (error.response?.status === 400) {
      error.value = ERRORS_TEXT.linkInvalid
    } else {
      error.value = error.response?.data?.message || 'Ошибка при подтверждении email'
    }
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="email-confirmation">
    <h2>Подтверждение email</h2>
    <p v-if="isLoading">Подтверждение...</p>
    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="success">Email успешно подтвержден! Перенаправляем...</p>
  </div>
</template>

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
