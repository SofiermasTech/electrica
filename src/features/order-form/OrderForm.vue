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
        <legend class="order-form__title">Способ доставки</legend>
        <div class="order-form__wrapper order-form__wrapper--delivery">
          <base-input
            type="radio"
            name="delivery"
            value="self"
            v-model="form.isSelfDelivery"
            @change="validateField('isSelfDelivery')"
          >
            <template #label>
              <p class="base-input__radio-name">Самовывоз</p>
              <span class="base-input__radio-text">г. Москва, Варшавское шоссе, 118к1, оф.45</span>
            </template>
          </base-input>
          <base-input
            type="radio"
            name="delivery"
            value="delivery"
            v-model="form.isSelfDelivery"
            @change="validateField('isSelfDelivery')"
          >
            <template #label>
              <p class="base-input__radio-name">Транспортная компания</p>
            </template>
          </base-input>
          <span v-if="errors.isSelfDelivery" class="base-input__error">{{
            errors.isSelfDelivery
          }}</span>
        </div>
        <div class="order-form__wrapper" v-if="form.isSelfDelivery === 'delivery'">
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

<script>
import { useCartStore } from '@/shared/stores/cart.js'
import { useCatalogStore } from '@/shared/stores/catalog.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import { useAuthStore } from '@/shared/stores/auth.js'

export default {
  name: 'OrderForm',
  data() {
    return {
      form: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        isLegal: false,
        inn: '',
        comments: '',
        isSelfDelivery: null,
        city: '',
        address: '',
        consent: false,
      },
      errors: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        isLegal: '',
        inn: '',
        isSelfDelivery: '',
        comments: '',
        consent: '',
        city: '',
        address: '',
      },
      isSubmitting: false,
      cartStore: useCartStore(),
      catalogStore: useCatalogStore(),
      authStore: useAuthStore(),
      popupStore: usePopupStore(),
    }
  },
  computed: {
    cartItemsWithDetails() {
      return this.cartStore.cartItems.map((item) => ({
        id: item.id,
        quantity: item.quantity,
        product: this.catalogStore.getProductById(item.id) || {},
      }))
    },
    totalAmount() {
      return this.cartItemsWithDetails.reduce(
        (total, item) => total + (item.product.price || 0) * item.quantity,
        0,
      )
    },
  },
  methods: {
    validateField(fieldName) {
      this.errors[fieldName] = ''

      switch (fieldName) {
        case 'firstName':
          if (!this.form.firstName.trim()) this.errors.firstName = 'Введите имя'
          break
        case 'lastName':
          if (!this.form.lastName.trim()) this.errors.lastName = 'Введите фамилию'
          break
        case 'email':
          if (!this.form.email.trim()) this.errors.email = 'Введите email'
          else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email))
            this.errors.email = 'Некорректный email'
          break
        case 'phone':
          if (!this.form.phone.trim()) this.errors.phone = 'Введите номер телефона'
          else if (!/^\+?\d{10,}$/.test(this.form.phone.replace(/\D/g, '')))
            this.errors.phone = 'Номер телефона должен содержать минимум 10 цифр'
          break
        case 'inn':
          if (this.form.isLegal && !this.form.inn.trim()) this.errors.inn = 'Введите ИНН'
          else if (this.form.isLegal && (!/^\+?\d{12,}$/.test(this.form.inn.replace(/\D/g, ''))))
            this.errors.inn = 'ИНН не может быть больше 12 символов'
          break
        case 'isSelfDelivery':
          if (this.form.isSelfDelivery === null)
            this.errors.isSelfDelivery = 'Выберите способ доставки'
          break
        case 'city':
          if (this.form.deliveryMethod === 'delivery' && !this.form.city.trim())
            this.errors.city = 'Введите город доставки'
          else if (this.form.deliveryMethod === 'delivery' && this.form.city.length < 2)
            this.errors.city = 'Город должен содержать минимум 2 символа'
          break
        case 'address':
          if (this.form.deliveryMethod === 'delivery' && !this.form.address.trim())
            this.errors.address = 'Введите адрес доставки'
          else if (this.form.deliveryMethod === 'delivery' && this.form.address.length < 5)
            this.errors.address = 'Адрес должен содержать минимум 5 символов'
          break
        case 'consent':
          if (!this.form.consent) this.errors.consent = 'Необходимо согласие'
          break
      }
    },
    async submitForm() {
      this.validateField('firstName')
      this.validateField('lastName')
      this.validateField('email')
      this.validateField('phone')
      this.validateField('isLegal')
      this.validateField('inn')
      this.validateField('legalAddress')
      this.validateField('isSelfDelivery')
      this.validateField('consent')
      this.validateField('comments')
      this.validateField('city')
      this.validateField('address')

      let isValid = Object.values(this.errors).every((error) => !error)

      if (isValid) {
        this.isSubmitting = true
        const orderData = {
          firstName: this.form.firstName,
          lastName: this.form.lastName,
          email: this.form.email,
          phone: this.form.phone,
          inn: this.form.isLegal ? this.form.inn : null,
          comments: this.form.comments || null,
          isSelfDelivery: this.form.isSelfDelivery === 'self',
          city: this.form.isSelfDelivery === 'self' ? null : this.form.city,
          address: this.form.isSelfDelivery === 'self' ? null : this.form.address,
        }
        try {
          console.log('Отправка данных:', orderData)
          // this.openSuccessPopup()
          this.$emit('submit-success', orderData)
          this.resetForm()
          // this.cartStore.clearCart()
        } catch (error) {
          console.error('Ошибка при создании заказа:', error)
        } finally {
          this.isSubmitting = false
        }
      }
    },
    openSuccessPopup() {
      this.popupStore.showPopup('BaseSuccessPopup', {
        isVisible: true,
        title: 'Заявка успешно оформлена!',
        subtitle: 'Наш менеджер свяжется с вами',
      })
    },
    resetForm() {
      this.errors = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        isLegal: '',
        inn: '',
        city: '',
        address: '',
        isSelfDelivery: '',
        comments: '',
        consent: '',
      }
      this.form = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        isLegal: false,
        inn: '',
        city: '',
        address: '',
        isSelfDelivery: null,
        comments: '',
        consent: false,
      }
      this.isSubmitting = false
    },
    getCartItemsData() {
      return this.cartItemsWithDetails.map((item) => ({
        name: item.product.name || 'Неизвестный товар',
        article: item.product.article || 'N/A',
        quantity: item.quantity,
        price: item.product.price || 0,
      }))
    },
  },
  async mounted() {
    if (this.authStore.isLoggedIn) {
      try {
        // const user = await this.authStore.fetchUser()
        // console.log(user)
        const user = this.authStore.getUser
        console.log(user)

        this.form.firstName = user.firstName || ''
        this.form.lastName = user.lastName || ''
        this.form.email = user.email || ''
        this.form.phone = user.phone || ''
      } catch (error) {
        console.error('Ошибка загрузки данных пользователя:', error)
      }
    }
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.order-form {
  &__form {
    display: flex;
    flex-direction: column;
    gap: clamp(30px, 2.8vw, 56px);
  }

  &__fieldset {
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
