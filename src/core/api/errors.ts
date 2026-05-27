export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const ERROR_MESSAGES: Record<number, string> = {
  401: 'Correo o contraseña incorrectos.',
  403: 'Tu cuenta ha sido bloqueada. Comunícate con el Administrador para restablecer tu acceso.',
  404: 'Recurso no encontrado.',
  409: 'Ya existe un registro con esos datos.',
  422: 'Los datos enviados no son válidos.',
  500: 'Error interno del servidor. Intenta nuevamente más tarde.',
}

export const getApiErrorMessage = (status: number): string =>
  ERROR_MESSAGES[status] ?? 'Ocurrió un error inesperado.'
