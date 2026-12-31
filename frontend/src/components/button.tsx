import type { ComponentProps } from 'react'

const variants = {
  primary: 'bg-brand-base text-white enabled:hover:bg-brand-dark',
  secondary: 'border border-gray-300 bg-white text-gray-700 enabled:hover:bg-gray-200',
}

const sizes = {
  md: 'h-12 w-full px-4 text-base [&_svg]:size-4.5',
  sm: 'h-9 px-3 text-sm [&_svg]:size-4',
}

type ButtonProps = Omit<ComponentProps<'button'>, 'className'> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`focus-ring flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]}`}
      {...props}
    />
  )
}
