import { z } from 'zod'
import type { CategoryColor, CategoryIcon } from '../gql/graphql.ts'
import { categoryColors, categoryIcons } from './categories.ts'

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

export const categorySchema = z.object({
  title: z.string().trim().min(1, 'Informe o título.').max(50, 'Use no máximo 50 caracteres.'),
  description: z.string().trim().max(200, 'Use no máximo 200 caracteres.'),
  icon: z.enum(Object.keys(categoryIcons) as CategoryIcon[]),
  color: z.enum(Object.keys(categoryColors) as CategoryColor[]),
})

export const transactionSchema = z.object({
  type: z.enum(['INCOME', 'EXPENSE']),
  description: z
    .string()
    .trim()
    .min(1, 'Informe a descrição.')
    .max(100, 'Use no máximo 100 caracteres.'),
  date: z.iso.date('Informe a data.'),
  amountInCents: z
    .number()
    .positive('Informe o valor.')
    .max(999_999_999, 'O valor máximo é R$ 9.999.999,99.'),
  categoryId: z.string(),
})
