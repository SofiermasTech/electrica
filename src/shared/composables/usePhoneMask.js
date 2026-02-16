import { ref, watch } from 'vue'
import IMask from 'imask'

export function usePhoneMask(inputElementRef, options = {}) {
  const maskedValue = ref('')

  if (!inputElementRef || !inputElementRef.value || typeof inputElementRef.value !== 'object') {
    console.warn('[usePhoneMask] Передан некорректный inputRef — ожидается ref на <input>')
    return { maskedValue, destroyMask: () => {} }
  }

  const inputEl = inputElementRef.value // ← это должен быть <input>

  const maskInstance = IMask(inputEl, {
    mask: '+7 (000) 000-00-00',
    lazy: true,
    placeholderChar: '_',
    overwrite: true,
    ...options,
  })

  maskInstance.on('accept', () => {
    maskedValue.value = maskInstance.value
  })

  // применяем маску к начальному значению
  if (inputEl.value) {
    maskInstance.updateValue()
  }

  // синхронизация: маска → v-model
  watch(maskedValue, (newVal) => {
    if (inputEl.value !== newVal) {
      inputEl.value = newVal
      inputEl.dispatchEvent(new Event('input')) // обязательно для v-model
    }
  })

  // синхронизация: внешнее значение → маска (уже есть в BaseInput)

  const destroyMask = () => {
    maskInstance.destroy()
  }

  return {
    maskedValue,
    destroyMask,
  }
}
