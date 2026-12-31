import type { ComponentProps } from 'react'

type IconButtonProps = Omit<ComponentProps<'button'>, 'className' | 'aria-label'> & {
  label: string
  tone?: 'default' | 'danger'
  isActive?: boolean
}

/** Square button for icons and page numbers. */
export function IconButton({ label, tone = 'default', isActive, ...props }: IconButtonProps) {
  const color = isActive
    ? 'border-brand-base bg-brand-base text-white'
    : `border-gray-300 bg-white enabled:hover:bg-gray-200 ${tone === 'danger' ? 'text-danger' : 'text-gray-700'}`

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`focus-ring flex size-8 shrink-0 items-center justify-center rounded-lg border text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4 ${color}`}
      {...props}
    />
  )
}
