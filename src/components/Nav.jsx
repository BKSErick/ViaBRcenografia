import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Logo } from './Logo'

const links = [
  ['Serviços', '#servicos'],
  ['Portfólio', '#portfolio'],
  ['Processo', '#processo'],
  ['FAQ', '#faq'],
]

export const Nav = () => {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[var(--color-line)]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8 py-4 flex items-center justify-between">
        <a href="#"><Logo /></a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map(([l, h]) => (
            <a key={l} href={h} className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[var(--color-ink)] hover:text-[var(--color-vborange)] transition-colors">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contato" className="hidden sm:inline-flex items-center gap-2 bg-[var(--color-vborange)] text-white px-5 py-3 rounded-md font-semibold text-[13px] tracking-wide hover:bg-[var(--color-vborange-600)] transition-colors">
            Fale Conosco <ArrowRight size={16} />
          </a>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-[var(--color-line)] px-6 py-4 space-y-3">
          {links.map(([l, h]) => (
            <a key={l} href={h} onClick={() => setOpen(false)} className="block text-lg font-semibold">{l}</a>
          ))}
          <a href="#contato" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 bg-[var(--color-vborange)] text-white px-5 py-3 rounded-md font-semibold text-sm">
            Fale Conosco
          </a>
        </div>
      )}
    </header>
  )
}
