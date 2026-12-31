import jwt from 'jsonwebtoken'
import { env } from './env.ts'
import { createError } from './errors.ts'

export type Context = { userId: string | null }

export function createToken(userId: string) {
  return jwt.sign({}, env.JWT_SECRET, { subject: userId, expiresIn: '7d' })
}

export function createContext({ request }: { request: Request }): Context {
  const token = request.headers.get('authorization')?.replace(/^Bearer /, '')
  if (!token) return { userId: null }

  try {
    const { sub } = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] })
    return { userId: typeof sub === 'string' ? sub : null }
  } catch {
    return { userId: null }
  }
}

export function requireUser({ userId }: Context) {
  if (!userId) throw createError('UNAUTHENTICATED', 'Sign in to continue')
  return userId
}
