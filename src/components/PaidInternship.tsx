import { Banknote, BriefcaseBusiness, TrendingUp, Trophy, HandCoins } from 'lucide-react'
import { motion } from 'motion/react'
import { pillars } from '../data'
import { PixelLogo } from './PixelLogo'
import { Logo3D } from './Logo3D'
import { GlowBorder } from './GlowBorder'
import { Reveal } from './Reveal'

const paid = [
  { Icon: Banknote, title: 'Uang saku bulanan' },
  { Icon: Trophy, title: 'Bonus performa' },
  { Icon: BriefcaseBusiness, title: 'Peluang part-time bergaji tetap' },
  { Icon: TrendingUp, title: 'Peluang naik ke Manager / Head' },
  { Icon: HandCoins, title: 'Peluang profit-sharing' },
]

export function PaidInternship() {
  return (
    <>
      <Reveal className="text-center">
        <h2 className="flex flex-col items-center justify-center gap-x-5 gap-y-2 md:flex-row md:flex-wrap">
          <span>Program</span>
          <Logo3D />
          <span>Internship</span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted">Growthernship adalah <strong className="text-primary">paid internship</strong> terstruktur selama 2 bulan secara Work From Home. Kamu belajar, berkontribusi nyata, dan mendapat apresiasi.</p>
      </Reveal>
      <Reveal className="mt-12">
        <motion.div initial="rest" animate="rest" whileHover="hover" className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#0a3184] via-[#1257b8] to-[#10807a] p-6 pb-36 text-center md:p-10 md:pb-28 xl:pb-10">
          <h3 className="text-2xl font-extrabold md:text-3xl">YouthGrowth Ventures</h3>
          <ul className="mt-8 flex flex-wrap justify-center gap-4 md:gap-3 lg:gap-4">
            {paid.map(({ Icon, title }, i) => (
              <motion.li key={title} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -8, transition: { duration: 0.2, delay: 0 } }} className="flex w-[calc(50%-0.5rem)] flex-col last:w-full md:w-[calc(20%-0.6rem)] md:last:w-[calc(20%-0.6rem)] lg:w-40 lg:last:w-40 items-center gap-3 rounded-2xl bg-background/50 p-5 md:p-3 lg:p-5 text-sm font-medium">
                <Icon className="size-8 text-primary" />
                {title}
              </motion.li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/80">Syarat dan ketentuan Paid Internship berlaku.</p>
          <PixelLogo className="bottom-3 right-3 w-24" />
        </motion.div>
      </Reveal>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {pillars.map(([title, text], i) => (
          <Reveal key={title} delay={i * 0.1}>
            <GlowBorder className="text-center">
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </GlowBorder>
          </Reveal>
        ))}
      </div>
    </>
  )
}
