import { beforeEach, expect, test } from 'vitest'
import { createUser, execute } from '../../test/client.ts'
import { prisma } from '../prisma.ts'

const CATEGORIES = '{ categories { id title description icon color transactionCount totalInCents } }'
const CREATE_CATEGORY =
  'mutation ($input: CategoryInput!) { createCategory(input: $input) { id transactionCount } }'
const UPDATE_CATEGORY =
  'mutation ($id: ID!, $input: CategoryInput!) { updateCategory(id: $id, input: $input) { id } }'
const DELETE_CATEGORY = 'mutation ($id: ID!) { deleteCategory(id: $id) }'

const TRANSACTIONS = `query ($filter: TransactionFilter, $page: Int! = 1, $pageSize: Int! = 10) {
  transactions(filter: $filter, page: $page, pageSize: $pageSize) {
    total
    items { id description type amountInCents date category { id title } }
  }
}`
const CREATE_TRANSACTION =
  'mutation ($input: TransactionInput!) { createTransaction(input: $input) { id } }'
const UPDATE_TRANSACTION =
  'mutation ($id: ID!, $input: TransactionInput!) { updateTransaction(id: $id, input: $input) { id } }'
const DELETE_TRANSACTION = 'mutation ($id: ID!) { deleteTransaction(id: $id) }'
const SUMMARY = `query ($month: String!) {
  transactionMonths
  summary(month: $month) { balanceInCents incomeInCents expenseInCents }
}`

const category = { title: 'Food', description: null, icon: 'UTENSILS', color: 'BLUE' }
const transaction = {
  description: 'Lunch',
  type: 'EXPENSE',
  amountInCents: 8950,
  date: '2026-11-30',
  categoryId: null,
}

let token: string

async function addCategory(input = {}, as = token): Promise<string> {
  const { data } = await execute(CREATE_CATEGORY, { input: { ...category, ...input } }, as)
  return data.createCategory.id
}

async function addTransaction(input = {}, as = token): Promise<string> {
  const { data } = await execute(CREATE_TRANSACTION, { input: { ...transaction, ...input } }, as)
  return data.createTransaction.id
}

async function listTransactions(variables = {}, as = token) {
  return (await execute(TRANSACTIONS, variables, as)).data.transactions
}

const descriptions = (page: { items: { description: string }[] }) =>
  page.items.map((item) => item.description)

beforeEach(async () => {
  await prisma.user.deleteMany()
  token = (await createUser()).token
})

test('creates, updates, lists and deletes categories', async () => {
  const id = await addCategory({ title: 'Zoo' })
  await addCategory({ title: 'Água' })
  await addCategory({ title: 'Bank' })
  await execute(
    UPDATE_CATEGORY,
    { id, input: { title: 'Pets', description: 'Vet', icon: 'PAW', color: 'PINK' } },
    token,
  )

  const { categories } = (await execute(CATEGORIES, {}, token)).data
  expect(categories.map((item: { title: string }) => item.title)).toEqual(['Água', 'Bank', 'Pets'])
  expect(categories[2]).toEqual({
    id,
    title: 'Pets',
    description: 'Vet',
    icon: 'PAW',
    color: 'PINK',
    transactionCount: 0,
    totalInCents: 0,
  })

  await execute(DELETE_CATEGORY, { id }, token)
  expect((await execute(CATEGORIES, {}, token)).data.categories).toHaveLength(2)
})

test('creates, updates, lists and deletes transactions', async () => {
  const categoryId = await addCategory()
  const id = await addTransaction()
  const input = {
    description: 'Salary',
    type: 'INCOME',
    amountInCents: 425000,
    date: '2026-12-01',
    categoryId,
  }
  await execute(UPDATE_TRANSACTION, { id, input }, token)

  const { categoryId: _, ...fields } = input
  expect(await listTransactions()).toEqual({
    total: 1,
    items: [{ id, ...fields, category: { id: categoryId, title: 'Food' } }],
  })

  await execute(DELETE_TRANSACTION, { id }, token)
  expect((await listTransactions()).total).toBe(0)
})

test('keeps the transactions of a deleted category', async () => {
  const categoryId = await addCategory()
  await addTransaction({ categoryId })

  await execute(DELETE_CATEGORY, { id: categoryId }, token)

  expect((await listTransactions()).items[0].category).toBeNull()
})

test('filters transactions and paginates from newest to oldest', async () => {
  const categoryId = await addCategory()
  await addTransaction({ description: 'Old dinner', date: '2026-10-05', categoryId })
  await addTransaction({ description: 'Dinner', date: '2026-11-30' })
  await addTransaction({ description: 'Salary', date: '2026-11-01', type: 'INCOME' })

  expect(descriptions(await listTransactions())).toEqual(['Dinner', 'Salary', 'Old dinner'])
  expect(descriptions(await listTransactions({ filter: { search: 'dinner' } }))).toEqual([
    'Dinner',
    'Old dinner',
  ])
  expect(descriptions(await listTransactions({ filter: { type: 'INCOME' } }))).toEqual(['Salary'])
  expect(descriptions(await listTransactions({ filter: { categoryId } }))).toEqual(['Old dinner'])
  expect(descriptions(await listTransactions({ filter: { month: '2026-11' } }))).toEqual([
    'Dinner',
    'Salary',
  ])

  const secondPage = await listTransactions({ page: 2, pageSize: 2 })
  expect(descriptions(secondPage)).toEqual(['Old dinner'])
  expect(secondPage.total).toBe(3)
})

test('sums the balance, the month and each category', async () => {
  const categoryId = await addCategory()
  // Three maximum amounts go over the 32-bit integer limit.
  for (let i = 0; i < 3; i++) await addTransaction({ type: 'INCOME', amountInCents: 999_999_999 })
  await addTransaction({ amountInCents: 1000, date: '2026-12-10', categoryId })
  await addTransaction({ amountInCents: 500, date: '2026-12-11', categoryId })

  const { data } = await execute(SUMMARY, { month: '2026-12' }, token)
  expect(data).toEqual({
    transactionMonths: ['2026-12', '2026-11'],
    summary: { balanceInCents: 2_999_998_497, incomeInCents: 0, expenseInCents: 1500 },
  })
  expect((await execute(CATEGORIES, {}, token)).data.categories[0]).toMatchObject({
    transactionCount: 2,
    totalInCents: 1500,
  })
})

test.each([
  { description: ' ' },
  { amountInCents: 0 },
  { amountInCents: -100 },
  { amountInCents: 1_000_000_000 },
  { date: '2026-02-30' },
  { date: '30/11/2026' },
])('rejects a transaction with %o', async (input) => {
  const { code } = await execute(
    CREATE_TRANSACTION,
    { input: { ...transaction, ...input } },
    token,
  )
  expect(code).toBe('BAD_USER_INPUT')
})

test('isolates the records of each user', async () => {
  const categoryId = await addCategory()
  const id = await addTransaction({ categoryId })
  const other = (await createUser()).token

  expect((await execute(CATEGORIES, {}, other)).data.categories).toEqual([])
  expect((await listTransactions({}, other)).total).toBe(0)
  expect((await listTransactions({ filter: { categoryId } }, other)).total).toBe(0)
  expect((await execute(SUMMARY, { month: '2026-11' }, other)).data).toEqual({
    transactionMonths: [],
    summary: { balanceInCents: 0, incomeInCents: 0, expenseInCents: 0 },
  })

  const attempts = [
    execute(UPDATE_CATEGORY, { id: categoryId, input: category }, other),
    execute(DELETE_CATEGORY, { id: categoryId }, other),
    execute(UPDATE_TRANSACTION, { id, input: transaction }, other),
    execute(DELETE_TRANSACTION, { id }, other),
    // A category of another user cannot be used either.
    execute(CREATE_TRANSACTION, { input: { ...transaction, categoryId } }, other),
  ]
  for (const attempt of attempts) expect((await attempt).code).toBe('NOT_FOUND')

  expect((await listTransactions()).items[0]).toMatchObject({ id, category: { title: 'Food' } })
})

test('requires a signed-in user in every operation', async () => {
  const id = 'any'
  const attempts = [
    execute(CATEGORIES),
    execute(CREATE_CATEGORY, { input: category }),
    execute(UPDATE_CATEGORY, { id, input: category }),
    execute(DELETE_CATEGORY, { id }),
    execute(TRANSACTIONS),
    execute('{ transactionMonths }'),
    execute(SUMMARY, { month: '2026-11' }),
    execute(CREATE_TRANSACTION, { input: transaction }),
    execute(UPDATE_TRANSACTION, { id, input: transaction }),
    execute(DELETE_TRANSACTION, { id }),
  ]
  for (const attempt of attempts) expect((await attempt).code).toBe('UNAUTHENTICATED')
})
