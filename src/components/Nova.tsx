import { motion } from 'motion/react'
import { missions, values } from '../data'
import { PixelArt } from './PixelArt'
import { Reveal } from './Reveal'

const letters: Record<string, string[]> = {
  N: ['10001', '11001', '10101', '10011', '10001'],
  O: ['01110', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '01010', '00100'],
  A: ['01110', '10001', '11111', '10001', '10001'],
}
const blueprint = 'bg-[linear-gradient(#6fb4ff1f_1px,transparent_1px),linear-gradient(90deg,#6fb4ff1f_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_75%)]'

export function Nova() {
  return (
    <>
      <Reveal>
        <h2>Melompat lebih tinggi dengan NOVA</h2>
      </Reveal>
      <div className="relative py-10">
        <div aria-hidden="true" className={`absolute -inset-x-5 inset-y-0 ${blueprint}`} />
        <div className="relative grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
          {values.map(([letter, title, text]) => (
            <Reveal key={letter} delay={values.findIndex((v) => v[0] === letter) * 0.1} className="group flex flex-col items-center text-center">
              <div className="border border-dashed border-primary/60 p-4 md:p-6">
                <PixelArt pattern={letters[letter]} className="w-20 text-[#6fb4ff] transition-colors duration-500 group-hover:text-primary md:w-28" />
              </div>
              <h3 className="mt-6 text-lg font-bold md:text-xl">{title}</h3>
              <p className="mt-2 max-w-56 text-sm text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal className="mt-20 text-center">
        <h3 className="text-2xl font-bold">Visi</h3>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted md:text-2xl">Menjadi ekosistem pertumbuhan anak muda terbesar dan terpercaya untuk karier, kepemimpinan, dan dampak sosial.</p>
      </Reveal>
      <Reveal className="mt-20 text-center">
        <h3 className="text-2xl font-bold">Misi</h3>
        <ul className="mt-8 grid gap-10 md:grid-cols-3">
          {missions.map((mission, i) => (
            <motion.li key={mission} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: i * 0.1 }} className="border-t border-border pt-5 text-muted">
              <span className="mb-2 block text-3xl font-extrabold text-primary">0{i + 1}</span>
              {mission}
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </>
  )
}
