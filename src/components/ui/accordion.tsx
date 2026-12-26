import { Accordion } from '@base-ui/react/accordion'
import { ChevronDown } from 'lucide-react'

export function Faq({ items }: { items: string[][] }) {
  return (
    <Accordion.Root className="border-t border-border">
      {items.map(([q, a]) => (
        <Accordion.Item key={q} className="border-b border-border">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left font-medium">
              {q}
              <ChevronDown className="size-4 shrink-0 group-data-[panel-open]:rotate-180" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="pb-5 text-muted">{a}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
