const KEY = 'financy:token'

export function getToken() {
  return localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY)
}

/** Without "remember", the browser forgets the token when the tab closes. */
export function saveToken(token: string, remember: boolean) {
  clearToken()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(KEY, token)
}

export function clearToken() {
  localStorage.removeItem(KEY)
  sessionStorage.removeItem(KEY)
}
