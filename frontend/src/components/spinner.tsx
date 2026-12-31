import { LoaderCircle } from 'lucide-react'

export function Spinner() {
  return <LoaderCircle aria-hidden className="size-4 animate-spin" />
}

export function LoadingMessage({ children }: { children: string }) {
  return (
    <p role="status" className="flex items-center justify-center gap-2 p-10 text-sm text-gray-600">
      <Spinner />
      {children}
    </p>
  )
}
