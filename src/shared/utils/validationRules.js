import { ERRORS_TEXT } from '@/shared/constants/errors.js'

export const rules = {
  name: [
    {
      validator: (value) => value.length >= 2,
      message: ERRORS_TEXT.nameLength,
    },
    {
      validator: (value) => /^[a-zA-Zа-яА-Я]+$/.test(value),
      message: ERRORS_TEXT.onlyCharacter,
    },
  ],
  email: [
    {
      validator: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      message: ERRORS_TEXT.emailPattern,
    },
  ],
  phone: [
    {
      validator: (v) => {
        const clean = v.replace(/\D/g, '')
        return clean.length >= 11 && clean.length <= 12
      },
      message: ERRORS_TEXT.phoneLength,
    },
  ],
  password: [
    {
      validator: (value) => value.length >= 8,
      message: ERRORS_TEXT.passLenght,
    },
    {
      validator: (value) =>
        /[A-ZА-Я]/.test(value) && /[0-9]/.test(value) && /[^A-ZА-Яa-zа-я0-9]/.test(value),
      message: ERRORS_TEXT.passCharacter,
    },
  ],
}
