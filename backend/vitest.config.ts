import { defineConfig } from 'vitest/config'

// The tests delete data, so they never use the database from .env.
export const testDatabaseUrl = 'file:./test.db'

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    globalSetup: 'test/setup.ts',
    fileParallelism: false,
    env: { DATABASE_URL: testDatabaseUrl, JWT_SECRET: 'secret-used-only-in-tests' },
  },
})
