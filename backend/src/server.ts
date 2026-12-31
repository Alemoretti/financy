import { createServer } from 'node:http'
import { env } from './env.ts'
import { yoga } from './yoga.ts'

createServer(yoga).listen(env.PORT, () => {
  console.log(`GraphQL API running at http://localhost:${env.PORT}/graphql`)
})
