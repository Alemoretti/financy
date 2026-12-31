import { defineConfig } from 'vitest/config'

// The tests delete data, so they never use the database from .env.
export const testDatabaseUrl = 'file:./test.db'

export default defineConfig({
  // Resolves packages as Node.js does. The default loads a second copy of graphql.
  ssr: { resolve: { conditions: ['module-sync', 'node'] } },
  test: {
    include: ['src/**/*.test.ts'],
    globalSetup: 'test/setup.ts',
    fileParallelism: false,
    env: { DATABASE_URL: testDatabaseUrl, JWT_SECRET: 'secret-used-only-in-tests' },
  },
})
