import jwt from 'jsonwebtoken'
import { beforeEach, expect, test } from 'vitest'
import { createUser, execute } from '../../test/client.ts'
import { prisma } from '../prisma.ts'

const ME = '{ me { name email } }'
const SIGN_IN = 'mutation ($input: SignInInput!) { signIn(input: $input) { token } }'

beforeEach(async () => {
  await prisma.user.deleteMany()
})

test('signs up, signs in and reads the profile', async () => {
  await createUser({ name: ' Ana ', email: 'Ana@Example.com', password: 'my password' })

  const { data } = await execute(SIGN_IN, {
    input: { email: 'ana@example.com', password: 'my password' },
  })
  const me = await execute(ME, {}, data.signIn.token)

  expect(me.data.me).toEqual({ name: 'Ana', email: 'ana@example.com' })
})

test('never stores the password as plain text', async () => {
  await createUser({ password: 'my password' })

  expect((await prisma.user.findFirstOrThrow()).passwordHash).not.toContain('my password')
})

test.each([{ name: ' ' }, { email: 'invalid' }, { password: '1234567' }, { password: 'é'.repeat(37) }])(
  'rejects the sign up with %o',
  async (input) => {
    expect((await createUser(input)).code).toBe('BAD_USER_INPUT')
  },
)

test('rejects an e-mail already in use', async () => {
  await createUser({ email: 'ana@example.com' })

  expect((await createUser({ email: 'ANA@example.com' })).code).toBe('CONFLICT')
})

test.each([
  ['ana@example.com', 'wrong password'],
  ['other@example.com', 'password'],
])('rejects the sign in with %s and "%s"', async (email, password) => {
  await createUser({ email: 'ana@example.com' })

  expect((await execute(SIGN_IN, { input: { email, password } })).code).toBe('UNAUTHENTICATED')
})

test('rejects missing, forged and expired tokens', async () => {
  const { user } = await createUser()
  const forged = jwt.sign({}, 'another-secret', { subject: user.id })
  const expired = jwt.sign({}, process.env.JWT_SECRET!, { subject: user.id, expiresIn: -1 })

  for (const token of [undefined, 'invalid', forged, expired]) {
    expect((await execute(ME, {}, token)).code).toBe('UNAUTHENTICATED')
  }
})

test('updates only the name of the signed-in user', async () => {
  const ana = await createUser({ name: 'Ana' })
  const bob = await createUser({ name: 'Bob' })

  await execute('mutation { updateProfile(input: { name: "Ana Lima" }) { name } }', {}, ana.token)

  expect((await execute(ME, {}, ana.token)).data.me.name).toBe('Ana Lima')
  expect((await execute(ME, {}, bob.token)).data.me.name).toBe('Bob')
})
