import { useMutation } from '@apollo/client/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, UserRoundPlus } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { AuthLayout } from '../components/auth-layout.tsx'
import { Button } from '../components/button.tsx'
import { FormError } from '../components/form-error.tsx'
import { Input } from '../components/input.tsx'
import { PasswordInput } from '../components/password-input.tsx'
import { Spinner } from '../components/spinner.tsx'
import { getErrorCode } from '../lib/apollo.ts'
import { useAuth } from '../lib/auth.tsx'
import { SIGN_IN } from '../lib/operations.ts'
import { signInSchema } from '../lib/schemas.ts'

export function SignIn() {
  const auth = useAuth()
  const [signIn] = useMutation(SIGN_IN)
  const [showsRecoveryNotice, setShowsRecoveryNotice] = useState(false)
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '', remember: false },
  })
  const { errors, isSubmitting } = formState

  const onSubmit = handleSubmit(async ({ remember, ...input }) => {
    try {
      const { data } = await signIn({ variables: { input } })
      if (data) auth.signIn(data.signIn.token, remember)
    } catch (error) {
      setError('root', {
        message:
          getErrorCode(error) === 'UNAUTHENTICATED'
            ? 'E-mail ou senha incorretos.'
            : 'Não foi possível entrar. Tente novamente.',
      })
    }
  })

  return (
    <AuthLayout
      title="Fazer login"
      subtitle="Entre na sua conta para continuar"
      alternative={{
        question: 'Ainda não tem uma conta?',
        label: 'Criar conta',
        icon: UserRoundPlus,
        to: '/sign-up',
      }}
    >
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <Input
          label="E-mail"
          type="email"
          icon={Mail}
          placeholder="mail@exemplo.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <PasswordInput
          label="Senha"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        <div className="mb-2 flex items-center justify-between gap-4 text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-gray-700">
            <input
              type="checkbox"
              className="focus-ring size-4 cursor-pointer appearance-none rounded-sm border border-gray-300 bg-white bg-center bg-no-repeat checked:border-brand-base checked:bg-brand-base checked:bg-[url(/check.svg)]"
              {...register('remember')}
            />
            Lembrar-me
          </label>
          <button
            type="button"
            onClick={() => setShowsRecoveryNotice(true)}
            className="focus-ring rounded-sm font-medium text-brand-base hover:underline"
          >
            Recuperar senha
          </button>
        </div>
        {showsRecoveryNotice && (
          <p role="status" className="text-center text-sm text-gray-600">
            A recuperação de senha ainda não está disponível.
          </p>
        )}
        <FormError message={errors.root?.message} />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Spinner />}
          Entrar
        </Button>
      </form>
    </AuthLayout>
  )
}
