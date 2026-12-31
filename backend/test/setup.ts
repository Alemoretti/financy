import { execFileSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import { testDatabaseUrl } from '../vitest.config.ts'

export default function setup() {
  rmSync('test.db', { force: true })
  execFileSync('npm', ['run', 'db:migrate'], {
    env: { ...process.env, DATABASE_URL: testDatabaseUrl },
  })
}
