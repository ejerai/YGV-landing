import { motion, useMotionValueEvent, useScroll, type Variants } from 'motion/react'
import { useState } from 'react'
import icon from '../assets/icon.svg'
import { APPLY_URL, nav } from '../data'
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

  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0
    if (y > previous && y > 150) setOpen(false)
    else if (y < previous) setOpen(true)
  })

  return (
    <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2">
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
            <motion.a key={id} variants={item} href={`#${id}`} className="px-1 text-xs text-white/75 hover:text-white sm:px-2 sm:text-sm">{label}</motion.a>
          ))}
          <motion.a variants={item} href={APPLY_URL} target="_blank" rel="noreferrer" className="hidden rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground sm:block">Daftar</motion.a>
        </div>
        <motion.div className="pointer-events-none absolute inset-0 grid place-items-center" initial={false} animate={{ opacity: open ? 0 : 1, scale: open ? 0.8 : 1 }}>
          <img src={icon} alt="" className="size-7" />
        </motion.div>
      </motion.nav>
    </div>
  )
}
