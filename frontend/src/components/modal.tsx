import { X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import type { ReactNode } from 'react'
import { IconButton } from './icon-button.tsx'

type ModalProps = {
  title: string
  description: string
  onClose: () => void
  children: ReactNode
}

export function Modal({ title, description, onClose, children }: ModalProps) {
  return (
    <Dialog.Root open onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 flex overflow-y-auto bg-black/20 p-4">
          <Dialog.Content className="relative m-auto w-full max-w-[448px] rounded-xl border border-gray-200 bg-white p-6 outline-none">
            <header className="mb-6 flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="text-base font-semibold">{title}</Dialog.Title>
                <Dialog.Description className="text-sm text-gray-600">
                  {description}
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <IconButton label="Fechar">
                  <X />
                </IconButton>
              </Dialog.Close>
            </header>
            {children}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
