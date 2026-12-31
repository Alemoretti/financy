import { CircleDashed } from 'lucide-react'
import type { CategoryColor, CategoryIcon as IconName } from '../gql/graphql.ts'
import { categoryColors, categoryIcons } from '../lib/categories.ts'

type TagProps = { category?: { title: string; color: CategoryColor } | null }

export function CategoryTag({ category }: TagProps) {
  const color = category ? categoryColors[category.color].tag : 'bg-gray-200 text-gray-700'

  return (
    <span className={`block max-w-full truncate rounded-full px-3 py-1 text-sm font-medium ${color}`}>
      {category?.title ?? 'Sem categoria'}
    </span>
  )
}

type IconProps = { category?: { icon: IconName; color: CategoryColor } | null }

export function CategoryIcon({ category }: IconProps) {
  const Icon = category ? categoryIcons[category.icon].icon : CircleDashed
  const color = category ? categoryColors[category.color].icon : 'bg-gray-200 text-gray-600'

  return (
    <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${color}`}>
      <Icon aria-hidden className="size-4" />
    </span>
  )
}
