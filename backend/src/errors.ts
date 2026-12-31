import { createGraphQLError } from 'graphql-yoga'
import type { z } from 'zod'

type ErrorCode = 'BAD_USER_INPUT' | 'CONFLICT' | 'NOT_FOUND' | 'UNAUTHENTICATED'

export function createError(code: ErrorCode, message: string) {
  return createGraphQLError(message, { extensions: { code } })
}

export function parseInput<T extends z.ZodType>(schema: T, input: unknown): z.output<T> {
  const result = schema.safeParse(input)
  if (result.success) return result.data

  const [issue] = result.error.issues
  throw createError('BAD_USER_INPUT', `${issue.path.join('.')}: ${issue.message}`)
}
