import { ERRORS_TEXT } from '@/shared/constants/errors.js'
import { rules } from '@/shared/utils/validationRules.js'

export const loginFields = [
  { name: 'email', type: 'email', placeholder: 'E-mail', required: true },
  { name: 'password', type: 'password', placeholder: 'Пароль', required: true },
]

export const registrationFields = [
  {
    name: 'firstName',
    type: 'text',
    placeholder: 'Имя',
    required: true,
    rules: rules.name,
  },
  {
    name: 'lastName',
    type: 'text',
    placeholder: 'Фамилия',
    required: true,
    rules: rules.name,
  },
  {
    name: 'email',
    type: 'email',
    placeholder: 'E-mail',
    required: true,
    rules: rules.email,
  },
  {
    name: 'phone',
    type: 'tel',
    placeholder: 'Телефон',
    required: true,
    rules: rules.phone,
  },
  {
    name: 'password',
    type: 'password',
    placeholder: 'Пароль',
    required: true,
    rules: rules.password,
  },
  {
    name: 'confirmPassword',
    type: 'password',
    placeholder: 'Повторите пароль',
    required: true,
    rules: [
      {
        validator: (value, formData) => value === formData.password,
        message: ERRORS_TEXT.passConfirm,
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
