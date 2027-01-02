import { motion } from 'motion/react'
import { useState } from 'react'

export type TileData = { label: string; color: string; pattern: string[] }

// ketebalan 3D: salinan bentuk yang sama, digeser serong dan digelapkan
const depth = [10, 8, 6, 4, 2]

// warna sisi dihitung langsung, karena Safari iOS mengabaikan filter CSS pada bagian SVG
const shade = (hex: string) => `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.4).toString(16).padStart(2, '0')).join('')}`

export function Tile({ label, color, pattern }: TileData) {
  const [show, setShow] = useState(false)

  const shape = pattern.flatMap((line, y) =>
    [...line].map((cell, x) => (cell === '1' ? <rect key={`${x}-${y}`} x={x * 4} y={y * 4} width={4.15} height={4.15} /> : null)),
  )

  return (
    <motion.button
      type="button"
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setShow(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setShow(false)}
      onClick={() => {
        setShow(true)
        // di layar sentuh, nama ikon hilang sendiri
        if (!matchMedia('(hover: hover)').matches) setTimeout(() => setShow(false), 1800)
      }}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      whileHover={{ scale: 1.14 }}
      whileTap={{ scale: 0.94 }}
      style={{ color }}
      className="relative mx-auto block size-12 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-white min-[360px]:size-14 md:size-20"
    >
      <svg viewBox="0 0 58 58" aria-hidden="true" className="size-full overflow-visible" fill="currentColor">
        <g fill={shade(color)}>
          {depth.map((d) => (
            <g key={d} transform={`translate(${d} ${d})`}>{shape}</g>
          ))}
        </g>
        {/* lapisan depan turun sedikit saat di-hover, seperti ditekan */}
        <motion.g animate={{ x: show ? 3 : 0, y: show ? 3 : 0 }}>{shape}</motion.g>
      </svg>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: show ? 1 : 0, y: show ? 0 : -6 }}
        className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-white"
      >
        {label}
      </motion.span>
    </motion.button>
  )
}
