import { z } from 'zod'
import { type Context, requireUser } from '../auth.ts'
import { createError, parseInput } from '../errors.ts'
import { TransactionType } from '../generated/prisma/client.ts'
import { prisma } from '../prisma.ts'
import { requireCategory } from './category.ts'

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use the format YYYY-MM')

const transactionSchema = z.object({
  description: z.string().trim().min(1).max(100),
  type: z.enum(TransactionType),
  amountInCents: z.int().positive().max(999_999_999),
  date: z.iso.date(),
  categoryId: z.string().nullish().transform((id) => id ?? null),
})

const listSchema = z.object({
  filter: z
    .object({
      search: z.string().trim().nullish(),
      type: z.enum(TransactionType).nullish(),
      categoryId: z.string().nullish(),
      month: month.nullish(),
    })
    .nullish(),
  page: z.int().positive().max(1_000_000),
  pageSize: z.int().positive().max(100),
})

const include = { category: true }

async function parseTransaction(input: unknown, userId: string) {
  const data = parseInput(transactionSchema, input)
  if (data.categoryId) await requireCategory(data.categoryId, userId)
  return data
}

async function requireTransaction(id: string, userId: string) {
  const transaction = await prisma.transaction.findUnique({ where: { id, userId } })
  if (!transaction) throw createError('NOT_FOUND', 'Transaction not found')
  return transaction
}

async function sumByType(userId: string, month?: string) {
  const totals = await prisma.transaction.groupBy({
    by: ['type'],
    where: { userId, date: { startsWith: month } },
    _sum: { amountInCents: true },
  })
  const sumOf = (type: TransactionType) =>
    totals.find((total) => total.type === type)?._sum.amountInCents ?? 0

  return { income: sumOf('INCOME'), expense: sumOf('EXPENSE') }
}

export const transactionResolvers = {
  Query: {
    async transactions(_: unknown, args: unknown, context: Context) {
      const userId = requireUser(context)
      const { filter, page, pageSize } = parseInput(listSchema, args)
      const where = {
        userId,
        // shortcut: SQLite ignores case only for unaccented letters, add a normalized column if needed.
        description: { contains: filter?.search ?? undefined },
        type: filter?.type ?? undefined,
        categoryId: filter?.categoryId ?? undefined,
        date: { startsWith: filter?.month ?? undefined },
      }

      const [items, total] = await prisma.$transaction([
        prisma.transaction.findMany({
          where,
          include,
          orderBy: [{ date: 'desc' }, { createdAt: 'desc' }, { id: 'desc' }],
          skip: (page - 1) * pageSize,
          take: pageSize,
        }),
        prisma.transaction.count({ where }),
      ])

      return { items, total }
    },

    async transactionMonths(_: unknown, __: unknown, context: Context) {
      const days = await prisma.transaction.findMany({
        where: { userId: requireUser(context) },
        distinct: ['date'],
        select: { date: true },
        orderBy: { date: 'desc' },
      })
      return [...new Set(days.map(({ date }) => date.slice(0, 7)))]
    },

    async summary(_: unknown, args: { month: string }, context: Context) {
      const userId = requireUser(context)
      const [overall, current] = await Promise.all([
        sumByType(userId),
        sumByType(userId, parseInput(z.object({ month }), args).month),
      ])

      return {
        balanceInCents: overall.income - overall.expense,
        incomeInCents: current.income,
        expenseInCents: current.expense,
      }
    },
  },

  Mutation: {
    async createTransaction(_: unknown, { input }: { input: unknown }, context: Context) {
      const userId = requireUser(context)
      return prisma.transaction.create({
        data: { ...(await parseTransaction(input, userId)), userId },
        include,
      })
    },

    async updateTransaction(_: unknown, args: { id: string; input: unknown }, context: Context) {
      const userId = requireUser(context)
      const { id } = await requireTransaction(args.id, userId)
      return prisma.transaction.update({
        where: { id },
        data: await parseTransaction(args.input, userId),
        include,
      })
    },

    async deleteTransaction(_: unknown, args: { id: string }, context: Context) {
      const { id } = await requireTransaction(args.id, requireUser(context))
      await prisma.transaction.delete({ where: { id } })
      return id
    },
  },
}
