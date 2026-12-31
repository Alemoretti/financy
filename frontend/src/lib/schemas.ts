import { z } from 'zod'

const name = z
  .string()
  .trim()
  .min(1, 'Informe seu nome.')
  .max(100, 'Use no máximo 100 caracteres.')

const email = z.string().trim().pipe(z.email('Informe um e-mail válido.'))

export const signInSchema = z.object({
  email,
  password: z.string().min(1, 'Informe sua senha.'),
  remember: z.boolean(),
})

export const signUpSchema = z.object({
  name,
  email,
  password: z
    .string()
    .min(8, 'A senha deve ter no mínimo 8 caracteres')
    .refine(
      (password) => new TextEncoder().encode(password).length <= 72,
      'A senha é longa demais.',
    ),
})

export const profileSchema = z.object({ name })
