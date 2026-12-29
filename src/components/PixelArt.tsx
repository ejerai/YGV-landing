import { motion } from 'motion/react'

// gambar piksel dari pola teks: "1" = kotak terisi. Terakit saat terlihat di layar
export function PixelArt({ pattern, className }: { pattern: string[]; className?: string }) {
  return (
    <motion.svg viewBox={`0 0 ${pattern[0].length} ${pattern.length}`} aria-hidden="true" initial="off" whileInView="on" viewport={{ once: true }} className={className} fill="currentColor">
      {pattern.flatMap((line, row) =>
        [...line].map((cell, col) =>
          cell === '1' ? (
            <motion.rect key={`${col}-${row}`} x={col} y={row} width={0.86} height={0.86} rx={0.16} variants={{ off: { opacity: 0, y: -2 }, on: { opacity: 1, y: 0, transition: { delay: (col + row) * 0.05 } } }} />
          ) : null,
        ),
      )}
    </motion.svg>
  )
}
