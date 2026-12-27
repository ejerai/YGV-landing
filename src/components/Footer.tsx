import { motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import type { MouseEvent } from 'react'
import logo from '../assets/logo.svg'
import { APPLY_URL, nav } from '../data'
import { PixelScatter } from './PixelScatter'
import { path, viewBox } from './wordmark'

const columns = [
  { title: 'Program', links: nav.slice(0, 4).map(([label, id]) => [label, `#${id}`]) },
  { title: 'Bantuan', links: [['FAQ', '#faq'], ['Daftar', APPLY_URL], ['WhatsApp', 'https://wa.me/6281930912683']] },
  { title: 'Ikuti kami', links: [['Instagram', 'https://instagram.com/youthgrowth_ventures'], ['Linktree', APPLY_URL]] },
]

export function Footer() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  // spring membuat cahaya menyusul kursor dengan lembut
  const cx = useSpring(x, { stiffness: 80, damping: 20 })
  const cy = useSpring(y, { stiffness: 80, damping: 20 })

  // posisi kursor diubah ke koordinat viewBox
  const move = (e: MouseEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const [left, top, width] = viewBox.split(' ').map(Number)
    const scale = width / box.width
    x.set(left + (e.clientX - box.left) * scale)
    y.set(top + (e.clientY - box.top) * scale)
  }

  return (
    <footer className="bg-linear-to-b from-transparent to-[#03071a] pt-16">
      <div className="relative">
      {/* HP & tablet: pita piksel di atas. Laptop ke atas: di kiri dan kanan */}
      <PixelScatter fade="down" className="inset-x-0 -top-16 h-24 xl:hidden" />
      <PixelScatter fade="right" className="inset-y-0 left-0 hidden w-[max(5rem,calc((100%-72rem)/2))] xl:block" />
      <PixelScatter fade="right" className="inset-y-0 right-0 hidden w-[max(5rem,calc((100%-72rem)/2))] -scale-x-100 xl:block" />
      <div className="relative mx-auto max-w-6xl px-5 pt-12 xl:pt-0">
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
      </div>
      {/* Tulisan digambar sebagai path supaya menempel di tepi kiri dan kanan */}
      <svg viewBox={viewBox} onMouseMove={move} aria-hidden="true" className="group block w-full select-none">
        <defs>
          <motion.radialGradient id="footer-glow" gradientUnits="userSpaceOnUse" r={3000} cx={cx} cy={cy}>
            <stop offset="0" stopColor="#5eeab5" />
            <stop offset="0.14" stopColor="#08d8f8" stopOpacity="0.8" />
            <stop offset="0.3" stopColor="#2f80ff" stopOpacity="0.6" />
            <stop offset="0.62" stopColor="#2f80ff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#2f80ff" stopOpacity="0" />
          </motion.radialGradient>
        </defs>
        <path d={path} className="fill-white/10" />
        <path d={path} fill="url(#footer-glow)" className="opacity-0 transition-opacity duration-1000 ease-out group-hover:opacity-100" />
      </svg>
    </footer>
  )
}
