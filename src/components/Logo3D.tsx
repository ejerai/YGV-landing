import { motion, useMotionValue, useSpring } from 'motion/react'
import type { PointerEvent } from 'react'
import icon from '../assets/icon.svg'

// ketebalan 3D dibuat dari tumpukan logo yang digelapkan ke arah belakang
const layers = Array.from({ length: 18 }, (_, i) => 18 - i)

export function Logo3D() {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 16 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 16 })

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    rotateX.set(-((e.clientY - box.top) / box.height - 0.5) * 50)
    rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 70)
  }

  return (
    <span className="inline-block w-20 md:w-32">
      <motion.span className="block cursor-pointer" onPointerMove={move} onPointerLeave={() => { rotateX.set(0); rotateY.set(0) }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} style={{ perspective: 900 }}>
        <motion.span style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="block">
          <motion.span animate={{ rotateY: [-24, 24, -24] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} style={{ transformStyle: 'preserve-3d' }} className="relative block aspect-square">
            {layers.map((depth) => (
              <img key={depth} src={icon} alt="" className="absolute inset-0 size-full brightness-[.4] saturate-150" style={{ transform: `translateZ(${-depth * 1}px)` }} />
            ))}
            <img src={icon} alt="Logo YouthGrowth Ventures" className="absolute inset-0 size-full" />
          </motion.span>
        </motion.span>
      </motion.span>
      <span aria-hidden="true" className="mx-auto block h-3 w-3/4 rounded-[100%] bg-black/60 blur-md" />
    </span>
  )
}
