import { motion } from 'motion/react'

const colors = ['#326bd6', '#08d8f8', '#9fe870', '#ffffff']
// angka "acak" yang tetap sama di setiap render
const noise = (x: number, y: number) => (((x * 374761 + y * 668265 + x * y * 1274) % 997) + 997) % 997 / 997

// piksel padat di tepi lalu memudar: "right" memudar ke kanan, "down" memudar ke bawah
function cells(cols: number, rows: number, fade: 'right' | 'down') {
  return Array.from({ length: cols * rows }, (_, i) => {
    const x = i % cols
    const y = Math.floor(i / cols)
    const strength = 1 - (fade === 'right' ? x / cols : y / rows)
    return { x, y, strength, show: noise(x + 3, y + 7) < strength * 0.75, fill: colors[Math.floor(noise(y + 11, x + 5) * colors.length)] }
  }).filter((c) => c.show)
}

const grid = 'bg-[linear-gradient(#6fb4ff22_1px,transparent_1px),linear-gradient(90deg,#6fb4ff22_1px,transparent_1px)] bg-[size:20px_20px]'

export function PixelScatter({ fade, className }: { fade: 'right' | 'down'; className: string }) {
  const mask = fade === 'right' ? '[mask-image:linear-gradient(to_right,#000_30%,transparent)]' : '[mask-image:linear-gradient(to_bottom,#000_30%,transparent)]'
  const size = fade === 'right' ? cells(18, 26, fade) : cells(70, 5, fade)

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute overflow-hidden ${grid} ${mask} ${className}`}>
      <svg className="size-full">
        {size.map(({ x, y, strength, fill }, i) => (
          <motion.rect key={i} x={x * 20 + 2} y={y * 20 + 2} width={16} height={16} rx={3} fill={fill} initial={{ opacity: strength }} animate={i % 6 === 0 ? { opacity: [strength, 0.1, strength] } : undefined} transition={{ duration: 3 + (i % 4), repeat: Infinity, ease: 'easeInOut' }} />
        ))}
      </svg>
    </div>
  )
}
