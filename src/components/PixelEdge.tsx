import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'

// peralihan hero ke halaman: kotak piksel yang terakit saat di-scroll
const size = 24
const columns = 110 // cukup untuk layar selebar 2640px
const colors = ['#326bd6', '#08d8f8', '#9fe870']
const noise = (x: number, y: number) => (((x * 7919 + y * 6151 + x * y * 331) % 997) + 997) % 997 / 997
const solid = (x: number) => 1 + Math.floor(noise(x, 1) * 3)

// satu baris piksel: makin tinggi barisnya, makin jauh jarak geraknya
function Row({ step, progress }: { step: number; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], [60 + step * 34, 0])
  const opacity = useTransform(progress, [step * 0.12, step * 0.12 + 0.45], [0, 0.8 - step * 0.14])

  return (
    <motion.g style={{ y, opacity }}>
      {Array.from({ length: columns }, (_, x) =>
        noise(x + 5, step + 3) < 0.75 - step * 0.14 && (
          <rect key={x} x={x * size + 2} y={-(solid(x) + step + 1) * size + 2} width={size - 4} height={size - 4} rx={3} fill={colors[Math.floor(noise(step + 9, x) * 3)]} />
        ),
      )}
    </motion.g>
  )
}

export function PixelEdge() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  // 0 saat tepi bawah hero mulai terlihat, 1 saat sampai di tengah layar
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end center'] })
  const full = useTransform(scrollYProgress, () => 1)
  const progress = reduce ? full : scrollYProgress
  const rise = useTransform(progress, [0, 1], [30, 0])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 md:h-48">
      <svg className="size-full">
        {/* digeser dari bawah supaya barisnya menempel ke tepi hero */}
        <svg x="0" y="100%" overflow="visible">
          {/* kotak diperkecil di HP */}
          <g className="max-md:[transform:scale(0.55)]">
          {[0, 1, 2, 3, 4].map((step) => (
            <Row key={step} step={step} progress={progress} />
          ))}
          <motion.g style={{ y: rise }}>
            {Array.from({ length: columns }, (_, x) => (
              <rect key={x} x={x * size} y={-solid(x) * size} width={size + 0.5} height={solid(x) * size + 40} fill="#050b24" />
            ))}
          </motion.g>
          </g>
        </svg>
      </svg>
    </div>
  )
}
