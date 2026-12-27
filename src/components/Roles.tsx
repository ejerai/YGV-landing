import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { departments } from '../data'

export function Roles() {
  const [active, setActive] = useState(departments[0])

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {departments.map((dep) => (
          <button key={dep.name} type="button" onClick={() => setActive(dep)} aria-pressed={active === dep} className="relative rounded-full border border-border px-5 py-2 text-sm">
            {active === dep && <motion.span layoutId="dep" className="absolute inset-0 rounded-full bg-primary" />}
            <span className={`relative ${active === dep ? 'text-primary-foreground' : ''}`}>{dep.name} · {dep.roles.length}</span>
          </button>
        ))}
      </div>
      <p className="my-6 text-center text-muted">{active.about}</p>
      <AnimatePresence mode="wait">
        <motion.ul key={active.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }} className="flex flex-wrap justify-center gap-5">
          {active.roles.map(([name, task, learn]) => (
            <motion.li key={name} whileHover={{ y: -8 }} className="group relative w-full md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)]">
              <div aria-hidden="true" className="absolute inset-1 rounded-2xl bg-linear-to-r from-[#326bd6] via-[#08d8f8] to-[#9fe870] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-70" />
              <div className="relative flex h-full flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-colors duration-300 group-hover:border-transparent">
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="mt-2 mb-5 text-sm text-muted">{task}</p>
                <p className="mt-auto text-xs text-primary">Kamu belajar: {learn}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </>
  )
}
