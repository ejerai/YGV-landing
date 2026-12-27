import { motion, useScroll, useTransform } from 'motion/react'
import { Award, CalendarDays, Code, GraduationCap, Laptop, Palette, Users, Wallet } from 'lucide-react'
import { APPLY_URL } from '../data'
import { Tile, type TileData } from './Tile'
import { Waves } from './Waves'
import { buttonVariants } from './ui/button'

// tilt = kemiringan, drop = geser turun, supaya susunannya terlihat acak
const rows: (TileData & { tilt: number; drop: number })[][] = [
  [
    { label: 'Marketing', Icon: Palette, color: '#f472b6', tilt: -10, drop: 0 },
    { label: 'IT', Icon: Code, color: '#a78bfa', tilt: 8, drop: 30 },
    { label: 'Finance', Icon: Wallet, color: '#34d399', tilt: -5, drop: -8 },
    { label: 'HR', Icon: Users, color: '#fb923c', tilt: 11, drop: 24 },
    { label: 'Operations', Icon: CalendarDays, color: '#38bdf8', tilt: -8, drop: 4 },
  ],
  [
    { label: 'WFH', Icon: Laptop, color: '#60a5fa', tilt: 9, drop: 0 },
    { label: 'Konversi SKS', Icon: GraduationCap, color: '#fbbf24', tilt: -11, drop: 28 },
    { label: 'Sertifikat', Icon: Award, color: '#5eead4', tilt: 7, drop: -4 },
  ],
]

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 80])

  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#071a4f_0%,#0a3184_18%,#1257b8_34%,#0a80c4_48%,#0a9fc0_60%,#10928f_72%,#0c6c74_84%,#09415a_100%)] px-5 pb-48 md:pb-64 pt-32 text-center md:pt-36">
      <motion.div style={{ y }}>
        <motion.h1 {...rise(0.1)} className="mx-auto mt-4 max-w-5xl text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">Mau bertumbuh di mana hari ini?</motion.h1>
        <motion.p {...rise(0.2)} className="mx-auto mt-6 max-w-2xl text-lg text-white/85 md:text-xl">Growthernship Batch #4: magang dari rumah lewat proyek nyata bersama YouthGrowth Ventures, dengan 24 pilihan posisi.</motion.p>
        <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={APPLY_URL} target="_blank" rel="noreferrer" className={buttonVariants({ size: 'lg', className: 'bg-white hover:bg-white/90' })}>Mulai daftar</a>
          <a href="#posisi" className={buttonVariants({ size: 'lg', variant: 'outline', className: 'border-white/40 hover:bg-white/10' })}>Lihat posisi</a>
        </motion.div>
      </motion.div>

      <div className="mt-16 space-y-12">
        {rows.map((tiles, row) => (
          <ul key={row} className="flex items-start justify-center gap-x-2 md:gap-x-10 lg:gap-x-20">
            {tiles.map((tile, i) => (
              <motion.li key={tile.label} className="w-14 md:w-24" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1, rotate: tile.tilt, y: tile.drop }} transition={{ type: 'spring', delay: 0.4 + (row * 5 + i) * 0.07 }}>
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}>
                  <Tile label={tile.label} Icon={tile.Icon} color={tile.color} />
                  <span aria-hidden="true" className="mt-5 block text-[11px] text-white/90 md:text-xs">{tile.label}</span>
                </motion.div>
              </motion.li>
            ))}
          </ul>
        ))}
      </div>
      <Waves />
    </div>
  )
}
