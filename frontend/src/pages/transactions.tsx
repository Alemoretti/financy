import { useMutation, useQuery } from '@apollo/client/react'
import { ChevronLeft, ChevronRight, Search, SquarePen, Trash } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CategoryIcon, CategoryTag } from '../components/category-badge.tsx'
import { IconButton } from '../components/icon-button.tsx'
import { Input } from '../components/input.tsx'
import { LoadError } from '../components/load-error.tsx'
import { PageHeader } from '../components/page-header.tsx'
import { Select } from '../components/select.tsx'
import { LoadingMessage } from '../components/spinner.tsx'
import { TransactionModal } from '../components/transaction-modal.tsx'
import { formatSignedAmount, TypeIcon } from '../components/transaction-type.tsx'
import type { TransactionsQuery, TransactionType } from '../gql/graphql.ts'
import { formatDate, formatMonth, getVisiblePages } from '../lib/format.ts'
import {
  CATEGORIES,
  DELETE_TRANSACTION,
  TRANSACTION_MONTHS,
  TRANSACTIONS,
} from '../lib/operations.ts'

type Transaction = TransactionsQuery['transactions']['items'][number]

const PAGE_SIZE = 10
const ALL = 'all'

export function Transactions() {
  const [searchText, setSearchText] = useState('')
  const [filter, setFilter] = useState({ search: '', type: ALL, categoryId: ALL, month: ALL })
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState<{ transaction?: Transaction } | null>(null)

  const { data: categoryData } = useQuery(CATEGORIES)
  const { data: monthData } = useQuery(TRANSACTION_MONTHS)
  const [deleteTransaction, deletion] = useMutation(DELETE_TRANSACTION, {
    refetchQueries: 'active',
  })
  const query = useQuery(TRANSACTIONS, {
    variables: {
      page,
      pageSize: PAGE_SIZE,
      filter: {
        search: filter.search || null,
        type: filter.type === ALL ? null : (filter.type as TransactionType),
        categoryId: filter.categoryId === ALL ? null : filter.categoryId,
        month: filter.month === ALL ? null : filter.month,
      },
    },
  })
  // Keeps the current rows on screen while the next ones load.
  const result = (query.data ?? (query.error ? undefined : query.previousData))?.transactions
  const total = result?.total ?? 0
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))

  function changeFilter(change: Partial<typeof filter>) {
    setFilter((current) => ({ ...current, ...change }))
    setPage(1)
  }

  // Waits for a pause in typing before searching.
  useEffect(() => {
    if (searchText.trim() === filter.search) return
    const timeout = setTimeout(() => changeFilter({ search: searchText.trim() }), 300)
    return () => clearTimeout(timeout)
  }, [searchText, filter.search])

  // Deleting the last row of the last page leaves it empty.
  useEffect(() => {
    if (query.data && page > pageCount) setPage(pageCount)
  }, [query.data, page, pageCount])

  function handleDelete({ id, description }: Transaction) {
    if (window.confirm(`Deseja excluir a transação "${description}"?`)) {
      // The error is shown from the mutation state.
      deleteTransaction({ variables: { id } }).catch(() => {})
    }
  }

  const months = monthData?.transactionMonths ?? []
  // The selected month stays in the list even after its last transaction is deleted.
  const monthOptions =
    filter.month === ALL || months.includes(filter.month) ? months : [filter.month, ...months]
  const isFiltered = Object.values(filter).some((value) => value && value !== ALL)

  return (
    <>
      <PageHeader
        title="Transações"
        subtitle="Gerencie todas as suas transações financeiras"
        actionLabel="Nova transação"
        onAction={() => setModal({})}
      />

      <section
        aria-label="Filtros"
        className="mb-8 grid gap-4 rounded-xl border border-gray-200 bg-white px-6 pt-5 pb-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Input
          label="Buscar"
          type="search"
          icon={Search}
          placeholder="Buscar por descrição"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <Select
          label="Tipo"
          value={filter.type}
          onChange={(type) => changeFilter({ type })}
          options={[
            { value: ALL, label: 'Todos' },
            { value: 'INCOME', label: 'Entrada' },
            { value: 'EXPENSE', label: 'Saída' },
          ]}
        />
        <Select
          label="Categoria"
          value={filter.categoryId}
          onChange={(categoryId) => changeFilter({ categoryId })}
          options={[
            { value: ALL, label: 'Todas' },
            ...(categoryData?.categories ?? []).map(({ id, title }) => ({
              value: id,
              label: title,
            })),
          ]}
        />
        <Select
          label="Período"
          value={filter.month}
          onChange={(month) => changeFilter({ month })}
          options={[
            { value: ALL, label: 'Todos' },
            ...monthOptions.map((month) => ({ value: month, label: formatMonth(month) })),
          ]}
        />
      </section>

      {deletion.error && (
        <p role="alert" className="mb-4 text-sm text-danger">
          Não foi possível excluir a transação. Tente novamente.
        </p>
      )}

      <section
        aria-label="Lista de transações"
        aria-busy={query.loading}
        className="overflow-hidden rounded-xl border border-gray-200 bg-white"
      >
        {!result && !query.error && <LoadingMessage>Carregando transações...</LoadingMessage>}
        {!result && query.error && <LoadError onRetry={() => query.refetch()} />}
        {result && total === 0 && (
          <p className="p-10 text-center text-sm text-gray-600">
            {isFiltered
              ? 'Nenhuma transação encontrada com esses filtros.'
              : 'Você ainda não tem transações. Registre a primeira.'}
          </p>
        )}
        {result && total > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] table-fixed text-sm">
                <thead className="text-xs tracking-[0.6px] text-gray-500 uppercase [&_th]:px-6 [&_th]:py-5 [&_th]:font-medium">
                  <tr>
                    <th className="text-left">Descrição</th>
                    <th className="w-28 text-center">Data</th>
                    <th className="w-50 text-center">Categoria</th>
                    <th className="w-34 text-center">Tipo</th>
                    <th className="w-50 text-right">Valor</th>
                    <th className="w-30 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="border-b border-gray-200 [&_td]:h-[72px] [&_td]:px-6 [&_tr]:border-t [&_tr]:border-gray-200">
                  {result.items.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>
                        <div className="flex items-center gap-4">
                          <CategoryIcon category={transaction.category} />
                          <span className="truncate text-base font-medium">
                            {transaction.description}
                          </span>
                        </div>
                      </td>
                      <td className="text-center text-gray-600">{formatDate(transaction.date)}</td>
                      <td>
                        <div className="flex justify-center">
                          <CategoryTag category={transaction.category} />
                        </div>
                      </td>
                      <td>
                        <div
                          className={`flex items-center justify-center gap-2 font-medium ${transaction.type === 'INCOME' ? 'text-green-dark' : 'text-red-dark'}`}
                        >
                          <TypeIcon type={transaction.type} />
                          {transaction.type === 'INCOME' ? 'Entrada' : 'Saída'}
                        </div>
                      </td>
                      <td className="text-right font-semibold whitespace-nowrap">
                        {formatSignedAmount(transaction.type, transaction.amountInCents)}
                      </td>
                      <td>
                        <div className="flex justify-end gap-2">
                          <IconButton
                            label={`Excluir ${transaction.description}`}
                            tone="danger"
                            disabled={deletion.loading}
                            onClick={() => handleDelete(transaction)}
                          >
                            <Trash />
                          </IconButton>
                          <IconButton
                            label={`Editar ${transaction.description}`}
                            onClick={() => setModal({ transaction })}
                          >
                            <SquarePen />
                          </IconButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
              <p className="text-sm text-gray-600 [&_b]:font-medium [&_b]:text-gray-700">
                <b>{(page - 1) * PAGE_SIZE + 1}</b> a <b>{Math.min(page * PAGE_SIZE, total)}</b> |{' '}
                <b>{total}</b> {total === 1 ? 'resultado' : 'resultados'}
              </p>
              <nav aria-label="Paginação" className="flex gap-2">
                <IconButton
                  label="Página anterior"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  <ChevronLeft />
                </IconButton>
                {getVisiblePages(page, pageCount).map((number) => (
                  <IconButton
                    key={number}
                    label={`Página ${number}`}
                    isActive={number === page}
                    aria-current={number === page ? 'page' : undefined}
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </IconButton>
                ))}
                <IconButton
                  label="Próxima página"
                  disabled={page >= pageCount}
                  onClick={() => setPage(page + 1)}
                >
                  <ChevronRight />
                </IconButton>
              </nav>
            </footer>
          </>
        )}
      </section>

      {modal && <TransactionModal transaction={modal.transaction} onClose={() => setModal(null)} />}
    </>
  )
}
