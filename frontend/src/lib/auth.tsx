import { useApolloClient } from '@apollo/client/react'
import { createContext, type ReactNode, use, useState } from 'react'
import { clearToken, getToken, saveToken } from './session.ts'

type Auth = {
  isSignedIn: boolean
  signIn: (token: string, remember: boolean) => void
  signOut: () => Promise<void>
}

const AuthContext = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const client = useApolloClient()
  const [isSignedIn, setIsSignedIn] = useState(() => getToken() !== null)

  function signIn(token: string, remember: boolean) {
    saveToken(token, remember)
    setIsSignedIn(true)
  }

  async function signOut() {
    clearToken()
    setIsSignedIn(false)
    // The next user must never see cached data from this one.
    await client.clearStore()
  }

  return <AuthContext value={{ isSignedIn, signIn, signOut }}>{children}</AuthContext>
}

export function useAuth() {
  const auth = use(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside AuthProvider')
  return auth
}
