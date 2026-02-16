<script setup>
import api from '@/api'
import { usePopupStore } from '@/shared/stores/popup.js'
import { POPUP_TEXTS } from '@/shared/constants/popupTexts.js'
import { ERRORS_TEXT } from '@/shared/constants/errors.js'
import { ref } from 'vue'

defineOptions({ name: 'CallbackPopup' })

const isVisible = ref(false)
const isLoading = ref(false)
const popupStore = usePopupStore()

const formFields = [
  {
    name: 'name',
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
    name: 'checkbox',
    type: 'checkbox',
    required: true,
    label: 'Я согласен/на на обработку персональных данных',
  },
]

function closePopup() {
  popupStore.hidePopup()
}

async function handleSubmit(formData) {
  try {
    isLoading.value = true

    const payload = {
      name: formData.name,
      phone: formData.phone.replace(/\D/g, ''),
    }

    await api.post('/api/contact-form', payload)

    popupStore.showPopup('BaseSuccessPopup', {
      isVisible: true,
      title: POPUP_TEXTS.success.title,
      subtitle: POPUP_TEXTS.success.subtitleCall,
    })

    popupStore.lockScroll()
  } catch (error) {
    console.error('Ошибка при отправке формы:', error)
  } finally {
    isLoading.value = false
  }
}
</script>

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

<style lang="scss"></style>
