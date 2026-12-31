import { defineConfig } from 'prisma/config'

// The variable is optional here because "prisma generate" does not use the database.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: { url: process.env.DATABASE_URL ?? 'file:./dev.db' },
})
