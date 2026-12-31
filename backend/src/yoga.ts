import { readFileSync } from 'node:fs'
import { createSchema, createYoga } from 'graphql-yoga'

export const yoga = createYoga({
  schema: createSchema({
    typeDefs: readFileSync('schema.graphql', 'utf8'),
    resolvers: { Query: { status: () => 'ok' } },
  }),
  cors: { origin: '*', methods: ['GET', 'POST', 'OPTIONS'] },
})
