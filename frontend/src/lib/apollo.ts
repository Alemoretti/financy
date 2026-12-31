import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from '@apollo/client'
import { CombinedGraphQLErrors } from '@apollo/client/errors'
import { SetContextLink } from '@apollo/client/link/context'
import { ErrorLink } from '@apollo/client/link/error'
import { clearToken, getToken } from './session.ts'

export function getErrorCode(error: unknown) {
  return CombinedGraphQLErrors.is(error) ? error.errors[0]?.extensions?.code : undefined
}

const authLink = new SetContextLink(({ headers }) => {
  const token = getToken()
  return { headers: { ...headers, ...(token && { authorization: `Bearer ${token}` }) } }
})

// An expired session goes back to the login page.
const errorLink = new ErrorLink(({ error }) => {
  if (getErrorCode(error) === 'UNAUTHENTICATED' && getToken()) {
    clearToken()
    window.location.assign('/')
  }
})

export const client = new ApolloClient({
  link: ApolloLink.from([
    errorLink,
    authLink,
    new HttpLink({ uri: import.meta.env.VITE_BACKEND_URL }),
  ]),
  cache: new InMemoryCache(),
  // Shows cached data at once and updates it, since a change in one page affects the others.
  defaultOptions: { watchQuery: { fetchPolicy: 'cache-and-network' } },
})
