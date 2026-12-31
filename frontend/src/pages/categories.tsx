import { useMutation, useQuery } from '@apollo/client/react'
import { ArrowUpDown, SquarePen, Tag, Trash } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { CategoryIcon, CategoryTag } from '../components/category-badge.tsx'
import { CategoryModal } from '../components/category-modal.tsx'
import { IconButton } from '../components/icon-button.tsx'
import { LoadError } from '../components/load-error.tsx'
import { PageHeader } from '../components/page-header.tsx'
import { LoadingMessage } from '../components/spinner.tsx'
import type { CategoriesQuery } from '../gql/graphql.ts'
import { categoryColors, categoryIcons } from '../lib/categories.ts'
import { formatItemCount } from '../lib/format.ts'
import { CATEGORIES, DELETE_CATEGORY, TRANSACTION_COUNT } from '../lib/operations.ts'

type Category = CategoriesQuery['categories'][number]

export function Categories() {
  const { data, error, refetch } = useQuery(CATEGORIES)
  const { data: transactionData } = useQuery(TRANSACTION_COUNT)
  const [deleteCategory, deletion] = useMutation(DELETE_CATEGORY, { refetchQueries: 'active' })
  const [modal, setModal] = useState<{ category?: Category } | null>(null)

  const categories = data?.categories ?? []
  const mostUsed = categories.reduce<Category | null>(
    (best, item) => (item.transactionCount > (best?.transactionCount ?? 0) ? item : best),
    null,
  )
  const MostUsedIcon = mostUsed ? categoryIcons[mostUsed.icon].icon : Tag

  function handleDelete({ id, title, transactionCount }: Category) {
    const warning = transactionCount > 0 ? '\nAs transações dela ficarão sem categoria.' : ''
    if (window.confirm(`Deseja excluir a categoria "${title}"?${warning}`)) {
      // The error is shown from the mutation state.
      deleteCategory({ variables: { id } }).catch(() => {})
    }
  }

  return (
    <>
      <PageHeader
        title="Categorias"
        subtitle="Organize suas transações por categorias"
        actionLabel="Nova categoria"
        onAction={() => setModal({})}
      />

      <div className="mb-8 grid gap-4 md:grid-cols-3 md:gap-6">
        <Stat
          icon={<Tag className="text-gray-700" />}
          value={data ? categories.length : '–'}
          label="Total de categorias"
        />
        <Stat
          icon={<ArrowUpDown className="text-purple-base" />}
          value={transactionData?.transactions.total ?? '–'}
          label="Total de transações"
        />
        <Stat
          icon={
            <MostUsedIcon
              className={mostUsed ? categoryColors[mostUsed.color].text : 'text-gray-400'}
            />
          }
          value={mostUsed?.title ?? '–'}
          label="Categoria mais utilizada"
        />
      </div>

      {deletion.error && (
        <p role="alert" className="mb-4 text-sm text-danger">
          Não foi possível excluir a categoria. Tente novamente.
        </p>
      )}

      {!data && !error && <LoadingMessage>Carregando categorias...</LoadingMessage>}
      {!data && error && <LoadError onRetry={() => refetch()} />}
      {data && categories.length === 0 && (
        <p className="rounded-xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-600">
          Você ainda não tem categorias. Crie a primeira para organizar suas transações.
        </p>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <li
            key={category.id}
            className="flex flex-col rounded-xl border border-gray-200 bg-white p-6"
          >
            <div className="mb-5 flex items-start justify-between">
              <CategoryIcon category={category} />
              <div className="flex gap-2">
                <IconButton
                  label={`Excluir ${category.title}`}
                  tone="danger"
                  disabled={deletion.loading}
                  onClick={() => handleDelete(category)}
                >
                  <Trash />
                </IconButton>
                <IconButton
                  label={`Editar ${category.title}`}
                  onClick={() => setModal({ category })}
                >
                  <SquarePen />
                </IconButton>
              </div>
            </div>
            <h2 className="mb-1 truncate text-base font-semibold">{category.title}</h2>
            <p className="mb-5 line-clamp-2 min-h-10 text-sm text-gray-600 wrap-anywhere">
              {category.description}
            </p>
            <div className="mt-auto flex items-center justify-between gap-2">
              <CategoryTag category={category} />
              <span className="shrink-0 text-sm text-gray-600">
                {formatItemCount(category.transactionCount)}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {modal && <CategoryModal category={modal.category} onClose={() => setModal(null)} />}
    </>
  )
}

function Stat({ icon, value, label }: { icon: ReactNode; value: ReactNode; label: string }) {
  return (
    <div className="flex gap-4 rounded-xl border border-gray-200 bg-white p-6">
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center [&_svg]:size-6"
      >
        {icon}
      </span>
      <div className="flex min-w-0 flex-col gap-2">
        <strong className="truncate text-value font-bold">{value}</strong>
        <span className="text-xs font-medium tracking-[0.6px] text-gray-500 uppercase">
          {label}
        </span>
      </div>
    </div>
  )
}
