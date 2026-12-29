import { MotionConfig } from 'motion/react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { PaidInternship } from './components/PaidInternship'
import { Roles } from './components/Roles'
import { Steps } from './components/Steps'
import { Benefits } from './components/Benefits'
import { Nova } from './components/Nova'
import { Hero } from './components/Hero'
import { Reveal } from './components/Reveal'
import { Faq } from './components/ui/accordion'
import { buttonVariants } from './components/ui/button'
import { APPLY_URL, faqs } from './data'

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

        <section id="syarat" className="py-28 text-center md:py-48">
          <Reveal>
            <h2 className="mx-auto max-w-4xl leading-tight">Untuk <span className="text-primary">mahasiswa aktif</span> dan <span className="text-[#6fb4ff]">fresh graduate</span>.</h2>
            <p className="text-lg text-muted">Bisa dikonversi ke SKS. Cek ketentuan di kampusmu.</p>
          </Reveal>
        </section>

        <section id="nilai">
          <Nova />
        </section>

        <section id="benefit">
          <Benefits />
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
