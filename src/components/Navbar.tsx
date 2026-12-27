import { AnimatePresence, motion, useMotionValueEvent, useScroll, type Variants } from 'motion/react'
import { useRef, useState } from 'react'
import icon from '../assets/icon.svg'
import { departments, nav } from '../data'
import { cn } from '@/lib/utils'

const spring = { type: 'spring', damping: 20, stiffness: 300 } as const
const bar: Variants = {
  expanded: { y: 0, opacity: 1, width: 'auto', transition: { ...spring, staggerChildren: 0.05 } },
  collapsed: { y: 0, opacity: 1, width: '3rem', transition: { ...spring, when: 'afterChildren', staggerChildren: 0.03, staggerDirection: -1 } },
}
const item: Variants = {
  expanded: { opacity: 1, x: 0, rotate: 0 },
  collapsed: { opacity: 0, x: -20, transition: { duration: 0.2 } },
}

export function Navbar() {
  const [open, setOpen] = useState(true)
  const { scrollY } = useScroll()

  const [menu, setMenu] = useState(false)
  // titik terjauh sebelum berbalik arah
  const turn = useRef(0)

  useMotionValueEvent(scrollY, 'change', (y) => {
    if (y > (scrollY.getPrevious() ?? 0)) {
      turn.current = y
      if (y > 150) {
        setOpen(false)
        setMenu(false)
      }
    } else if (y < 150 || turn.current - y > 220) setOpen(true)
  })

  const pick = (dep: string, role: string) => {
    setMenu(false)
    window.dispatchEvent(new CustomEvent('pick-role', { detail: { dep, role } }))
  }

  return (
    <div onMouseLeave={() => setMenu(false)} onKeyDown={(e) => e.key === 'Escape' && setMenu(false)} className="fixed left-1/2 top-4 z-50 w-max -translate-x-1/2">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={open ? 'expanded' : 'collapsed'}
        variants={bar}
        whileHover={open ? undefined : { scale: 1.1 }}
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        className={cn('relative flex h-12 items-center overflow-hidden whitespace-nowrap rounded-full border border-white/15 bg-background/70 shadow-lg backdrop-blur-md', !open && 'cursor-pointer')}
      >
        <div className={cn('flex items-center gap-0.5 px-2 sm:gap-2', !open && 'pointer-events-none')}>
          <motion.a variants={item} href="#" aria-label="Ke atas" className="shrink-0 px-1">
            <img src={icon} alt="" className="size-7" />
          </motion.a>
          {nav.map(([label, id]) => (
            <motion.a key={id} variants={item} href={`#${id}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setMenu(id === 'posisi')} onFocus={() => setMenu(id === 'posisi')} aria-expanded={id === 'posisi' ? menu : undefined} onClick={() => setMenu(false)} className="px-1 text-xs text-white/75 hover:text-white sm:px-2 sm:text-sm">{label}</motion.a>
          ))}
        </div>
        <motion.div className="pointer-events-none absolute inset-0 grid place-items-center" initial={false} animate={{ opacity: open ? 0 : 1, scale: open ? 0.8 : 1 }}>
          <img src={icon} alt="" className="size-7" />
        </motion.div>
      </motion.nav>
      <AnimatePresence>
        {menu && open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute left-1/2 top-full hidden w-[min(94vw,64rem)] -translate-x-1/2 pt-2 md:block">
            <div className="grid max-h-[70vh] grid-cols-5 gap-4 overflow-y-auto rounded-2xl border border-white/15 bg-background/95 p-5 shadow-2xl backdrop-blur-md">
              {departments.map(({ name, roles }) => (
                <div key={name}>
                  <p className="mb-2 px-2 text-sm font-bold text-primary">{name}</p>
                  {roles.map(([role]) => (
                    <a key={role} href="#posisi" onClick={() => pick(name, role)} className="block rounded-lg px-2 py-1.5 text-xs text-white/75 hover:bg-white/10 hover:text-white">{role}</a>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
