import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { departments } from '../data'
import { GlowBorder } from './GlowBorder'

export function Roles() {
  const [active, setActive] = useState(departments[0])

  const [picked, setPicked] = useState<{ role: string }>()

  // dipanggil dari dropdown di header
  useEffect(() => {
    const pick = (e: Event) => {
      const { dep, role } = (e as CustomEvent<{ dep: string; role: string }>).detail
      setActive(departments.find((d) => d.name === dep) ?? departments[0])
      setPicked({ role })
    }
    window.addEventListener('pick-role', pick)
    return () => window.removeEventListener('pick-role', pick)
  }, [])

  // tunggu animasi ganti tab selesai, baru scroll ke kartunya
  useEffect(() => {
    if (!picked) return
    const timer = setTimeout(() => document.getElementById(`role-${picked.role}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 600)
    return () => clearTimeout(timer)
  }, [picked])

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {departments.map((dep) => (
          <button key={dep.name} type="button" onClick={() => { setActive(dep); setPicked(undefined) }} aria-pressed={active === dep} className="relative rounded-full border border-border px-5 py-2 text-sm">
            {active === dep && <motion.span layoutId="dep" className="absolute inset-0 rounded-full bg-primary" />}
            <span className={`relative ${active === dep ? 'text-primary-foreground' : ''}`}>{dep.name} · {dep.roles.length}</span>
          </button>
        ))}
      </div>
      <p className="my-6 text-center text-muted">{active.about}</p>
      <AnimatePresence mode="wait">
        <motion.ul key={active.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }} className="flex flex-wrap justify-center gap-5">
          {active.roles.map(([name, task, learn]) => (
            <motion.li key={name} id={`role-${name}`} whileHover={{ y: -8 }} className="w-full md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)]">
              <GlowBorder active={picked?.role === name}>
                <div className="flex h-full flex-col items-center text-center">
                  <h3 className="text-lg font-bold">{name}</h3>
                  <p className="mt-2 mb-5 text-sm text-muted">{task}</p>
                  <p className="mt-auto text-xs text-primary">Kamu belajar: {learn}</p>
                </div>
              </GlowBorder>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </>
  )
}
