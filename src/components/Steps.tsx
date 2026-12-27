import { motion } from 'motion/react'
import { BadgeCheck, ClipboardCheck, FileSearch, Megaphone, MessagesSquare } from 'lucide-react'
import { steps } from '../data'

const icons = [ClipboardCheck, FileSearch, Megaphone, MessagesSquare, BadgeCheck]
// titik tiap tahap di jalan, pada bidang 1440 x 760
const spots = [[230, 180], [700, 180], [880, 400], [460, 400], [1000, 620]]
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
      <h3 className="text-lg font-bold"><span className="mr-2 inline-grid size-7 place-items-center rounded-md bg-[#1257b8] text-sm">{i + 1}</span>{steps[i][0]}</h3>
      <p className="mt-1 text-sm text-muted">{steps[i][1]}</p>
    </>
  )
}

export function Steps() {
  return (
    <>
      <div className="relative hidden h-[760px] w-full lg:block">
        <svg viewBox="0 0 1440 760" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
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
      <ol className="space-y-12 px-5 lg:hidden">
        {steps.map(([title], i) => (
          <li key={title} className="flex flex-col items-center text-center">
            <Pin i={i} />
            <div className="mt-3"><Label i={i} /></div>
          </li>
        ))}
      </ol>
    </>
  )
}
