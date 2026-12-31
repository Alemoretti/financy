import { Check, ChevronDown } from 'lucide-react'
import { Select as RadixSelect } from 'radix-ui'
import { useId } from 'react'
import { Field } from './field.tsx'

type SelectProps = {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  placeholder?: string
  error?: string
}

export function Select({ label, value, onChange, options, placeholder, error }: SelectProps) {
  const id = useId()

  return (
    <Field id={id} label={label} error={error}>
      <RadixSelect.Root value={value} onValueChange={onChange}>
        <RadixSelect.Trigger
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-message` : undefined}
          className="group/trigger flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-gray-300 bg-white px-3 text-left text-base outline-none focus-visible:border-brand-base group-data-error:border-danger data-placeholder:text-gray-400"
        >
          <span className="truncate">
            <RadixSelect.Value placeholder={placeholder} />
          </span>
          <ChevronDown
            aria-hidden
            className="size-4 shrink-0 text-gray-700 group-data-[state=open]/trigger:rotate-180"
          />
        </RadixSelect.Trigger>
        <RadixSelect.Portal>
          <RadixSelect.Content
            position="popper"
            sideOffset={8}
            className="z-50 max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg"
          >
            <RadixSelect.Viewport className="py-2">
              {options.map((option) => (
                <RadixSelect.Item
                  key={option.value}
                  value={option.value}
                  className="flex cursor-pointer items-center justify-between gap-3 px-3 py-1.5 text-base outline-none data-highlighted:bg-gray-100 data-[state=checked]:font-medium"
                >
                  <span className="truncate">
                    <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
                  </span>
                  <RadixSelect.ItemIndicator>
                    <Check aria-hidden className="size-4 text-success" />
                  </RadixSelect.ItemIndicator>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    </Field>
  )
}
