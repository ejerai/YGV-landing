import { Accordion } from '@base-ui/react/accordion'
import { Plus } from 'lucide-react'
import { motion } from 'motion/react'

export function Faq({ items }: { items: string[][] }) {
  return (
    <Accordion.Root className="space-y-4">
      {items.map(([q, a], i) => (
        <motion.div key={q} initial={{ opacity: 0, x: i % 2 ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} whileTap={{ scale: 0.98 }}>
          <Accordion.Item className="rounded-2xl bg-border p-[2px] data-[open]:bg-linear-to-r data-[open]:from-[#326bd6] data-[open]:via-[#08d8f8] data-[open]:to-[#9fe870]">
            <div className="rounded-[14px] bg-card">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center gap-4 p-5 text-left font-semibold md:text-lg">
                  <span className="text-2xl font-extrabold text-white/25 group-data-[panel-open]:text-primary">0{i + 1}</span>
                  <span className="flex-1">{q}</span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border transition duration-300 group-data-[panel-open]:rotate-[135deg] group-data-[panel-open]:bg-primary group-data-[panel-open]:text-primary-foreground">
                    <Plus className="size-5" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height,opacity] duration-300 data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0">
                <p className="px-5 pb-5 text-muted md:pl-[4.25rem]">{a}</p>
              </Accordion.Panel>
            </div>
          </Accordion.Item>
        </motion.div>
      ))}
    </Accordion.Root>
  )
}
