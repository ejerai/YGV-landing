import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useRef, useState } from 'react'
import icon from '../assets/icon.svg'
import { departments, nav } from '../data'

// satu kurva untuk semua gerakan header supaya logo dan menu bergerak serempak
const glide = { duration: 0.7, ease: [0.76, 0, 0.24, 1] } as const

export function Navbar() {
  const [open, setOpen] = useState(true)
  const [menu, setMenu] = useState(false)
  const { scrollY } = useScroll()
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
      <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...glide, y: { ...glide, delay: 0.9 }, opacity: { ...glide, delay: 0.9 } }} className="flex h-12 items-center rounded-full border border-white/15 bg-background/70 px-[9px] shadow-lg backdrop-blur-md">
        {/* menu menyempit, jadi logo ikut meluncur ke tengah sambil berputar */}
        <motion.a
          href="#"
          aria-label={open ? 'Ke atas' : 'Buka menu'}
          onClick={(e) => {
            if (open) return
            e.preventDefault()
            setOpen(true)
          }}
          initial={false}
          animate={{ rotate: open ? 0 : 360, scale: open ? 1 : 1.12 }}
          transition={glide}
          className="shrink-0"
        >
          <img src={icon} alt="" className="size-7" />
        </motion.a>
        <motion.div initial={false} animate={{ width: open ? 'auto' : 0, opacity: open ? 1 : 0 }} transition={glide} inert={!open} className="overflow-hidden whitespace-nowrap">
          <div className="flex w-max items-center gap-0.5 pl-1 pr-1 sm:gap-2 sm:pl-2">
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setMenu(id === 'posisi')} onFocus={() => setMenu(id === 'posisi')} aria-expanded={id === 'posisi' ? menu : undefined} onClick={() => setMenu(false)} className="px-1 text-xs text-white/75 hover:text-white sm:px-2 sm:text-sm">
                {label}
              </a>
            ))}
          </div>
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
