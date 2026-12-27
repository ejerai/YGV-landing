import { MotionConfig } from 'motion/react'
import { Check } from 'lucide-react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { PaidInternship } from './components/PaidInternship'
import { GlowBorder } from './components/GlowBorder'
import { Roles } from './components/Roles'
import { Steps } from './components/Steps'
import { Hero } from './components/Hero'
import { Reveal } from './components/Reveal'
import { Faq } from './components/ui/accordion'
import { buttonVariants } from './components/ui/button'
import { Card } from './components/ui/card'
import { APPLY_URL, benefits, faqs, missions, values, requirements } from './data'

const apply = { href: APPLY_URL, target: '_blank', rel: 'noreferrer' }

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />

      <main>
        <Hero />
        <div className="bg-[linear-gradient(to_top,#050b24,transparent_400px),radial-gradient(ellipse_75%_700px_at_12%_750px,rgba(47,128,255,0.22),transparent),radial-gradient(ellipse_75%_700px_at_88%_1900px,rgba(20,184,122,0.18),transparent),radial-gradient(ellipse_75%_700px_at_12%_3100px,rgba(8,216,248,0.16),transparent),radial-gradient(ellipse_75%_700px_at_88%_4300px,rgba(47,128,255,0.2),transparent),radial-gradient(ellipse_75%_700px_at_15%_5500px,rgba(20,184,122,0.16),transparent),radial-gradient(ellipse_75%_700px_at_85%_6600px,rgba(8,216,248,0.14),transparent)]">

        <section id="tentang">
          <PaidInternship />
        </section>

        <section id="syarat">
          <Reveal><h2>Siapa yang bisa daftar?</h2></Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {requirements.map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.1}>
                <GlowBorder className="text-center">
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{text}</p>
                </GlowBorder>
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

        <section id="faq">
          <Reveal>
            <h2>Pertanyaan umum</h2>
            <Faq items={faqs} />
          </Reveal>
        </section>

        <section className="py-28 text-center md:py-40">
          <Reveal>
            <p className="font-medium text-primary">Langkah terakhir ada di kamu</p>
            <h2 className="mx-auto mt-4 max-w-4xl">Mulai perjalanan bertumbuhmu</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted">Jangan hanya mencari pengalaman. Bangun pertumbuhan nyata lewat proyek, tim, dan mentor yang mendukungmu.</p>
          </Reveal>
          <Reveal delay={0.15} className="my-10">
            <a {...apply} className={buttonVariants({ size: 'lg', className: 'h-16 px-12 text-lg font-bold transition hover:scale-105' })}>Apply Now</a>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-muted">Pilih posisimu, siapkan cerita terbaikmu, lalu kirim pendaftaran.</p>
            <p className="mt-3 text-sm text-muted">Masih ragu? <a href="https://wa.me/6281930912683" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">Tanya lewat WhatsApp</a></p>
          </Reveal>
        </section>
        </div>
      </main>

      <Footer />
    </MotionConfig>
  )
}
