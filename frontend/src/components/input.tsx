import type { LucideIcon } from 'lucide-react'
import { type ComponentProps, type ReactNode, useId } from 'react'
import { Field } from './field.tsx'

type InputProps = Omit<ComponentProps<'input'>, 'className' | 'id' | 'prefix'> & {
  label: string
  helper?: string
  error?: string
  icon?: LucideIcon
  prefix?: string
  action?: ReactNode
}

export function Input({
  label,
  helper,
  error,
  icon: Icon,
  prefix,
  action,
  ...props
}: InputProps) {
  const id = useId()

  return (
    <Field id={id} label={label} helper={helper} error={error}>
      <div className="flex h-12 items-center gap-3 rounded-lg border border-gray-300 bg-white px-3 has-focus-visible:border-brand-base has-disabled:opacity-50 group-data-error:border-danger">
        {/* The input comes first so the icon can follow its state. */}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helper ? `${id}-message` : undefined}
          className="peer order-2 h-full w-full min-w-0 bg-transparent text-base text-gray-800 caret-brand-base outline-none placeholder:text-gray-400"
          {...props}
        />
        {Icon && (
          <Icon
            aria-hidden
            className="order-1 size-4 shrink-0 text-gray-800 peer-placeholder-shown:text-gray-400 peer-focus:text-brand-base group-data-error:text-danger"
          />
        )}
        {prefix && <span className="order-1 text-sm">{prefix}</span>}
        {action && <span className="order-3 flex">{action}</span>}
      </div>
    </Field>
  )
}
