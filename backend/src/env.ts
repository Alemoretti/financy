import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().startsWith('file:'),
  JWT_SECRET: z.string().min(16),
})

export const env = envSchema.parse(process.env)
