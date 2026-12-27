import { motion } from 'motion/react'
import { BadgeCheck, ClipboardCheck, FileSearch, Megaphone, MessagesSquare } from 'lucide-react'
import { steps } from '../data'

const icons = [ClipboardCheck, FileSearch, Megaphone, MessagesSquare, BadgeCheck]
// titik tiap tahap di jalan, pada bidang 1440 x 800
const spots = [[230, 180], [700, 180], [880, 400], [460, 400], [1120, 620]]
// warna depan dan sisi angka 3D
const tones = [['#7ff0ff', '#0b7f9c'], ['#6fb4ff', '#1b4ea8'], ['#5eeab5', '#127a5c'], ['#9fe870', '#3b7a2a'], ['#d8ff8a', '#6b8f1f']]
const road = 'M0 180H1050C1200 180 1200 400 1050 400H390C240 400 240 620 390 620H1440'
const line = { d: road, fill: 'none', vectorEffect: 'non-scaling-stroke' as const }

function Pin({ i }: { i: number }) {
  const Icon = icons[i]
  return (
    <motion.div className="flex flex-col items-center" animate={{ y: [0, -10, 0] }} transition={{ duration: 3, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}>
      <div className="grid size-24 place-items-center rounded-full bg-[radial-gradient(circle_at_32%_26%,#8ee9ff,#1b7fe0_45%,#0a3184)] shadow-[0_18px_28px_-6px_rgba(0,0,0,0.65),inset_0_-10px_16px_rgba(3,10,40,0.6),inset_0_4px_6px_rgba(255,255,255,0.55)]">
        <div className="grid size-16 -rotate-6 place-items-center rounded-2xl bg-linear-to-br from-white to-[#cfe4ff] text-[#0a3184] shadow-[4px_6px_0_rgba(3,10,40,0.45)]">
          <Icon className="size-9" strokeWidth={2.2} />
        </div>
      </div>
      <div className="h-5 w-1.5 bg-linear-to-b from-[#1b7fe0] to-[#08d8f8]" />
    </motion.div>
  )
}

function Label({ i }: { i: number }) {
  return (
    <>
      <motion.span aria-hidden="true" className="inline-block text-6xl font-black leading-none" style={{ color: tones[i][0], textShadow: [1, 2, 3, 4, 5].map((n) => `${n}px ${n}px 0 ${tones[i][1]}`).join(',') + ', 8px 12px 14px rgba(0,0,0,0.6)', transformPerspective: 400 }} animate={{ rotateY: [-18, 18, -18] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        {i + 1}
      </motion.span>
      <h3 className="mt-2 text-lg font-bold">{steps[i][0]}</h3>
      <p className="mt-1 text-sm text-muted">{steps[i][1]}</p>
    </>
  )
}

export function Steps() {
  return (
    <>
      <div className="relative hidden h-[800px] w-full xl:block">
        <svg viewBox="0 0 1440 800" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <motion.path {...line} stroke="#1b7fe0" strokeWidth={62} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 2 }} />
          <path {...line} stroke="#081334" strokeWidth={52} />
          <motion.path {...line} stroke="#ffffff" strokeWidth={3} strokeDasharray="18 16" animate={{ strokeDashoffset: [0, -68] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }} />
        </svg>
        <ol>
          {spots.map(([x, y], i) => (
            <motion.li key={steps[i][0]} className="absolute w-0" style={{ left: `${x / 14.4}%`, top: y }} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', delay: i * 0.15 }}>
              <div className="absolute -left-12 bottom-0"><Pin i={i} /></div>
              <div className="absolute -left-28 top-10 w-56 text-center"><Label i={i} /></div>
            </motion.li>
          ))}
        </ol>
      </div>
      {/* HP dan tablet: jalan yang sama, arahnya menurun */}
      <div className="relative px-4 xl:hidden">
        <div aria-hidden="true" className="absolute inset-y-0 left-10 w-12 border-x-4 border-[#1b7fe0] bg-[#081334] md:left-1/2 md:-ml-7 md:w-14">
          <motion.div className="mx-auto h-full w-[3px] bg-[repeating-linear-gradient(to_bottom,#fff_0_18px,transparent_18px_34px)]" animate={{ backgroundPositionY: [0, 68] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }} />
        </div>
        <ol className="relative space-y-10 py-8">
          {steps.map(([title], i) => (
            <motion.li key={title} className="grid grid-cols-[4rem_1fr] items-center gap-6 md:grid-cols-[1fr_6rem_1fr]" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="flex justify-center md:col-start-2 md:row-start-1">
                <div className="scale-[0.67] max-md:-mx-4 md:scale-100"><Pin i={i} /></div>
              </div>
              <div className={`md:row-start-1 ${i % 2 ? 'md:col-start-3' : 'md:col-start-1 md:text-right'}`}><Label i={i} /></div>
            </motion.li>
          ))}
        </ol>
      </div>
    </>
  )
}
