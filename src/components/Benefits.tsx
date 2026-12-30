import { benefits } from '../data'
import { PixelArt } from './PixelArt'
import { Reveal } from './Reveal'

// koin, sertifikat, piala
const icons = [
  ['01110', '11011', '10101', '11011', '01110'],
  ['11111', '10001', '11111', '01010', '01010'],
  ['11111', '11111', '01110', '00100', '01110'],
]

export function Benefits() {
  return (
    <>
      <Reveal>
        <h2>Yang kamu dapatkan</h2>
        <p className="mx-auto max-w-2xl text-center text-muted">Intern Goals: Membantu kamu mencapai internship atau pekerjaan di perusahaan impianmu.</p>
      </Reveal>
      <div className="mt-16 grid gap-16 text-center md:grid-cols-3 md:gap-8">
        {benefits.map(({ title, items }, i) => (
          <Reveal key={title} delay={i * 0.12} className="flex flex-col items-center">
            <PixelArt pattern={icons[i]} className="w-20 text-primary" />
            <h3 className="mt-8 text-xl font-extrabold">{title}</h3>
            <ul className="mt-5 space-y-3 text-muted">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </>
  )
}
