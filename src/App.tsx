import { MotionConfig } from 'motion/react'
import { Check } from 'lucide-react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { Roles } from './components/Roles'
import { Steps } from './components/Steps'
import { Hero } from './components/Hero'
import { Reveal } from './components/Reveal'
import { Faq } from './components/ui/accordion'
import { buttonVariants } from './components/ui/button'
import { Card } from './components/ui/card'
import { APPLY_URL, benefits, faqs, missions, pillars, values } from './data'

const apply = { href: APPLY_URL, target: '_blank', rel: 'noreferrer' }

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />

      <main>
        <Hero />

        <section id="tentang">
          <Reveal className="text-center">
            <h2>Lebih dari sekadar magang</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted">Growthernship adalah internship terstruktur 2 bulan secara Work From Home. Kamu tidak hanya mengerjakan tugas, tetapi juga belajar, berkembang, dan berkontribusi nyata.</p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {pillars.map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.1} className="border-t-2 border-primary pt-5">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="nilai">
          <Reveal>
            <h2>Cara kami bertumbuh: NOVA</h2>
            <p className="mx-auto mb-10 max-w-2xl text-center text-muted">Visi kami: menjadi ekosistem pertumbuhan anak muda terbesar dan terpercaya untuk karier, kepemimpinan, dan dampak sosial.</p>
          </Reveal>
          {values.map(([letter, title, text], i) => (
            <Reveal key={letter} delay={i * 0.08}>
              <div className="group grid grid-cols-[4rem_1fr] items-center gap-4 border-t border-border py-6 md:grid-cols-[8rem_1fr_1fr]">
                <span className="text-6xl font-bold text-white/15 transition-colors duration-500 group-hover:text-primary md:text-8xl">{letter}</span>
                <h3 className="text-xl font-semibold transition-transform duration-500 group-hover:translate-x-3 md:text-2xl">{title}</h3>
                <p className="col-start-2 text-muted md:col-start-3">{text}</p>
              </div>
            </Reveal>
          ))}
          <Reveal className="mt-10">
            <h3 className="mb-4 text-center text-2xl font-bold">Misi kami</h3>
            <ul className="grid gap-4 text-center text-sm text-muted md:grid-cols-3">
              {missions.map((m) => <li key={m} className="rounded-2xl border border-border p-5">{m}</li>)}
            </ul>
          </Reveal>
        </section>

        <section id="benefit">
          <Reveal>
            <h2>Yang kamu dapatkan</h2>
            <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-muted">Goal kami: membantu kamu mencapai internship atau pekerjaan di perusahaan impianmu.</p>
            <div className="grid gap-4 md:grid-cols-3">
              {benefits.map(({ title, items }, i) => (
                <Reveal key={title} delay={i * 0.12} className="transition-transform hover:-translate-y-1">
                <Card className="h-full text-center">
                  <h3 className="mb-5 text-lg font-semibold text-primary">{title}</h3>
                  <ul className="space-y-3 text-sm">
                    {items.map((item) => <li key={item} className="flex justify-center gap-3"><Check className="size-4 shrink-0 text-primary" />{item}</li>)}
                  </ul>
                </Card>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="posisi">
          <Reveal><h2>Temukan posisimu</h2></Reveal>
          <Roles />
        </section>

        <section id="tahapan" className="max-w-none px-0">
          <Reveal className="text-center"><h2>Perjalanan seleksimu</h2></Reveal>
          <Steps />
        </section>

        <section id="faq" className="max-w-3xl">
          <Reveal>
            <h2>Pertanyaan umum</h2>
            <Faq items={faqs} />
          </Reveal>
        </section>

        <section>
          <Reveal>
            <div className="rounded-3xl bg-linear-to-br from-[#1b3a8f] to-[#0e7c86] px-6 py-14 text-center">
              <h2>Mulai perjalanan bertumbuhmu</h2>
              <a {...apply} className={buttonVariants({ size: 'lg' })}>Daftar Growthernship</a>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </MotionConfig>
  )
}
