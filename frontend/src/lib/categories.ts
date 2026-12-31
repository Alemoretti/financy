import {
  BaggageClaim,
  BookOpen,
  BriefcaseBusiness,
  CarFront,
  Dumbbell,
  Gift,
  HeartPulse,
  House,
  type LucideIcon,
  Mailbox,
  PawPrint,
  PiggyBank,
  ReceiptText,
  ShoppingCart,
  Ticket,
  ToolCase,
  Utensils,
} from 'lucide-react'
import type { CategoryColor, CategoryIcon } from '../gql/graphql.ts'

export const categoryIcons: Record<CategoryIcon, { icon: LucideIcon; label: string }> = {
  BRIEFCASE: { icon: BriefcaseBusiness, label: 'Maleta' },
  CAR: { icon: CarFront, label: 'Carro' },
  HEART: { icon: HeartPulse, label: 'Coração' },
  PIGGY_BANK: { icon: PiggyBank, label: 'Cofrinho' },
  SHOPPING_CART: { icon: ShoppingCart, label: 'Carrinho' },
  TICKET: { icon: Ticket, label: 'Ingresso' },
  TOOL_CASE: { icon: ToolCase, label: 'Caixa de ferramentas' },
  UTENSILS: { icon: Utensils, label: 'Talheres' },
  PAW: { icon: PawPrint, label: 'Pata' },
  HOUSE: { icon: House, label: 'Casa' },
  GIFT: { icon: Gift, label: 'Presente' },
  DUMBBELL: { icon: Dumbbell, label: 'Haltere' },
  BOOK: { icon: BookOpen, label: 'Livro' },
  LUGGAGE: { icon: BaggageClaim, label: 'Bagagem' },
  MAILBOX: { icon: Mailbox, label: 'Caixa de correio' },
  RECEIPT: { icon: ReceiptText, label: 'Recibo' },
}

type ColorStyle = { label: string; tag: string; icon: string; text: string; swatch: string }

export const categoryColors: Record<CategoryColor, ColorStyle> = {
  GREEN: {
    label: 'Verde',
    tag: 'bg-green-light text-green-dark',
    icon: 'bg-green-light text-green-base',
    text: 'text-green-base',
    swatch: 'bg-green-base',
  },
  BLUE: {
    label: 'Azul',
    tag: 'bg-blue-light text-blue-dark',
    icon: 'bg-blue-light text-blue-base',
    text: 'text-blue-base',
    swatch: 'bg-blue-base',
  },
  PURPLE: {
    label: 'Roxo',
    tag: 'bg-purple-light text-purple-dark',
    icon: 'bg-purple-light text-purple-base',
    text: 'text-purple-base',
    swatch: 'bg-purple-base',
  },
  PINK: {
    label: 'Rosa',
    tag: 'bg-pink-light text-pink-dark',
    icon: 'bg-pink-light text-pink-base',
    text: 'text-pink-base',
    swatch: 'bg-pink-base',
  },
  RED: {
    label: 'Vermelho',
    tag: 'bg-red-light text-red-dark',
    icon: 'bg-red-light text-red-base',
    text: 'text-red-base',
    swatch: 'bg-red-base',
  },
  ORANGE: {
    label: 'Laranja',
    tag: 'bg-orange-light text-orange-dark',
    icon: 'bg-orange-light text-orange-base',
    text: 'text-orange-base',
    swatch: 'bg-orange-base',
  },
  YELLOW: {
    label: 'Amarelo',
    tag: 'bg-yellow-light text-yellow-dark',
    icon: 'bg-yellow-light text-yellow-base',
    text: 'text-yellow-base',
    swatch: 'bg-yellow-base',
  },
}
