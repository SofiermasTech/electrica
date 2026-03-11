<script setup>
import { usePopupStore } from '@/shared/stores/popup.js'
import { usePhoneMask } from '@/shared/composables/usePhoneMask.js'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ name: 'BaseInput' })

const props = defineProps({
  type: {
    type: String,
    required: true,
    validator: (value) =>
      ['text', 'email', 'tel', 'checkbox', 'radio', 'textarea', 'password'].includes(value),
  },
  placeholder: { type: String, default: '' },
  required: { type: Boolean, default: true },
  error: { type: String, default: '' },
  name: { type: String, default: '' },
  modelValue: {
    type: [String, Boolean, Number],
    default: '',
  },
  value: {
    type: [String, Number],
    default: '',
  },
})

const inputRef = ref(null)
const isFocused = ref(false)
const isEdited = ref(false)
const isEditing = ref(false)
const isPasswordVisible = ref(false)
const initialValue = ref(String(props.modelValue ?? ''))
const popupStore = usePopupStore()
const maskInstance = ref(null)
const route = useRoute()

const emit = defineEmits(['update:modelValue', 'save', 'change'])
const modelValueCheck = defineModel({ required: false })

const isPersonalPage = computed(() => route.path.startsWith('/personal/profile'))
const isCallbackPopup = computed(() => popupStore.currentPopupName === 'ContactForm')

const passwordIcon = computed(() =>
  isPasswordVisible.value ? 'HidePasswordIcon' : 'ShowPasswordIcon',
)

const inputType = computed(() =>
  props.type === 'password' && isPasswordVisible.value ? 'text' : props.type,
)

watch(
  () => props.modelValue,
  (newValue) => {
    isEdited.value = newValue !== initialValue.value
  },
)

function handleInput(value) {
  if (props.type !== 'tel') {
    emit('update:modelValue', value)
    isEdited.value = String(value) !== String(initialValue.value)
    isEditing.value = true
  }
}

function handleAction() {
  if (!isEditing.value) {
    isEditing.value = true
    if (inputRef.value) {
      inputRef.value.focus()
    }
  } else if (isEdited.value) {
    emit('save', props.modelValue)
    isEdited.value = false
    isEditing.value = false
    initialValue.value = String(props.modelValue)

    if (inputRef.value) {
      inputRef.value.blur()
    }
  }
}

function handleFocus() {
  isFocused.value = true
}

function handleBlur() {
  isFocused.value = false
}
function showPassword() {
  isPasswordVisible.value = !isPasswordVisible.value
}

onMounted(() => {
  if (props.type === 'tel' && inputRef.value) {
    const { maskedValue, destroyMask } = usePhoneMask(inputRef)

    // правильный вариант:
    watch(maskedValue, (newMasked) => {
      if (newMasked !== props.modelValue) {
        emit('update:modelValue', newMasked)
      }
    })

    // синхронизация из props → маска
    watch(
      () => props.modelValue,
      (newVal) => {
        if (newVal !== maskedValue.value) {
          maskedValue.value = newVal || ''
        }
      },
      { immediate: true },
    )

    maskInstance.value = { destroy: destroyMask }
  }
})

onBeforeUnmount(() => {
  if (maskInstance.value) {
    maskInstance.value.destroy()
    maskInstance.value = null
  }
})
</script>

<template>
  <label
    :class="[
      'base-input-label',
      { 'base-input-label--checkbox': type === 'checkbox' },
      { 'base-input-label--radio': type === 'radio' },
      { 'base-input-label--textarea': type === 'textarea' },
    ]"
  >
    <input
      v-if="
        type === 'text' ||
        type === 'email' ||
        type === 'tel' ||
        type === 'radio' ||
        type === 'password'
      "
      :class="['base-input', { 'base-input--radio': type === 'radio' }, { error: error }]"
      :type="inputType"
      :required="required"
      :placeholder="placeholder"
      ref="inputRef"
      :value="type === 'radio' ? value : modelValue"
      :checked="type === 'radio' && modelValue === value"
      :name="name"
      @change="type === 'radio' ? emit('change', value) : null"
      @input="
        type === 'radio' ? emit('update:modelValue', value) : handleInput($event.target.value)
      "
      @focus="handleFocus"
      @blur="handleBlur"
    />
    <div v-if="type === 'checkbox'" class="checkbox-wrapper">
      <input
        class="base-input base-input--checkbox"
        type="checkbox"
        :required="required"
        :name="name"
        :checked="props.modelValue"
        v-model="modelValueCheck"
        @change="(emit('update:modelValue', $event.target.checked), emit('change', $event))"
      />
      <span class="custom-checkbox"></span>
      <slot name="label"></slot>
    </div>
    <textarea
      v-if="type === 'textarea'"
      class="base-input base-input--textarea"
      :placeholder="placeholder"
      :required="required"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :class="{ error: error }"
    ></textarea>
    <slot v-if="type === 'radio'" name="label"></slot>
    <span v-if="error" class="base-input__error">{{ error }}</span>
    <!-- Кнопка редактирования/сохранения -->
    <button
      v-if="
        (type === 'text' || type === 'email' || type === 'phone') &&
        isPersonalPage &&
        !isCallbackPopup
      "
      class="base-input__btn-edit"
      type="button"
      @click="handleAction"
    >
      <img
        :src="
          isFocused && isEdited && isEditing
            ? '/images/btn-edit-check.svg'
            : '/images/edit-icon.svg'
        "
        alt=""
      />
    </button>
    <button
      v-if="type === 'password'"
      class="base-input__btn-pass"
      type="button"
      @click="showPassword"
    >
      <BaseIcon :name="passwordIcon" />
    </button>
  </label>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.base-input-label {
  width: 100%;
  position: relative;

  &--checkbox {
    flex-shrink: 0;
    display: flex;
    gap: 8px;
    align-items: center;
    position: relative;

    .base-input__error {
      bottom: -13px;
      left: 36px;
    }
  }

  &::after {
    content: '*';
    font-size: 14px;
    color: var(--blue);
    position: absolute;
    top: 6px;
    right: 16px;

    @include tablet {
      font-size: 12px;
      right: 12px;
    }
  }

  &.base-input-label--checkbox::after,
  &.base-input-label--radio::after,
  &.base-input-label--textarea::after {
    content: '';
  }

  p {
    margin: 0;
    @include fluid-text(16, 12);
    color: var(--grey-200);
  }
}

.base-input {
  width: 100%;
  padding: 15px 16px;
  border-radius: 500px;
  background-color: var(--blue-0);
  border: 1px solid transparent;
  font-size: 14px;
  color: var(--black);

  @include tablet {
    font-size: 12px;
    padding-block: 12px;
  }

  @include tablet-bottom {
    font-size: 10px;
    padding-block: 10px;
  }

  &--checkbox {
    width: 20px;
    height: 20px;

    @include tablet {
      width: 16px;
      height: 16px;
    }
  }

  &--radio {
    grid-row: span 2;
    margin: 0;
    align-self: flex-start;
    width: 24px;
    height: 24px;

    @include tablet {
      width: 20px;
      height: 20px;
    }
  }

  &--textarea {
    border-radius: var(--br-block);
    border: none;
    resize: none;
    height: clamp(90px, 9vw, 180px);
    color: var(--blue-300);
  }

  &::placeholder {
    font-size: 14px;
    color: var(--blue-300);

    @include tablet {
      font-size: 10px;
    }
  }

  &.error {
    border-color: var(--red);
  }

  &__error {
    position: absolute;
    bottom: -13px;
    left: 16px;
    color: var(--red);
    font-size: 9px;

    @include laptop-bottom {
      font-size: 7px;
      bottom: -10px;
    }
  }

  &__btn-edit {
    width: 40px;
    height: 40px;
    background-color: var(--blue);
    border: none;
    border-radius: 50%;
    position: absolute;
    top: 4px;
    right: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;

    @include laptop-bottom {
      width: 32px;
      height: 32px;
    }

    @include tablet-bottom {
      width: 24px;
      height: 24px;
    }

    img {
      width: 15px;
      height: 15px;
      object-fit: contain;

      @include laptop-bottom {
        width: 12px;
        height: 12px;
      }

      @include tablet-bottom {
        width: 10px;
        height: 10px;
      }
    }
  }

  &__btn-pass {
    background-color: transparent;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    position: absolute;
    right: 28px;
    top: 50%;
    transform: translateY(-50%);

    @include desktop {
      right: 24px;
    }

    svg {
      color: var(--blue);

      @include desktop {
        width: 16px;
        height: 16px;
      }
    }
  }
}

.checkbox-wrapper {
  margin-top: 4px;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;

  .base-input--checkbox {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  .custom-checkbox {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    border: 2px solid var(--blue-300);
    border-radius: 4px;
    background-color: transparent;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &::after {
      content: '';
      width: 12px;
      height: 12px;
      mask: url('@/assets/images/btn-edit-check.svg') no-repeat center;
      -webkit-mask: url('@/assets/images/btn-edit-check.svg') no-repeat center;
      background-color: var(--white);
      opacity: 0;
      transition: opacity 0.2s ease;
    }
  }

  input:checked + .custom-checkbox::after {
    opacity: 1;
  }

  input:checked + .custom-checkbox {
    border-color: var(--blue);
    background-color: var(--blue);
  }

  &:hover .custom-checkbox {
    border-color: var(--blue);
  }

  p {
    margin: 0;
    color: var(--grey-200);
    @include fluid-text(16, 12);
  }
}
</style>
