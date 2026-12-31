const sizes = {
  sm: 'size-9 text-sm font-medium',
  lg: 'size-16 text-2xl font-medium',
}

/** Circle with the initials of the first and last names. */
export function Avatar({ name, size = 'sm' }: { name: string; size?: keyof typeof sizes }) {
  const words = name.split(/\s+/).filter(Boolean)
  const initials = [words[0], words.length > 1 ? words[words.length - 1] : '']
    .map((word) => (word ? [...word][0] : ''))
    .join('')

  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-gray-300 text-gray-800 uppercase ${sizes[size]}`}
    >
      {initials}
    </span>
  )
}
