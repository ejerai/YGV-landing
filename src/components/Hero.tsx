import { motion, useScroll, useTransform } from 'motion/react'
import { Award, CalendarDays, Code, GraduationCap, Laptop, Palette, Users, Wallet } from 'lucide-react'
import icon from '../assets/icon.svg'
import { APPLY_URL } from '../data'
import { Waves } from './Waves'
import { buttonVariants } from './ui/button'

const tiles = [
  { label: 'Marketing', Icon: Palette, color: '#f472b6', tilt: -6 },
  { label: 'IT', Icon: Code, color: '#a78bfa', tilt: 5 },
  { label: 'HR', Icon: Users, color: '#fb923c', tilt: -4 },
  { label: 'Operations', Icon: CalendarDays, color: '#38bdf8', tilt: 6 },
  { label: 'YGV', color: '#e2e8f0', tilt: 0 },
  { label: 'Finance', Icon: Wallet, color: '#34d399', tilt: -5 },
  { label: 'WFH', Icon: Laptop, color: '#60a5fa', tilt: 4 },
  { label: 'Konversi SKS', Icon: GraduationCap, color: '#fbbf24', tilt: -6 },
  { label: 'Sertifikat', Icon: Award, color: '#5eead4', tilt: 5 },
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
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#071a4f_0%,#0a3184_18%,#1257b8_34%,#0a80c4_48%,#0a9fc0_60%,#10928f_72%,#0c6c74_84%,#09415a_100%)] px-5 pb-64 pt-32 text-center md:pt-36">
      <motion.div style={{ y }}>
        <motion.p {...rise(0)} className="text-sm font-medium text-primary">Paid internship · 100% Work From Home</motion.p>
        <motion.h1 {...rise(0.1)} className="mx-auto mt-4 max-w-5xl text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">Mau bertumbuh di mana hari ini?</motion.h1>
        <motion.p {...rise(0.2)} className="mx-auto mt-6 max-w-2xl text-lg text-white/85 md:text-xl">Growthernship Batch #4: magang dari rumah lewat proyek nyata bersama YouthGrowth Ventures, dengan 24 pilihan posisi.</motion.p>
        <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={APPLY_URL} target="_blank" rel="noreferrer" className={buttonVariants({ size: 'lg', className: 'bg-white hover:bg-white/90' })}>Mulai daftar</a>
          <a href="#posisi" className={buttonVariants({ size: 'lg', variant: 'outline', className: 'border-white/40 hover:bg-white/10' })}>Lihat posisi</a>
        </motion.div>
      </motion.div>

      <ul className="mx-auto mt-16 flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-6 md:gap-x-20 md:gap-y-10">
        {tiles.map(({ label, Icon, color, tilt }, i) => (
          <motion.li key={label} className="w-20" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', delay: 0.4 + i * 0.07 }}>
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}>
              <motion.div initial={{ rotate: tilt }} whileHover={{ rotate: 0, rotateX: 18, rotateY: -18, scale: 1.15 }} style={{ color, transformPerspective: 500 }} className="relative mx-auto size-16 md:size-20">
                <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl border-2 border-current opacity-35" />
                <div className="relative grid size-full place-items-center rounded-2xl border-2 border-current bg-linear-to-br from-white/20 to-[#050b24]/80 shadow-[0_16px_30px_-8px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-sm">
                  {Icon ? <Icon strokeWidth={1.6} className="size-8 drop-shadow-[2px_3px_0_rgba(0,0,0,0.45)] md:size-9" /> : <img src={icon} alt="" className="size-12 drop-shadow-lg" />}
                </div>
              </motion.div>
              <span className="mt-2 block text-xs text-white/90">{label}</span>
            </motion.div>
          </motion.li>
        ))}
      </ul>
      <Waves />
    </div>
  )
}
