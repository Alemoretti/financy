import type { ReactNode } from 'react'

type FieldProps = {
  id: string
  label: string
  helper?: string
  error?: string
  children: ReactNode
}

/** Label, helper and error message around an input or select. */
export function Field({ id, label, helper, error, children }: FieldProps) {
  return (
    <div className="group flex min-w-0 flex-col gap-2" data-error={error ? true : undefined}>
      <label
        htmlFor={id}
        className="text-sm font-medium text-gray-700 group-focus-within:text-brand-base group-data-error:text-danger"
      >
        {label}
      </label>
      {children}
      {(error ?? helper) && (
        <p
          id={`${id}-message`}
          role={error ? 'alert' : undefined}
          className="text-xs text-gray-500 group-data-error:text-danger"
        >
          {error ?? helper}
        </p>
      )}
    </div>
  )
}
