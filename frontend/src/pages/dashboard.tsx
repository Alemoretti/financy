import { useQuery } from '@apollo/client/react'
import { ChevronRight, CircleArrowDown, CircleArrowUp, Plus, Wallet } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { Link } from 'react-router'
import { CategoryIcon, CategoryTag } from '../components/category-badge.tsx'
import { LoadError } from '../components/load-error.tsx'
import { LoadingMessage } from '../components/spinner.tsx'
import { TransactionModal } from '../components/transaction-modal.tsx'
import { formatSignedAmount, TypeIcon } from '../components/transaction-type.tsx'
import { formatCurrency, formatDate, formatItemCount, getCurrentMonth } from '../lib/format.ts'
import { CATEGORIES, SUMMARY, TRANSACTIONS } from '../lib/operations.ts'

const RECENT_COUNT = 5
const TOP_CATEGORIES_COUNT = 5

export function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const summary = useQuery(SUMMARY, { variables: { month: getCurrentMonth() } })
  const recent = useQuery(TRANSACTIONS, { variables: { page: 1, pageSize: RECENT_COUNT } })
  const categories = useQuery(CATEGORIES)

  const totals = summary.data?.summary
  const transactions = recent.data?.transactions.items
  const topCategories = categories.data?.categories
    .toSorted((a, b) => b.totalInCents - a.totalInCents)
    .slice(0, TOP_CATEGORIES_COUNT)

  return (
    <>
      <h1 className="sr-only">Dashboard</h1>
      {summary.error && !totals && <LoadError onRetry={() => summary.refetch()} />}
      <div className="grid items-start gap-4 md:gap-6 lg:grid-cols-3">
        <SummaryCard
          icon={<Wallet className="text-purple-base" />}
          label="Saldo total"
          cents={totals?.balanceInCents}
        />
        <SummaryCard
          icon={<CircleArrowUp className="text-brand-base" />}
          label="Receitas do mês"
          cents={totals?.incomeInCents}
        />
        <SummaryCard
          icon={<CircleArrowDown className="text-red-base" />}
          label="Despesas do mês"
          cents={totals?.expenseInCents}
        />

        <Panel title="Transações recentes" link={{ to: '/transactions', label: 'Ver todas' }} isWide>
          {!transactions && !recent.error && (
            <LoadingMessage>Carregando transações...</LoadingMessage>
          )}
          {!transactions && recent.error && <LoadError onRetry={() => recent.refetch()} />}
          {transactions?.length === 0 && (
            <p className="p-10 text-center text-sm text-gray-600">
              Você ainda não tem transações. Registre a primeira.
            </p>
          )}
          <ul>
            {transactions?.map((transaction) => (
              <li
                key={transaction.id}
                className="flex h-20 items-center gap-4 border-b border-gray-200 px-4 sm:px-6"
              >
                <CategoryIcon category={transaction.category} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-medium">{transaction.description}</p>
                  <p className="text-sm text-gray-600">{formatDate(transaction.date)}</p>
                </div>
                <div className="hidden w-40 justify-center sm:flex">
                  <CategoryTag category={transaction.category} />
                </div>
                <p className="flex min-w-30 items-center justify-end gap-2 text-sm font-semibold whitespace-nowrap">
                  {formatSignedAmount(transaction.type, transaction.amountInCents)}
                  <TypeIcon type={transaction.type} />
                </p>
              </li>
            ))}
          </ul>
          <div className="flex justify-center py-5">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="focus-ring flex items-center gap-1 rounded-sm text-sm font-medium text-brand-base hover:underline"
            >
              <Plus aria-hidden className="size-5" />
              Nova transação
            </button>
          </div>
        </Panel>

        <Panel title="Categorias" link={{ to: '/categories', label: 'Gerenciar' }}>
          {!topCategories && !categories.error && (
            <LoadingMessage>Carregando categorias...</LoadingMessage>
          )}
          {!topCategories && categories.error && (
            <LoadError onRetry={() => categories.refetch()} />
          )}
          {topCategories?.length === 0 && (
            <p className="p-10 text-center text-sm text-gray-600">Você ainda não tem categorias.</p>
          )}
          {topCategories && topCategories.length > 0 && (
            <ul className="flex flex-col gap-5 p-6">
              {topCategories.map((category) => (
                <li key={category.id} className="flex items-center gap-2 text-sm">
                  <div className="flex min-w-0 flex-1">
                    <CategoryTag category={category} />
                  </div>
                  <span className="shrink-0 text-gray-600">
                    {formatItemCount(category.transactionCount)}
                  </span>
                  <span className="min-w-21 shrink-0 text-right font-semibold">
                    {formatCurrency(category.totalInCents)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      {isModalOpen && <TransactionModal onClose={() => setIsModalOpen(false)} />}
    </>
  )
}

type SummaryCardProps = { icon: ReactNode; label: string; cents: number | undefined }

function SummaryCard({ icon, label, cents }: SummaryCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6">
      <p className="flex items-center gap-3 text-xs leading-5 font-medium tracking-[0.6px] text-gray-500 uppercase [&_svg]:size-5">
        {icon}
        {label}
      </p>
      <strong className="truncate text-value font-bold">
        {cents === undefined ? '–' : formatCurrency(cents)}
      </strong>
    </div>
  )
}

type PanelProps = {
  title: string
  link: { to: string; label: string }
  isWide?: boolean
  children: ReactNode
}

function Panel({ title, link, isWide, children }: PanelProps) {
  return (
    <section
      className={`min-w-0 rounded-xl border border-gray-200 bg-white ${isWide ? 'lg:col-span-2' : ''}`}
    >
      <header className="flex items-center justify-between border-b border-gray-200 py-5 pr-4 pl-6">
        <h2 className="text-xs font-medium tracking-[0.6px] text-gray-500 uppercase">{title}</h2>
        <Link
          to={link.to}
          className="focus-ring flex items-center gap-1 rounded-sm text-sm font-medium text-brand-base hover:underline"
        >
          {link.label}
          <ChevronRight aria-hidden className="size-5" />
        </Link>
      </header>
      {children}
    </section>
  )
}
