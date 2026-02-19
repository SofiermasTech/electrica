<script setup>
import api from '@/api'
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/shared/stores/auth.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import BaseButtonForgotPass from '@/shared/ui/BaseButtonForgotPass.vue'
import { ERRORS_TEXT } from '@/shared/constants/errors.js'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'

defineOptions({ name: 'PersonalProfile' })

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  tel: '',
  oldPassword: '',
  newPassword: '',
  confirmNewPassword: '',
})
const initialForm = reactive({
  firstName: '',
  lastName: '',
  email: '',
  tel: '',
  oldPassword: '',
  newPassword: '',
  confirmNewPassword: '',
})
const errors = reactive({
  firstName: '',
  lastName: '',
  email: '',
  tel: '',
  oldPassword: '',
  newPassword: '',
  confirmNewPassword: '',
})

const authStore = useAuthStore()
const popupStore = usePopupStore()
const isSubmitting = ref(false)
const router = useRouter()

const hasChanges = computed(() => {
  return Object.keys(form).some((key) => form[key] !== initialForm[key])
})

function validateField(field) {
  const value = form[field]
  errors[field] = ''

  if (['firstName', 'lastName', 'email', 'tel'].includes(field) && !value) {
    errors[field] = ERRORS_TEXT.empty
    return
  }

  switch (field) {
    case 'firstName':
    case 'lastName':
      if (value.length < 2) {
        errors[field] = ERRORS_TEXT.nameLength
      }
      break
    case 'email':
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errors[field] = ERRORS_TEXT.emailPattern
      }
      break
    case 'tel':
      if (!value.replace(/\D/g, '').length >= 11 && value.replace(/\D/g, '').length <= 12) {
        errors[field] = ERRORS_TEXT.phoneLength
      }
      break
    case 'oldPassword':
      if (form.newPassword && !value) {
        errors[field] = ERRORS_TEXT.resetPassEmpty
      } else if (value && value.length < 8) {
        errors[field] = ERRORS_TEXT.passLenght
      }
      break
    case 'newPassword':
      if (value && value.length < 8) {
        errors[field] = ERRORS_TEXT.passLenght
      } else if (value && value === form.oldPassword) {
        errors[field] = 'Новый пароль не должен совпадать с текущим'
      }
      break
    case 'confirmNewPassword':
      if (form.newPassword && value !== form.newPassword) {
        errors[field] = ERRORS_TEXT.passConfirm
      }
      break
  }
}

async function saveField(field) {
  // Email обновляется через попап
  if (field === 'email') return

  validateField(field)
  if (errors[field]) return

  try {
    const apiField = field === 'tel' ? 'phone' : field
    const updateData = { [apiField]: form[field] }

    const response = await api.patch('api/client', updateData)

    authStore.user = {
      ...authStore.getUser,
      ...response.data,
    }
    localStorage.setItem('authUser', JSON.stringify(authStore.user))
    initialForm[field] = form[field]
    errors[field] = ''
    // console.log('Поле успешно обновлено:', field)
  } catch (error) {
    console.error('Ошибка при обновлении поля:', field, error.message)
    console.error('Ошибка.response:', error.response)
    errors[field] = ERRORS_TEXT.dataSaveError
  }
}

async function submitForm() {
  isSubmitting.value = true

  let hasUserDataChanges = false
  let hasPasswordChanges = false

  // Проверяем изменения в данных пользователя
  const userFields = ['firstName', 'lastName', 'tel']
  const changedUserData = {}

  userFields.forEach((field) => {
    if (form[field] !== initialForm[field]) {
      validateField(field)
      if (!errors[field]) {
        const apiField = field === 'tel' ? 'phone' : field
        changedUserData[apiField] = form[field]
        hasUserDataChanges = true
      }
    }
  })

  // Проверяем изменения в паролях
  if (form.newPassword || form.confirmNewPassword || form.oldPassword) {
    validateField('oldPassword')
    validateField('newPassword')
    validateField('confirmNewPassword')
    if (!errors.oldPassword && !errors.newPassword && !errors.confirmNewPassword) {
      hasPasswordChanges = true
    }
  }

  if (
    errors.firstName ||
    errors.lastName ||
    errors.email ||
    errors.tel ||
    errors.oldPassword ||
    errors.newPassword ||
    errors.confirmNewPassword
  ) {
    isSubmitting.value = false
    return
  }

  try {
    // Сохраняем данные пользователя, если они изменились
    if (hasUserDataChanges) {
      const response = await api.patch('api/client', changedUserData)

      authStore.user = {
        ...authStore.getUser,
        ...response.data,
      }
      localStorage.setItem('authUser', JSON.stringify(authStore.user))

      userFields.forEach((f) => {
        initialForm[f] = form[f]
      })
    }

    // Сохраняем пароль, если заполнены поля
    if (hasPasswordChanges) {
      await authStore.updatePassword({
        oldPassword: form.oldPassword,
        newPassword: form.newPassword,
      })

      // Очищаем поля паролей
      form.oldPassword = ''
      form.newPassword = ''
      form.confirmNewPassword = ''
      errors.oldPassword = ''
      errors.newPassword = ''
      errors.confirmNewPassword = ''
    }

    // Показываем попап в зависимости от типа изменений
    if (hasUserDataChanges) {
      popupStore.showPopup('BaseSuccessPopup', {
        isVisible: true,
        title: POPUP_TEXTS.success.changeDataTitle,
        subtitle: POPUP_TEXTS.success.changeDataSubtitle,
      })
    } else if (hasPasswordChanges) {
      popupStore.showPopup('BaseSuccessPopup', {
        isVisible: true,
        title: POPUP_TEXTS.success.resetPassTitle,
        subtitle: POPUP_TEXTS.success.resetPassSubtitle,
      })
    }
  } catch (error) {
    console.error('[submitForm] Ошибка:', error)
    if (hasPasswordChanges && error.response?.status === 401) {
      errors.oldPassword = 'Неверный текущий пароль'
    } else {
      const errorMessage = hasPasswordChanges ? ERRORS_TEXT.passResetErr : ERRORS_TEXT.dataSaveError
      errors[hasPasswordChanges ? 'newPassword' : 'email'] = errorMessage
    }
  } finally {
    isSubmitting.value = false
  }
}

function openEmailChangePopup() {
  popupStore.showPopup('EmailChangePopup', {
    isVisible: true,
    title: 'Введите новую почту',
    subtitle: 'Вам будет выслана ссылка для подтверждения вашей почты',
    mode: 'change',
  })
}

function openChangePassPopup() {
  popupStore.showPopup('EmailChangePopup', {
    isVisible: true,
    title: POPUP_TEXTS.resetPass.title,
    subtitle: POPUP_TEXTS.resetPass.subtitle,
  })
}

onMounted(async () => {
  if (!authStore.isLoggedIn) {
    router.push({ name: 'HomePage' })
    return
  }

  try {
    const user = authStore.getUser

    if (user?.email) {
      Object.assign(form, {
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        tel: user.phone || '',
        oldPassword: '',
        newPassword: '',
        confirmNewPassword: '',
      })

      Object.assign(initialForm, { ...form })
    } else {
      console.error('[PersonalProfile] Invalid user data:', user)
      errors.email = 'Ошибка загрузки данных пользователя'
    }
  } catch (error) {
    console.error('[PersonalProfile] Error accessing user data:', error)
    errors.email = error.response?.data?.message || 'Ошибка загрузки данных пользователя'
  }
})
</script>

<template>
  <section class="profile">
    <form class="order-form__form" @submit.prevent="submitForm" novalidate>
      <fieldset class="order-form__fieldset profile__wrapper">
        <legend class="order-form__title">Данные пользователя</legend>
        <div class="order-form__wrapper">
          <BaseInput
            type="text"
            placeholder="Имя"
            required
            v-model="form.firstName"
            :error="errors.firstName"
            @input="validateField('firstName')"
            @save="saveField('firstName', $event)"
          />
          <BaseInput
            type="text"
            placeholder="Фамилия"
            required
            v-model="form.lastName"
            :error="errors.lastName"
            @input="validateField('lastName')"
            @save="saveField('lastName', $event)"
          />
          <BaseInput
            type="email"
            placeholder="E-mail"
            required
            v-model="form.email"
            :error="errors.email"
            @input="validateField('email')"
            @click="openEmailChangePopup"
          />
          <BaseInput
            type="tel"
            placeholder="Телефон"
            required
            v-model="form.tel"
            :error="errors.tel"
            @input="validateField('tel')"
            @save="saveField('tel', $event)"
          />
        </div>
      </fieldset>
      <fieldset class="order-form__fieldset">
        <legend class="order-form__title">Изменение пароля</legend>
        <div class="order-form__wrapper">
          <div class="order-form__wrapper-passwords">
            <BaseInput
              type="password"
              placeholder="Введите текущий пароль"
              v-model="form.oldPassword"
              :error="errors.oldPassword"
              @input="validateField('oldPassword')"
            />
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
            <BaseButtonForgotPass @click="openChangePassPopup" />
          </div>
        </div>
      </fieldset>
      <base-button
        type="submit"
        :disabled="!hasChanges || isSubmitting"
        :class="{ disabled: !hasChanges || isSubmitting }"
        ><span>Сохранить изменения</span></base-button
      >
    </form>
  </section>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.profile {
  max-width: 75%;
  width: 100%;

  @include tablet {
    max-width: 85%;
  }

  @include tablet-bottom {
    max-width: 100%;
  }

  .order-form__wrapper-passwords {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;

    @include laptop-bottom {
      gap: 12px;
    }
  }

  // .order-form__pass-reset {
  //   padding: 12px;
  //   background-color: transparent;
  //   border: none;
  //   font-weight: 600;
  //   @include fluid-text(14, 10);
  //   text-align: center;
  //   color: var(--blue);
  // }

  .base-input-label::after {
    display: none;
  }

  .base-button {
    width: 100%;

    &.disabled {
      background-color: var(--blue-100);

      span {
        color: var(--blue-300);
      }
    }
  }
}
</style>
