import { Check } from 'lucide-react'
import logo from './assets/logo.jpg'
import { Faq } from './components/ui/accordion'
import { buttonVariants } from './components/ui/button'
import { Card } from './components/ui/card'
import { APPLY_URL, benefits, departments, faqs, steps } from './data'

const nav = [['Tentang', 'tentang'], ['Benefit', 'benefit'], ['Posisi', 'posisi'], ['Tahapan', 'tahapan'], ['FAQ', 'faq']]
const apply = { href: APPLY_URL, target: '_blank', rel: 'noreferrer' }

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-2">
          <a href="#"><img src={logo} alt="YouthGrowth Ventures" className="h-11 mix-blend-screen" /></a>
          <nav className="order-last flex w-full justify-between py-2 text-sm text-muted md:order-none md:w-auto md:gap-8">
            {nav.map(([label, id]) => <a key={id} href={`#${id}`} className="hover:text-foreground">{label}</a>)}
          </nav>
          <a {...apply} className={buttonVariants()}>Daftar</a>
        </div>
      </header>

      <main>
        <section className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-5 inline-block rounded-full border border-border px-4 py-1.5 text-sm text-primary">Paid internship, 100% Work From Home</p>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">Magang dari rumah, bertumbuh lewat proyek nyata</h1>
            <p className="mt-6 max-w-xl text-lg text-muted">Growthernship Batch #4 dari YouthGrowth Ventures untuk mahasiswa dan fresh graduate.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a {...apply} className={buttonVariants({ size: 'lg' })}>Daftar sekarang</a>
              <a href="#posisi" className={buttonVariants({ size: 'lg', variant: 'outline' })}>Lihat posisi</a>
            </div>
          </div>
          <div className="rounded-3xl bg-linear-to-b from-[#1b3a8f] to-[#14b87a] p-5">
            <div className="grid gap-3">
              {[['Kerja remote', 'WFH'], ['Pilihan posisi', '24'], ['Untuk kuliahmu', 'Konversi SKS']].map(([label, value]) => (
                <Card key={label} className="bg-background/85">
                  <p className="text-sm text-muted">{label}</p>
                  <p className="mt-3 text-3xl font-semibold">{value}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="tentang" className="text-center">
          <h2>Apa itu Growthernship?</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted">Program internship terstruktur di lingkungan kerja nyata. Kamu berkolaborasi dengan tim, memegang tanggung jawab sungguhan, dan belajar lewat praktik langsung, semuanya secara remote.</p>
          <blockquote className="mx-auto mt-10 max-w-2xl border-t border-border pt-8">
            “Growth is not just about gaining experience, but about bringing ideas to life.”
            <footer className="mt-3 text-sm text-muted">Bima Satria One, Head of Event Management Specialist</footer>
          </blockquote>
        </section>

        <section id="benefit">
          <h2>Yang kamu dapatkan</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {benefits.map(({ title, items }) => (
              <Card key={title}>
                <h3 className="mb-5 text-lg font-semibold text-primary">{title}</h3>
                <ul className="space-y-3 text-sm">
                  {items.map((item) => <li key={item} className="flex gap-3"><Check className="size-4 shrink-0 text-primary" />{item}</li>)}
                </ul>
              </Card>
            ))}
          </div>
        </section>

        <section id="posisi">
          <h2>Pilih posisimu</h2>
          {departments.map(({ name, roles }) => (
            <div key={name} className="grid gap-4 border-t border-border py-6 md:grid-cols-[14rem_1fr]">
              <h3 className="font-semibold">{name}</h3>
              <ul className="flex flex-wrap gap-2">
                {roles.map((role) => <li key={role} className="rounded-full border border-border bg-card px-4 py-2 text-sm">{role}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section id="tahapan">
          <h2>Tahapan seleksi</h2>
          <ol className="grid gap-4 md:grid-cols-5">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-l-2 border-primary pl-4 md:border-l-0 md:border-t-2 md:pl-0 md:pt-4">
                <span className="text-2xl font-semibold text-primary">{i + 1}</span>
                <h3 className="mt-2 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="max-w-3xl">
          <h2>Pertanyaan umum</h2>
          <Faq items={faqs} />
        </section>

        <section>
          <div className="rounded-3xl bg-linear-to-br from-[#1b3a8f] to-[#0e7c86] px-6 py-14 text-center">
            <h2>Mulai perjalanan bertumbuhmu</h2>
            <a {...apply} className={buttonVariants({ size: 'lg' })}>Daftar Growthernship</a>
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap justify-center gap-6 border-t border-border px-5 py-8 text-sm text-muted">
        <span>© 2026 YouthGrowth Ventures</span>
        <a href="https://instagram.com/youthgrowth_ventures" target="_blank" rel="noreferrer">Instagram</a>
        <a href="https://wa.me/6281930912683" target="_blank" rel="noreferrer">WhatsApp +62 819-3091-2683</a>
      </footer>
    </>
  )
}
