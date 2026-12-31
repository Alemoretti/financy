import { z } from 'zod'
import { type Context, requireUser } from '../auth.ts'
import { createError, parseInput } from '../errors.ts'
import { type Category, CategoryColor, CategoryIcon } from '../generated/prisma/client.ts'
import { prisma } from '../prisma.ts'

const categorySchema = z.object({
  title: z.string().trim().min(1).max(50),
  description: z
    .string()
    .trim()
    .max(200)
    .nullish()
    .transform((description) => description || null),
  icon: z.enum(CategoryIcon),
  color: z.enum(CategoryColor),
})

/** Fails when the category does not exist or belongs to another user. */
export async function requireCategory(id: string, userId: string) {
  const category = await prisma.category.findUnique({ where: { id, userId } })
  if (!category) throw createError('NOT_FOUND', 'Category not found')
  return category
}

export const categoryResolvers = {
  Query: {
    async categories(_: unknown, __: unknown, context: Context) {
      const userId = requireUser(context)
      const [categories, totals] = await Promise.all([
        prisma.category.findMany({ where: { userId } }),
        prisma.transaction.groupBy({
          by: ['categoryId'],
          where: { userId },
          _count: true,
          _sum: { amountInCents: true },
        }),
      ])
      const totalsById = new Map(totals.map((total) => [total.categoryId, total]))

      return categories
        .sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'))
        .map((category) => ({
          ...category,
          transactionCount: totalsById.get(category.id)?._count ?? 0,
          totalInCents: totalsById.get(category.id)?._sum.amountInCents ?? 0,
        }))
    },
  },

  // Used when the category does not come from the list above, which has the totals ready.
  Category: {
    transactionCount(category: Category & { transactionCount?: number }) {
      return (
        category.transactionCount ??
        prisma.transaction.count({ where: { categoryId: category.id } })
      )
    },

    async totalInCents(category: Category & { totalInCents?: number }) {
      if (category.totalInCents !== undefined) return category.totalInCents

      const { _sum } = await prisma.transaction.aggregate({
        where: { categoryId: category.id },
        _sum: { amountInCents: true },
      })
      return _sum.amountInCents ?? 0
    },
  },

  Mutation: {
    createCategory(_: unknown, { input }: { input: unknown }, context: Context) {
      const userId = requireUser(context)
      return prisma.category.create({ data: { ...parseInput(categorySchema, input), userId } })
    },

    async updateCategory(_: unknown, args: { id: string; input: unknown }, context: Context) {
      const { id } = await requireCategory(args.id, requireUser(context))
      return prisma.category.update({
        where: { id },
        data: parseInput(categorySchema, args.input),
      })
    },

    async deleteCategory(_: unknown, args: { id: string }, context: Context) {
      const { id } = await requireCategory(args.id, requireUser(context))
      await prisma.category.delete({ where: { id } })
      return id
    },
  },
}
