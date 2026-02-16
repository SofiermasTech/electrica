<script setup>
import { computed, reactive, watch } from 'vue'

defineOptions({ name: 'BaseForm' })

const props = defineProps({
  fields: {
    type: Array,
    required: true,
  },
  buttonText: {
    type: String,
    default: 'Отправить',
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close', 'submit-success'])

const state = reactive({
  form: {},
  errors: {},
  touched: {},
  isSubmitting: false,
})

const isFormValid = computed(() => {
  return props.fields.every((field) => {
    const validation = validateField(field)
    return validation.isValid
  })
})

// function closePopup() {
//   emit('close')
//   resetForm()
// }

function validateField(field) {
  const value = state.form[field.name]
  const formData = state.form

  // Специальная обработка для чекбоксов
  if (field.type === 'checkbox' && field.required) {
    if (!value) {
      return { isValid: false, message: `Поле ${field.placeholder || field.name} обязательно` }
    }
    return { isValid: true, message: '' }
  }

  // Общие проверки для других типов
  if (field.required && !value) {
    return { isValid: false, message: `Поле ${field.placeholder || field.name} обязательно` }
  }

  if (field.rules) {
    for (const rule of field.rules) {
      const isValid = rule.validator(value, formData)
      if (!isValid) {
        return { isValid: false, message: rule.message }
      }
    }
  }

  return { isValid: true, message: '' }
}

function handleInput(fieldName, event) {
  state.touched[fieldName] = true
  state.form[fieldName] = event.target.value
  const field = props.fields.find((f) => f.name === fieldName)
  const validation = validateField(field)
  state.errors[fieldName] = validation.message
}

function handleBlur(fieldName) {
  state.touched[fieldName] = true
  const field = props.fields.find((f) => f.name === fieldName)
  const validation = validateField(field)
  state.errors[fieldName] = validation.message
}

function handleCheckboxChange(fieldName, event) {
  state.touched[fieldName] = true
  state.form[fieldName] = event.target.checked
  const field = props.fields.find((f) => f.name === fieldName)
  const validation = validateField(field)
  state.errors[fieldName] = validation.message
}

function submitForm() {
  Object.keys(state.touched).forEach((key) => {
    state.touched[key] = true
  })

  Object.keys(state.errors).forEach((key) => {
    state.errors[key] = ''
  })

  if (!isFormValid.value) {
    props.fields.forEach((field) => {
      const validation = validateField(field)
      state.errors[field.name] = validation.message
    })
    return
  }

  console.log('Отправка данных:', state.form)
  state.isSubmitting = true
  emit('submit-success', state.form)
  // console.log('Emitting submit-success:', this.form);
  // this.closePopup()
  state.isSubmitting = false
}

function resetForm() {
  Object.keys(state.form).forEach((key) => {
    state.form[key] = state.form[key] === true || state.form[key] === false ? false : ''
  })
  Object.keys(state.errors).forEach((key) => {
    state.errors[key] = ''
  })
  Object.keys(state.touched).forEach((key) => {
    state.touched[key] = false
  })
  state.isSubmitting = false
}

watch(
  () => props.fields,
  () => resetForm(),
  { immediate: true },
)
</script>

<template>
  <form class="popup-form" @submit.prevent="submitForm" novalidate>
    <BaseInput
      v-for="field in fields"
      :key="field.name"
      :type="field.type"
      :placeholder="field.placeholder"
      :required="field.required"
      v-model="state.form[field.name]"
      :error="state.touched[field.name] ? state.errors[field.name] : ''"
      @input="field.type !== 'checkbox' ? handleInput(field.name, $event) : null"
      @change="field.type === 'checkbox' ? handleCheckboxChange(field.name, $event) : null"
      @blur="handleBlur(field.name)"
    >
      <template v-if="field.type === 'checkbox'" #label>
        <p>{{ field.label }}</p>
      </template>
    </BaseInput>
    <base-button
      class="popup-form__btn-submit"
      type="submit"
      :is-loading="isLoading"
      @submit.prevent
      :disabled="!isFormValid || state.isSubmitting || isLoading"
      :aria-disabled="!isFormValid || state.isSubmitting || isLoading"
    >
      <span>{{ buttonText }}</span>
    </base-button>
  </form>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.popup-form {
  display: flex;
  flex-direction: column;
  gap: 16px;

  @include tablet {
    gap: 12px;
  }

  &__btn-submit {
    margin-top: 12px;
    flex-grow: 1;
    width: 100%;

    &:disabled {
      // background-color: var(--blue-100);
      cursor: not-allowed;

      span {
        // color: var(--blue-300);
      }
    }
  }
}
</style>
