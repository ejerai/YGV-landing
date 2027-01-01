import { ArrowUp } from 'lucide-react'
import logo from '../assets/logo.svg'
import { APPLY_URL, nav } from '../data'
import { PixelScatter } from './PixelScatter'
import { path, viewBox } from './wordmark'

const columns = [
  { title: 'Program', links: nav.slice(0, 4).map(([label, id]) => [label, `#${id}`]) },
  { title: 'Bantuan', links: [['FAQ', '#faq'], ['Daftar', APPLY_URL], ['WhatsApp', 'https://wa.me/6281930912683']] },
  { title: 'Media', links: [['Instagram', 'https://instagram.com/youthgrowth_ventures'], ['LinkedIn', 'https://www.linkedin.com/company/youthgrowth'], ['Linktree', APPLY_URL]] },
]

export function Footer() {
  return (
    <footer className="bg-linear-to-b from-transparent to-[#03071a] pt-16">
      <div className="relative">
      {/* HP & tablet: pita piksel di atas. Laptop ke atas: di kiri dan kanan */}
      <PixelScatter fade="down" className="inset-x-0 -top-16 h-24 xl:hidden" />
      <PixelScatter fade="right" className="inset-y-0 left-0 hidden w-[max(3.5rem,calc((100%-72rem)/2))] xl:block" />
      <PixelScatter fade="right" className="inset-y-0 right-0 hidden w-[max(3.5rem,calc((100%-72rem)/2))] -scale-x-100 xl:block" />
      <div className="relative mx-auto max-w-6xl px-5 pt-12 xl:pt-0">
        <div className="grid grid-cols-3 gap-x-4 gap-y-10 text-center md:gap-10 md:text-left md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-3 flex flex-col items-center md:col-span-1 md:items-start">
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
        <div className="mt-10 flex flex-col-reverse items-center gap-4 md:mt-12 md:flex-row md:justify-between border-t border-border py-6 text-sm text-muted">
          <span>© {new Date().getFullYear()} YouthGrowth Ventures</span>
          <a href="#" className="flex items-center gap-2 hover:text-foreground">Top <ArrowUp className="size-4" /></a>
        </div>
      </div>
      </div>
      {/* Tulisan digambar sebagai path supaya menempel di tepi kiri dan kanan */}
      <svg viewBox={viewBox} aria-hidden="true" className="block w-full select-none">
        <path d={path} className="fill-white/10" />
      </svg>
    </footer>
  )
}
