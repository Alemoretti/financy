import { yoga } from '../src/yoga.ts'

type Result = { data: any; code: string | undefined }

/** Runs an operation through the whole API, as an HTTP request would. */
export async function execute(query: string, variables = {}, token?: string): Promise<Result> {
  const response = await yoga.fetch('http://localhost/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify({ query, variables }),
  })
  const { data, errors } = await response.json()

  return { data, code: errors?.[0]?.extensions?.code }
}

let userCount = 0

export async function createUser(input = {}) {
  const { data, code } = await execute(
    `mutation ($input: SignUpInput!) {
      signUp(input: $input) { token user { id name email } }
    }`,
    {
      input: {
        name: 'Test User',
        email: `user-${userCount++}@example.com`,
        password: 'password',
        ...input,
      },
    },
  )
  return { ...data?.signUp, code }
}
