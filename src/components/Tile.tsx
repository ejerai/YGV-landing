import { motion, useMotionValue, useSpring } from 'motion/react'
import type { LucideIcon } from 'lucide-react'
import type { PointerEvent } from 'react'

export type TileData = { label: string; Icon: LucideIcon; color: string }

// tombol 3D: ujung yang dilewati kursor amblas, lalu seluruh permukaan turun ke alasnya
export function Tile({ label, Icon, color }: TileData) {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 300, damping: 18 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 300, damping: 18 })

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    rotateX.set(-((e.clientY - box.top) / box.height - 0.5) * 44)
    rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 44)
  }
  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div initial="up" whileHover="hover" whileTap="tap" onPointerMove={tilt} onPointerLeave={reset} style={{ color }} className="relative mx-auto size-14 cursor-pointer md:size-20">
      <div className="absolute inset-0 translate-y-2.5 rounded-2xl bg-current shadow-[0_14px_22px_-4px_rgba(0,0,0,0.6)]" />
      <div className="absolute inset-0 translate-y-2.5 rounded-2xl bg-black/45" />
      <motion.div variants={{ up: { y: 0 }, hover: { y: 5 }, tap: { y: 9 } }} className="size-full" style={{ perspective: 300 }}>
        <motion.div style={{ rotateX, rotateY }} className="grid size-full place-items-center rounded-2xl border-2 border-current bg-linear-to-br from-[#2b4a86] to-[#061130] shadow-[inset_0_2px_1px_rgba(255,255,255,0.4),inset_0_-6px_10px_rgba(0,0,0,0.45)]">
          <Icon strokeWidth={1.8} className="size-7 drop-shadow-[2px_3px_0_rgba(0,0,0,0.5)] md:size-9" />
        </motion.div>
      </motion.div>
      <span className="sr-only">{label}</span>
    </motion.div>
  )
}
