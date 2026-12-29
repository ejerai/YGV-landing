import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

// border gradasi yang terus berputar selama kartu di-hover
export function GlowBorder({ children, className, active, innerClassName }: { children: ReactNode; className?: string; active?: boolean; innerClassName?: string }) {
  const [hovered, setHover] = useState(false)
  const hover = hovered || active

  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={cn('relative h-full overflow-hidden rounded-2xl bg-border p-[2px]', className)}>
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 aspect-square w-[220%] bg-[conic-gradient(#326bd6,#08d8f8,#9fe870,#0a3184,#326bd6)]"
        style={{ x: '-50%', y: '-50%' }}
        animate={{ opacity: hover ? 1 : 0, rotate: hover ? 360 : 0 }}
        transition={{ opacity: { duration: 0.3 }, rotate: hover ? { duration: 3, repeat: Infinity, ease: 'linear' } : { duration: 0 } }}
      />
      <div className={cn('relative h-full rounded-[14px] bg-card p-4 md:p-6', innerClassName)}>{children}</div>
    </div>
  )
}
