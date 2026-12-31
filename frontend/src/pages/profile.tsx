import { useMutation, useQuery } from '@apollo/client/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { LogOut, Mail, UserRound } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Avatar } from '../components/avatar.tsx'
import { Button } from '../components/button.tsx'
import { FormError } from '../components/form-error.tsx'
import { Input } from '../components/input.tsx'
import { LoadingMessage, Spinner } from '../components/spinner.tsx'
import type { MeQuery } from '../gql/graphql.ts'
import { useAuth } from '../lib/auth.tsx'
import { ME, UPDATE_PROFILE } from '../lib/operations.ts'
import { profileSchema } from '../lib/schemas.ts'

export function Profile() {
  const { signOut } = useAuth()
  const { data, error } = useQuery(ME)

  return (
    <div className="mx-auto max-w-[448px] rounded-xl border border-gray-200 bg-white p-8">
      {data && <ProfileForm user={data.me} />}
      {!data && !error && <LoadingMessage>Carregando perfil...</LoadingMessage>}
      {error && !data && (
        <div className="mb-4">
          <FormError message="Não foi possível carregar o perfil. Recarregue a página." />
        </div>
      )}
      <Button variant="secondary" onClick={signOut}>
        <LogOut aria-hidden className="text-danger" />
        Sair da conta
      </Button>
    </div>
  )
}

function ProfileForm({ user }: { user: MeQuery['me'] }) {
  const [updateProfile, { data: saved }] = useMutation(UPDATE_PROFILE)
  const { register, handleSubmit, reset, setError, formState } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name },
  })
  const { errors, isSubmitting, isDirty } = formState

  const onSubmit = handleSubmit(async (input) => {
    try {
      await updateProfile({ variables: { input } })
      reset(input)
    } catch {
      setError('root', { message: 'Não foi possível salvar. Tente novamente.' })
    }
  })

  return (
    <>
      <header className="mb-8 flex flex-col items-center border-b border-gray-200 pb-8 text-center">
        <Avatar name={user.name} size="lg" />
        <h1 className="mt-6 max-w-full text-xl font-semibold wrap-anywhere">{user.name}</h1>
        <p className="max-w-full text-base text-gray-500 wrap-anywhere">{user.email}</p>
      </header>
      <form noValidate onSubmit={onSubmit} className="mb-4 flex flex-col gap-4">
        <Input
          label="Nome completo"
          icon={UserRound}
          placeholder="Seu nome completo"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <div className="mb-4">
          <Input
            label="E-mail"
            icon={Mail}
            value={user.email}
            disabled
            helper="O e-mail não pode ser alterado"
          />
        </div>
        <FormError message={errors.root?.message} />
        {saved && !isDirty && (
          <p role="status" className="text-center text-sm text-green-dark">
            Alterações salvas.
          </p>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Spinner />}
          Salvar alterações
        </Button>
      </form>
    </>
  )
}
