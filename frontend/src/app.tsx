import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './components/app-layout.tsx'
import { useAuth } from './lib/auth.tsx'
import { Categories } from './pages/categories.tsx'
import { Dashboard } from './pages/dashboard.tsx'
import { Profile } from './pages/profile.tsx'
import { SignIn } from './pages/sign-in.tsx'
import { SignUp } from './pages/sign-up.tsx'
import { Transactions } from './pages/transactions.tsx'

export function App() {
  const { isSignedIn } = useAuth()

  return (
    <BrowserRouter>
      {isSignedIn ? (
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      ) : (
        <Routes>
          <Route index element={<SignIn />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </BrowserRouter>
  )
}
