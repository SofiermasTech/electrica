<script setup>
import { useAuthStore } from '@/shared/stores/auth.js'
import { ERRORS_TEXT } from '@/shared/constants/errors.js'
import { onMounted, reactive, ref } from 'vue'

defineOptions({ name: 'OrderForm' })

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  isLegal: false,
  inn: '',
  comments: '',
  city: '',
  address: '',
  consent: false,
})

const errors = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  isLegal: '',
  inn: '',
  comments: '',
  consent: '',
  city: '',
  address: '',
})
const isSubmitting = ref(false)
const authStore = useAuthStore()
const emit = defineEmits(['submit-success'])

function validateField(fieldName) {
  errors[fieldName] = ''

  switch (fieldName) {
    case 'firstName':
      if (!form.firstName.trim()) errors.firstName = 'Введите имя'
      break
    case 'lastName':
      if (!form.lastName.trim()) errors.lastName = 'Введите фамилию'
      break
    case 'email':
      if (!form.email.trim()) errors.email = 'Введите email'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        errors.email = ERRORS_TEXT.emailPattern
      break
    case 'phone':
      if (!form.phone.trim()) errors.phone = 'Введите номер телефона'
      else if (form.phone.length >= 10 && form.phone.length <= 12)
        errors.phone = ERRORS_TEXT.phoneLength
      break

    case 'inn':
      if (form.isLegal && !form.inn.trim()) errors.inn = 'Введите ИНН'
      else if (form.isLegal && !/^\+?\d{12,}$/.test(form.inn.replace(/\D/g, '')))
        errors.inn = 'ИНН не может быть больше 12 символов'
      break
    case 'city':
      if (!form.city.trim()) errors.city = 'Введите город доставки'
      else if (form.city.length < 2) errors.city = 'Город должен содержать минимум 2 символа'
      break
    case 'address':
      if (!form.address.trim()) errors.address = 'Введите адрес доставки'
      else if (form.address.length < 5) errors.address = 'Адрес должен содержать минимум 5 символов'
      break
    case 'consent':
      if (!form.consent) errors.consent = 'Необходимо согласие'
      break
  }
}

async function submitForm() {
  validateField('firstName')
  validateField('lastName')
  validateField('email')
  validateField('phone')
  validateField('isLegal')
  validateField('inn')
  validateField('legalAddress')
  validateField('consent')
  validateField('comments')
  validateField('city')
  validateField('address')

  let isValid = Object.values(errors).every((error) => !error)

  if (isValid) {
    isSubmitting.value = true

    const orderData = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone.replace(/\D/g, ''),
      inn: form.isLegal ? form.inn : null,
      comments: form.comments || null,
      city: form.city,
      address: form.address,
    }
    try {
      console.log('Отправка данных:', orderData)
      emit('submit-success', orderData)
      resetForm()
    } catch (error) {
      console.error('Ошибка при создании заказа:', error)
    } finally {
      isSubmitting.value = false
    }
  }
}

function resetForm() {
  Object.assign(form, {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    isLegal: '',
    inn: '',
    city: '',
    address: '',
    comments: '',
    consent: '',
  })

  Object.assign(errors, {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    isLegal: false,
    inn: '',
    city: '',
    address: '',
    comments: '',
    consent: false,
  })
  isSubmitting.value = false
}

onMounted(() => {
  if (authStore.isLoggedIn) {
    try {
      const user = authStore.getUser
      if (!user) return
      console.log(user)

      form.firstName = user.firstName || ''
      form.lastName = user.lastName || ''
      form.email = user.email || ''
      form.phone = user.phone || ''
    } catch (error) {
      console.error('Ошибка загрузки данных пользователя:', error)
    }
  }
})
</script>

<template>
  <section class="order-form">
    <form class="order-form__form" @submit.prevent="submitForm" novalidate>
      <fieldset class="order-form__fieldset">
        <legend class="order-form__title">Данные заказчика</legend>
        <div class="order-form__wrapper">
          <BaseInput
            type="text"
            placeholder="Имя"
            required
            v-model="form.firstName"
            :error="errors.firstName"
            @input="validateField('firstName')"
          />
          <BaseInput
            type="text"
            placeholder="Фамилия"
            required
            v-model="form.lastName"
            :error="errors.lastName"
            @input="validateField('lastName')"
          />
          <BaseInput
            type="email"
            placeholder="E-mail"
            required
            v-model="form.email"
            :error="errors.email"
            @input="validateField('email')"
          />
          <BaseInput
            type="tel"
            placeholder="Телефон"
            required
            v-model="form.phone"
            :error="errors.phone"
            @input="validateField('phone')"
          />
          <base-input
            type="checkbox"
            v-model="form.isLegal"
            :error="errors.isLegal"
            @change="validateField('isLegal')"
          >
            <template #label>
              <p>Я - юридическое лицо</p>
            </template>
          </base-input>
          <BaseInput
            v-if="form.isLegal"
            type="text"
            placeholder="ИНН"
            required
            v-model="form.inn"
            :error="errors.inn"
            @input="validateField('inn')"
          />
        </div>
      </fieldset>
      <fieldset class="order-form__fieldset">
        <legend class="order-form__title">Адрес доставки</legend>
        <div class="order-form__wrapper">
          <BaseInput
            type="text"
            placeholder="Город доставки"
            required
            v-model="form.city"
            :error="errors.city"
            @input="validateField('city')"
          />
          <BaseInput
            type="text"
            placeholder="Адрес доставки"
            required
            v-model="form.address"
            :error="errors.address"
            @input="validateField('address')"
          />
        </div>
      </fieldset>
      <fieldset class="order-form__fieldset">
        <legend class="order-form__title">Комментарии к заказу</legend>
        <base-input
          type="textarea"
          placeholder="Оставьте свой комментарий"
          v-model="form.comments"
          :error="errors.comments"
        />
        <base-input
          type="checkbox"
          required
          v-model="form.consent"
          :error="errors.consent"
          @change="validateField('consent')"
        >
          <template #label>
            <p>Я согласен/на на обработку персональных данных</p>
          </template>
        </base-input>
        <base-button type="submit" :disabled="isSubmitting">
          <span>Отправить заявку</span>
        </base-button>
      </fieldset>
    </form>
  </section>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.order-form {
  &__form {
    display: flex;
    flex-direction: column;
    gap: clamp(30px, 2.8vw, 56px);
  }

  &__title {
    margin-bottom: 24px;
    font-weight: 600;
    @include fluid-text(24, 14);
    line-height: 110%;

    @include tablet-bottom {
      margin-bottom: 16px;
    }
  }

  &__wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;

    @include laptop-bottom {
      gap: 12px;
    }

    @include mobile {
      display: flex;
      flex-direction: column;
    }

    &--delivery {
      display: flex;
      margin-bottom: 12px;
      position: relative;
    }
  }

  .base-input-label--checkbox {
    grid-column: span 2;

    .base-input__error {
      left: 36px;
    }
  }

  .base-input-label--radio {
    max-width: clamp(180px, 14vw, 265px);
    width: 100%;
    padding: clamp(12px, 1vw, 20px);
    border: 1px solid var(--blue-100);
    border-radius: 4px;
    display: grid;
    grid-template-columns: auto 1fr;
    justify-content: flex-start;
    align-items: center;
    column-gap: 12px;
    row-gap: 4px;

    @include laptop-bottom {
      column-gap: 8px;
    }

    @include mobile {
      max-width: 100%;
    }
  }

  .base-input__radio-name {
    font-weight: 500;
    @include fluid-text(16, 10);
    color: var(--black);

    //   @include tablet-bottom {
    //   align-self: flex-start;
    // }

    @include mobile {
      font-size: 12px;
    }
  }

  .base-input__radio-text {
    font-weight: 400;
    @include fluid-text(16, 10);
    color: var(--grey-200);
  }

  .base-button {
    margin-top: 24px;
    width: 100%;

    @include tablet {
      margin-top: 16px;
    }
  }

  .base-input__error {
    bottom: -14px;
    left: 18px;
  }
}
</style>
