import { useMutation } from '@apollo/client/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import type { CategoriesQuery, CategoryColor, CategoryIcon } from '../gql/graphql.ts'
import { categoryColors, categoryIcons } from '../lib/categories.ts'
import { CREATE_CATEGORY, UPDATE_CATEGORY } from '../lib/operations.ts'
import { categorySchema } from '../lib/schemas.ts'
import { Button } from './button.tsx'
import { FormError } from './form-error.tsx'
import { Input } from './input.tsx'
import { Modal } from './modal.tsx'
import { Spinner } from './spinner.tsx'

type CategoryModalProps = {
  /** Category to edit. Without it, the modal creates a new one. */
  category?: CategoriesQuery['categories'][number]
  onClose: () => void
}

export function CategoryModal({ category, onClose }: CategoryModalProps) {
  const [createCategory] = useMutation(CREATE_CATEGORY, { refetchQueries: 'active' })
  const [updateCategory] = useMutation(UPDATE_CATEGORY, { refetchQueries: 'active' })
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      title: category?.title ?? '',
      description: category?.description ?? '',
      icon: category?.icon ?? 'BRIEFCASE',
      color: category?.color ?? 'GREEN',
    },
  })
  const { errors, isSubmitting } = formState

  const onSubmit = handleSubmit(async (input) => {
    try {
      if (category) await updateCategory({ variables: { id: category.id, input } })
      else await createCategory({ variables: { input } })
      onClose()
    } catch {
      setError('root', { message: 'Não foi possível salvar a categoria. Tente novamente.' })
    }
  })

  return (
    <Modal
      title={category ? 'Editar categoria' : 'Nova categoria'}
      description="Organize suas transações com categorias"
      onClose={onClose}
    >
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <Input
          label="Título"
          placeholder="Ex. Alimentação"
          error={errors.title?.message}
          {...register('title')}
        />
        <Input
          label="Descrição"
          placeholder="Descrição da categoria"
          helper="Opcional"
          error={errors.description?.message}
          {...register('description')}
        />

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-gray-700">Ícone</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(categoryIcons) as CategoryIcon[]).map((value) => {
              const { icon: Icon, label } = categoryIcons[value]
              return (
                <label
                  key={value}
                  title={label}
                  className="flex size-[42px] cursor-pointer items-center justify-center rounded-lg border border-gray-300 text-gray-500 hover:bg-gray-100 has-checked:border-brand-base has-checked:bg-gray-100 has-checked:text-gray-600 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-base"
                >
                  <input
                    type="radio"
                    value={value}
                    aria-label={label}
                    className="sr-only"
                    {...register('icon')}
                  />
                  <Icon aria-hidden className="size-5" />
                </label>
              )
            })}
          </div>
        </fieldset>

        <fieldset className="mb-2">
          <legend className="mb-2 text-sm font-medium text-gray-700">Cor</legend>
          <div className="flex gap-2">
            {(Object.keys(categoryColors) as CategoryColor[]).map((value) => {
              const { label, swatch } = categoryColors[value]
              return (
                <label
                  key={value}
                  title={label}
                  className="h-[30px] flex-1 cursor-pointer rounded-lg border border-gray-300 p-1 hover:bg-gray-100 has-checked:border-brand-base has-checked:bg-gray-100 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-base"
                >
                  <input
                    type="radio"
                    value={value}
                    aria-label={label}
                    className="sr-only"
                    {...register('color')}
                  />
                  <span className={`block h-full rounded-sm ${swatch}`} />
                </label>
              )
            })}
          </div>
        </fieldset>

        <FormError message={errors.root?.message} />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Spinner />}
          Salvar
        </Button>
      </form>
    </Modal>
  )
}
