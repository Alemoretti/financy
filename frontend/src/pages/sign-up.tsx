import { useMutation } from '@apollo/client/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { LogIn, Mail, UserRound } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { AuthLayout } from '../components/auth-layout.tsx'
import { Button } from '../components/button.tsx'
import { FormError } from '../components/form-error.tsx'
import { Input } from '../components/input.tsx'
import { PasswordInput } from '../components/password-input.tsx'
import { Spinner } from '../components/spinner.tsx'
import { getErrorCode } from '../lib/apollo.ts'
import { useAuth } from '../lib/auth.tsx'
import { SIGN_UP } from '../lib/operations.ts'
import { signUpSchema } from '../lib/schemas.ts'

export function SignUp() {
  const auth = useAuth()
  const [signUp] = useMutation(SIGN_UP)
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: '', email: '', password: '' },
  })
  const { errors, isSubmitting } = formState

  const onSubmit = handleSubmit(async (input) => {
    try {
      const { data } = await signUp({ variables: { input } })
      if (data) auth.signIn(data.signUp.token, false)
    } catch (error) {
      if (getErrorCode(error) === 'CONFLICT') {
        setError('email', { message: 'Este e-mail já está em uso.' }, { shouldFocus: true })
      } else {
        setError('root', { message: 'Não foi possível criar a conta. Tente novamente.' })
      }
    }
  })

  return (
    <AuthLayout
      title="Criar conta"
      subtitle="Comece a controlar suas finanças ainda hoje"
      alternative={{ question: 'Já tem uma conta?', label: 'Fazer login', icon: LogIn, to: '/' }}
    >
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <Input
          label="Nome completo"
          icon={UserRound}
          placeholder="Seu nome completo"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          label="E-mail"
          type="email"
          icon={Mail}
          placeholder="mail@exemplo.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <div className="mb-2">
          <PasswordInput
            label="Senha"
            helper="A senha deve ter no mínimo 8 caracteres"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register('password')}
          />
        </div>
        <FormError message={errors.root?.message} />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Spinner />}
          Cadastrar
        </Button>
      </form>
    </AuthLayout>
  )
}
