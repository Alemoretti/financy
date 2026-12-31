import { Plus } from 'lucide-react'
import { Button } from './button.tsx'

type PageHeaderProps = {
  title: string
  subtitle: string
  actionLabel: string
  onAction: () => void
}

export function PageHeader({ title, subtitle, actionLabel, onAction }: PageHeaderProps) {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-0.5">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-base text-gray-600">{subtitle}</p>
      </div>
      <Button size="sm" onClick={onAction}>
        <Plus aria-hidden />
        {actionLabel}
      </Button>
    </header>
  )
}
