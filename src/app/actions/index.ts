'use server'

export interface ServerFunctionType {
  success: boolean
  message: string
  errors?: {
    name?: string
    email?: string
    password?: string
  }
}

export async function serverFunction(
  _: ServerFunctionType,
  data: FormData,
): Promise<ServerFunctionType> {
  const name = data.get('fullName')
  const email = data.get('email')
  const password = data.get('password')

  const errors: ServerFunctionType['errors'] = {}

  if (typeof name !== 'string' || name.length < 3) {
    errors.name = 'name must include atleast 3 characters.'
  }

  if (typeof email !== 'string') {
    errors.email = 'email must be a string'
  }

  if (typeof password !== 'string' || password.length < 3) {
    errors.password = 'password must include atleast 3 characters.'
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: 'please fix the errors below.',
      errors,
    }
  }

  return {
    success: true,
    message: `Welcome ${name}`,
  }
}
