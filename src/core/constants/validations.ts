export const MESSAGES = {
  required: {
    firstName:       'Los nombres son obligatorios',
    lastName:        'Los apellidos son obligatorios',
    email:           'El correo es obligatorio',
    phone:           'El celular es obligatorio',
    password:        'La contraseña es obligatoria',
    passwordCurrent: 'La contraseña actual es obligatoria',
    passwordNew:     'La nueva contraseña es obligatoria',
    passwordConfirm: 'Debes confirmar la contraseña',
    role:            'El rol es obligatorio',
    reason:          'Selecciona un motivo',
    detail:          'El detalle es obligatorio',
    code:            'El código es obligatorio',
  },
  invalid: {
    email:    'Correo inválido',
    phone:    'Debe contener 9 dígitos',
    password: 'Debe tener mínimo 8 caracteres, una mayúscula, un número y un carácter especial (@#$%^&*!)',
  },
}

export const EMAIL_RULES = {
  required: MESSAGES.required.email,
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: MESSAGES.invalid.email,
  },
}

export const PASSWORD_RULES = {
  required: MESSAGES.required.password,
  pattern: {
    value: /^(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*!]).{8,}$/,
    message: MESSAGES.invalid.password,
  },
}
