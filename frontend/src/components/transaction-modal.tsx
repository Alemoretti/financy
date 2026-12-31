import { useMutation, useQuery } from '@apollo/client/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { CircleArrowDown, CircleArrowUp } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'
import type { TransactionsQuery } from '../gql/graphql.ts'
import { formatAmount, parseAmount } from '../lib/format.ts'
import { CATEGORIES, CREATE_TRANSACTION, UPDATE_TRANSACTION } from '../lib/operations.ts'
import { transactionSchema } from '../lib/schemas.ts'
import { Button } from './button.tsx'
import { FormError } from './form-error.tsx'
import { Input } from './input.tsx'
import { Modal } from './modal.tsx'
import { Select } from './select.tsx'
import { Spinner } from './spinner.tsx'

const NO_CATEGORY = 'none'

const types = [
  {
    value: 'EXPENSE',
    label: 'Despesa',
    icon: CircleArrowDown,
    style: 'has-checked:border-red-base has-checked:[&_svg]:text-red-base',
  },
  {
    value: 'INCOME',
    label: 'Receita',
    icon: CircleArrowUp,
    style: 'has-checked:border-green-base has-checked:[&_svg]:text-green-base',
  },
] as const

type TransactionModalProps = {
  /** Transaction to edit. Without it, the modal creates a new one. */
  transaction?: TransactionsQuery['transactions']['items'][number]
  onClose: () => void
}

export function TransactionModal({ transaction, onClose }: TransactionModalProps) {
  const { data } = useQuery(CATEGORIES)
  const [createTransaction] = useMutation(CREATE_TRANSACTION, { refetchQueries: 'active' })
  const [updateTransaction] = useMutation(UPDATE_TRANSACTION, { refetchQueries: 'active' })
  const { register, control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: transaction?.type ?? 'EXPENSE',
      description: transaction?.description ?? '',
      date: transaction?.date ?? '',
      amountInCents: transaction?.amountInCents ?? 0,
      // An empty value shows the placeholder.
      categoryId: transaction ? (transaction.category?.id ?? NO_CATEGORY) : '',
    },
  })
  const { errors, isSubmitting } = formState

  const categoryOptions = [
    { value: NO_CATEGORY, label: 'Sem categoria' },
    ...(data?.categories ?? []).map(({ id, title }) => ({ value: id, label: title })),
  ]

  const onSubmit = handleSubmit(async ({ categoryId, ...fields }) => {
    const input = {
      ...fields,
      categoryId: categoryId && categoryId !== NO_CATEGORY ? categoryId : null,
    }
    try {
      if (transaction) await updateTransaction({ variables: { id: transaction.id, input } })
      else await createTransaction({ variables: { input } })
      onClose()
    } catch {
      setError('root', { message: 'Não foi possível salvar a transação. Tente novamente.' })
    }
  })

  return (
    <Modal
      title={transaction ? 'Editar transação' : 'Nova transação'}
      description="Registre sua despesa ou receita"
      onClose={onClose}
    >
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <fieldset className="mb-2 rounded-xl border border-gray-200 p-[7px]">
          <legend className="sr-only">Tipo</legend>
          <div className="flex">
            {types.map(({ value, label, icon: Icon, style }) => (
              <label
                key={value}
                className={`flex h-[46px] flex-1 cursor-pointer items-center justify-center gap-3 rounded-lg border border-transparent text-base text-gray-600 has-checked:bg-gray-100 has-checked:font-medium has-checked:text-gray-800 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-base ${style}`}
              >
                <input type="radio" value={value} className="sr-only" {...register('type')} />
                <Icon aria-hidden className="size-4 text-gray-400" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <Input
          label="Descrição"
          placeholder="Ex. Almoço no restaurante"
          error={errors.description?.message}
          {...register('description')}
        />
        <div className="grid grid-cols-2 items-start gap-4">
          <Input
            label="Data"
            type="date"
            required
            max="9999-12-31"
            error={errors.date?.message}
            {...register('date')}
          />
          <Controller
            control={control}
            name="amountInCents"
            render={({ field }) => (
              <Input
                {...field}
                label="Valor"
                prefix="R$"
                inputMode="numeric"
                autoComplete="off"
                value={formatAmount(field.value)}
                onChange={(event) => field.onChange(parseAmount(event.target.value))}
                error={errors.amountInCents?.message}
              />
            )}
          />
        </div>
        <div className="mb-2">
          <Controller
            control={control}
            name="categoryId"
            render={({ field }) => (
              <Select
                label="Categoria"
                placeholder="Selecione"
                value={field.value}
                onChange={field.onChange}
                options={categoryOptions}
              />
            )}
          />
        </div>

        <FormError message={errors.root?.message} />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Spinner />}
          Salvar
        </Button>
      </form>
    </Modal>
  )
}
