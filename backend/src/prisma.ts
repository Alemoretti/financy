import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { env } from './env.ts'
import { PrismaClient } from './generated/prisma/client.ts'

export const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: env.DATABASE_URL }),
})
