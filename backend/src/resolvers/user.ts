import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { type Context, createToken, requireUser } from '../auth.ts'
import { createError, parseInput } from '../errors.ts'
import { Prisma } from '../generated/prisma/client.ts'
import { prisma } from '../prisma.ts'

const name = z.string().trim().min(1).max(100)
const email = z.string().trim().toLowerCase().pipe(z.email().max(254))

const signUpSchema = z.object({
  name,
  email,
  // bcrypt ignores everything after 72 bytes.
  password: z
    .string()
    .min(8)
    .refine((password) => Buffer.byteLength(password) <= 72, 'Must have at most 72 bytes'),
})

const signInSchema = z.object({ email: z.string().trim().toLowerCase(), password: z.string() })

const updateProfileSchema = z.object({ name })

type Args = { input: unknown }

export const userResolvers = {
  Query: {
    async me(_: unknown, __: unknown, context: Context) {
      const user = await prisma.user.findUnique({ where: { id: requireUser(context) } })
      if (!user) throw createError('UNAUTHENTICATED', 'Sign in to continue')
      return user
    },
  },

  Mutation: {
    async signUp(_: unknown, { input }: Args) {
      const { password, ...data } = parseInput(signUpSchema, input)

      try {
        const user = await prisma.user.create({
          data: { ...data, passwordHash: await bcrypt.hash(password, 10) },
        })
        return { token: createToken(user.id), user }
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
          throw createError('CONFLICT', 'E-mail already in use')
        }
        throw error
      }
    },

    async signIn(_: unknown, { input }: Args) {
      const { email, password } = parseInput(signInSchema, input)
      const user = await prisma.user.findUnique({ where: { email } })

      if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        throw createError('UNAUTHENTICATED', 'Invalid e-mail or password')
      }

      return { token: createToken(user.id), user }
    },

    updateProfile(_: unknown, { input }: Args, context: Context) {
      return prisma.user.update({
        where: { id: requireUser(context) },
        data: parseInput(updateProfileSchema, input),
      })
    },
  },
}
