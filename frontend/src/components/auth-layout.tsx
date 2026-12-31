import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import logo from '../assets/logo.svg'
import { Button } from './button.tsx'

type AuthLayoutProps = {
  title: string
  subtitle: string
  children: ReactNode
  alternative: { question: string; label: string; icon: LucideIcon; to: string }
}

export function AuthLayout({ title, subtitle, children, alternative }: AuthLayoutProps) {
  const navigate = useNavigate()
  const { icon: Icon } = alternative

  return (
    <main className="flex flex-col items-center gap-8 px-4 py-12">
      <img src={logo} alt="Financy" />
      <div className="w-full max-w-[448px] rounded-xl border border-gray-200 bg-white p-8">
        <header className="mb-8 flex flex-col gap-1 text-center">
          <h1 className="text-xl font-bold">{title}</h1>
          <p className="text-base text-gray-600">{subtitle}</p>
        </header>

        {children}

        <p className="my-6 flex items-center gap-3 text-sm text-gray-500 before:h-px before:flex-1 before:bg-gray-300 after:h-px after:flex-1 after:bg-gray-300">
          ou
        </p>
        <p className="mb-4 text-center text-sm text-gray-600">{alternative.question}</p>
        <Button variant="secondary" onClick={() => navigate(alternative.to)}>
          <Icon aria-hidden />
          {alternative.label}
        </Button>
      </div>
    </main>
  )
}
