import { Eye, EyeClosed, Lock } from 'lucide-react'
import { type ComponentProps, useState } from 'react'
import { Input } from './input.tsx'

export function PasswordInput(props: Omit<ComponentProps<typeof Input>, 'type' | 'icon' | 'action'>) {
  const [isVisible, setIsVisible] = useState(false)
  const label = isVisible ? 'Ocultar senha' : 'Mostrar senha'

  return (
    <Input
      type={isVisible ? 'text' : 'password'}
      icon={Lock}
      placeholder="Digite sua senha"
      action={
        <button
          type="button"
          aria-label={label}
          title={label}
          onClick={() => setIsVisible(!isVisible)}
          className="focus-ring rounded-sm text-gray-700"
        >
          {isVisible ? <Eye className="size-4" /> : <EyeClosed className="size-4" />}
        </button>
      }
      {...props}
    />
  )
}
