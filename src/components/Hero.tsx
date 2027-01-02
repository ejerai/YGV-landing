import { useSyncExternalStore } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { icons } from './icons'
import { Tile, type TileData } from './Tile'
import { PixelEdge } from './PixelEdge'

// tilt = kemiringan, drop = geser turun, supaya susunannya terlihat acak
const rows: (TileData & { tilt: number; drop: number })[][] = [
  [
    { label: 'Marketing', pattern: icons.marketing, color: '#f472b6', tilt: -10, drop: 0 },
    { label: 'IT', pattern: icons.it, color: '#a78bfa', tilt: 8, drop: 30 },
    { label: 'Finance', pattern: icons.finance, color: '#34d399', tilt: -5, drop: -8 },
    { label: 'HR', pattern: icons.hr, color: '#fb923c', tilt: 11, drop: 24 },
    { label: 'Operations', pattern: icons.operations, color: '#38bdf8', tilt: -8, drop: 4 },
  ],
  [
    { label: 'WFH', pattern: icons.wfh, color: '#60a5fa', tilt: 9, drop: 0 },
    { label: 'Konversi SKS', pattern: icons.sks, color: '#fbbf24', tilt: -11, drop: 28 },
    { label: 'Sertifikat', pattern: icons.certificate, color: '#5eead4', tilt: 7, drop: -4 },
  ],
]

// tablet ke atas memakai susunan lebar
const media = '(min-width: 768px)'
const watch = (notify: () => void) => {
  const query = matchMedia(media)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

// geser acak khusus HP [samping, turun], supaya tidak berbaris
const scatter = [[-4, -6], [6, 22], [-6, -10], [4, 14], [8, 12], [-5, -8], [6, 24], [-6, 2]]

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  const wide = useSyncExternalStore(watch, () => matchMedia(media).matches)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 60])

  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#071a4f_0%,#0a3184_18%,#1257b8_34%,#0a80c4_48%,#0a9fc0_60%,#10928f_72%,#0c6c74_84%,#09415a_100%)] px-5 pb-32 md:pb-64 pt-32 text-center md:pt-36">
      <motion.div style={{ y }}>
        <motion.h1 {...rise(0.15)} className="mx-auto mt-4 max-w-5xl text-[clamp(2rem,11vw,3rem)] font-medium leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">Ready to grow with Growthernship?</motion.h1>
        <motion.p {...rise(0.3)} className="mx-auto mt-6 max-w-2xl text-lg text-white/85 md:text-xl">Real projects. Real teams. Real growth. A paid, work-from-home internship for students and fresh graduates.</motion.p>

      <div className="mt-14 max-md:mx-auto max-md:grid max-md:max-w-xs max-md:grid-cols-4 max-md:justify-items-center max-md:gap-y-12 md:mt-16 md:space-y-14">
        {rows.map((tiles, row) => (
          <ul key={row} className={`mx-auto flex max-md:contents items-start justify-between ${row === 0 ? 'max-w-6xl md:px-4' : 'max-w-[17rem] md:max-w-xl lg:max-w-3xl'}`}>
            {tiles.map((tile, i) => (
              <motion.li key={tile.label} className="w-12 min-[360px]:w-14 md:w-24" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1, rotate: tile.tilt, x: wide ? 0 : scatter[row * 5 + i][0], y: wide ? tile.drop : scatter[row * 5 + i][1] }} transition={{ type: 'spring', delay: 0.55 + row * 0.15 + Math.abs(i - (tiles.length - 1) / 2) * 0.09 }}>
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}>
                  <Tile label={tile.label} color={tile.color} pattern={tile.pattern} />
                </motion.div>
              </motion.li>
            ))}
          </ul>
        ))}
      </div>
      </motion.div>
      <PixelEdge />
    </div>
  )
}
