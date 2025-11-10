<template>
  <BasePopup :is-visible="isVisible">
    <template #title>
      <h2 class="base-popup__title">Заказать звонок</h2>
    </template>
    <template #popup-content>
      <BaseForm :fields="formFields" @close="closePopup" @submit-success="handleSubmit" />
    </template>
  </BasePopup>
</template>

<script>
import api from '@/api'
import { usePopupStore } from '@/shared/stores/popup.js'

export default {
  name: 'CallbackPopup',
  data() {
    return {
      isVisible: false,
      isLoading: false,
      popupStore: usePopupStore(),
      formFields: [
        {
          name: 'name',
          type: 'text',
          placeholder: 'Имя',
          required: true,
          rules: [
            {
              validator: (value) => value.length >= 2,
              message: 'Имя должно содержать минимум 2 символа',
            },
            {
              validator: (value) => /^[a-zA-Zа-яА-Я]+$/.test(value),
              message: 'Имя может содержать только буквы',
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
              validator: (v) => /^\+?\d{10,}$/.test(v),
              message: 'Номер должен содержать минимум 10 цифр',
            },
          ],
        },
        {
          name: 'checkbox',
          type: 'checkbox',
          required: true,
          label: 'Я согласен/на на обработку персональных данных',
        },
      ],
    }
  },
  methods: {
    closePopup() {
      this.popupStore.hidePopup()
    },
    async handleSubmit(formData) {
      try {
        this.isLoading = true

        const payload = {
          name: formData.name,
          phone: formData.phone,
        }

        await api.post('/api/contact-form', payload)

        this.popupStore.showPopup('BaseSuccessPopup', {
          isVisible: true,
          title: 'Заявка успешно оформлена!',
          subtitle: 'Наш менеджер свяжется с вами в ближайшее время',
        })

        this.popupStore.lockScroll()
      } catch (error) {
        console.error('Ошибка при отправке формы:', error)
      } finally {
        this.isLoading = false
      }
    },
  },
}
</script>

<style lang="scss"></style>
