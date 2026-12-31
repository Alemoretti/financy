import { CircleArrowDown, CircleArrowUp } from 'lucide-react'
import type { TransactionType } from '../gql/graphql.ts'
import { formatCurrency } from '../lib/format.ts'

export function TypeIcon({ type }: { type: TransactionType }) {
  return type === 'INCOME' ? (
    <CircleArrowUp aria-hidden className="size-4 shrink-0 text-green-base" />
  ) : (
    <CircleArrowDown aria-hidden className="size-4 shrink-0 text-red-base" />
  )
}

export function formatSignedAmount(type: TransactionType, amountInCents: number) {
  return `${type === 'INCOME' ? '+' : '-'} ${formatCurrency(amountInCents)}`
}
