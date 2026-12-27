import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import type { MouseEvent } from 'react'
import logo from '../assets/logo.svg'
import { APPLY_URL, nav } from '../data'

const columns = [
  { title: 'Program', links: nav.slice(0, 4).map(([label, id]) => [label, `#${id}`]) },
  { title: 'Bantuan', links: [['FAQ', '#faq'], ['Daftar', APPLY_URL], ['WhatsApp', 'https://wa.me/6281930912683']] },
  { title: 'Ikuti kami', links: [['Instagram', 'https://instagram.com/youthgrowth_ventures'], ['Linktree', APPLY_URL]] },
]
const word = 'block whitespace-nowrap text-center text-[15.5vw] font-bold leading-[0.8] tracking-tighter'

export function Footer() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const glow = useMotionTemplate`radial-gradient(22rem circle at ${x}px ${y}px, #5eeab5, #2f80ff 40%, transparent 75%)`

  const move = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - box.left)
    y.set(e.clientY - box.top)
  }

  return (
    <footer className="bg-linear-to-b from-transparent to-[#03071a] pt-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <img src={logo} alt="YouthGrowth Ventures" className="h-12" />
            <p className="mt-4 max-w-xs text-sm text-muted">Where Youth Ambition Outgrows the Ordinary. Internship remote untuk mahasiswa dan fresh graduate.</p>
          </div>
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold">{title}</h3>
              <ul className="space-y-3 text-sm text-muted">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} className="inline-block transition hover:translate-x-1 hover:text-primary">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-border py-6 text-sm text-muted">
          <span>© 2026 YouthGrowth Ventures</span>
          <a href="#" className="flex items-center gap-2 hover:text-foreground">Kembali ke atas <ArrowUp className="size-4" /></a>
        </div>
      </div>
      <div onMouseMove={move} aria-hidden="true" className="group relative h-[11vw] select-none overflow-hidden">
        <span className={`${word} text-white/10`}>YouthGrowth</span>
        <motion.span style={{ backgroundImage: glow }} className={`${word} absolute inset-0 bg-clip-text text-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}>YouthGrowth</motion.span>
      </div>
    </footer>
  )
}
