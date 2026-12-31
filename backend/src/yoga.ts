import { readFileSync } from 'node:fs'
import { createSchema, createYoga } from 'graphql-yoga'
import { createContext } from './auth.ts'
import { categoryResolvers } from './resolvers/category.ts'
import { transactionResolvers } from './resolvers/transaction.ts'
import { userResolvers } from './resolvers/user.ts'

export const yoga = createYoga({
  schema: createSchema({
    typeDefs: readFileSync('schema.graphql', 'utf8'),
    resolvers: [userResolvers, categoryResolvers, transactionResolvers],
  }),
  context: createContext,
  cors: { origin: '*', methods: ['GET', 'POST', 'OPTIONS'] },
  logging: process.env.NODE_ENV === 'test' ? false : 'info',
})
