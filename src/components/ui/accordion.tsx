import { Tabs } from '@base-ui/react/tabs'
import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

export function Faq({ items }: { items: string[][] }) {
  const [active, setActive] = useState(0)
  const [question, answer] = items[active]

  return (
    <Tabs.Root value={active} onValueChange={(v) => setActive(Number(v))} orientation="vertical" className="grid gap-4 md:grid-cols-2">
      <Tabs.List className="flex flex-col gap-2">
        {items.map(([q], i) => (
          <Tabs.Tab key={q} value={i} className="group relative flex flex-1 items-center justify-between gap-4 rounded-2xl border border-border px-5 py-4 text-left font-semibold data-[active]:border-transparent">
            {active === i && <motion.span layoutId="faq" className="absolute inset-0 rounded-2xl bg-linear-to-r from-[#0a3184] to-[#10807a]" />}
            <span className="relative">{q}</span>
            <ArrowRight className="relative size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
          </Tabs.Tab>
        ))}
      </Tabs.List>
      <Tabs.Panel value={active} className="relative flex min-h-72 items-center overflow-hidden rounded-3xl bg-linear-to-br from-[#1257b8] via-[#0a80a8] to-[#10807a] p-8 md:p-12">
        <span aria-hidden="true" className="absolute -bottom-12 right-2 text-[16rem] font-black leading-none text-white/10">?</span>
        <AnimatePresence mode="wait">
          <motion.div key={question} initial={{ opacity: 0, y: 30, rotateX: -35 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="relative">
            <p className="text-sm font-medium text-white/70">{question}</p>
            <p className="mt-4 text-2xl font-bold leading-snug md:text-3xl">{answer}</p>
          </motion.div>
        </AnimatePresence>
      </Tabs.Panel>
    </Tabs.Root>
  )
}
