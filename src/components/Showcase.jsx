import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'

const items = [
  { id: 'adventista', t: 'Convenção Adventista',  c: 'Igreja Adventista',  m: '1.200 m²', tag: 'Cenografia Corporativa',     img: '/assets/portfolio/ADVENTISTA/IMG-20250703-WA0019.jpg' },
  { id: 'games',      t: 'Experiência Imersiva',   c: 'Publisher de Games', m: '820 m²',   tag: 'Ativação de Marca',          img: '/assets/portfolio/Games/MSI_SP_00.jpg' },
  { id: 'sena',       t: 'Sena Expo',              c: 'Senna Brands',       m: '650 m²',   tag: 'Estande Customizado',        img: '/assets/portfolio/Sena expo/a86fa8cb16a48f24caa0ba1dbea1d180.jpg' },
  { id: 'conmebol',   t: 'A Glória Eterna',        c: 'Conmebol',           m: '2.400 m²', tag: 'Cenografia Esportiva',       img: '/assets/portfolio/Conmebol - A Gloria Eterna/A GLÓRIA ETERNA-2.jpg' },
  { id: 'miami',      t: 'Miami Open',             c: 'Itaú',               m: '480 m²',   tag: 'Ativação Internacional',     img: '/assets/portfolio/MIami open/itau_tenis_01.jpg' },
  { id: 'heineken',   t: 'Heineken F1',            c: 'Heineken',           m: '1.800 m²', tag: 'Estande e Ativação',         img: '/assets/portfolio/HEINEKEN F1/HEINEKEN 3.jpg' },
]

export const Showcase = () => {
  const [idx, setIdx] = useState(0)
  const prev = () => setIdx(i => (i - 1 + items.length) % items.length)
  const next = () => setIdx(i => (i + 1) % items.length)
  const visible = [items[idx], items[(idx + 1) % items.length]]

  return (
    <section id="portfolio" className="bg-[var(--color-mist)] py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="text-[11px] tracking-[0.22em] uppercase font-bold text-[var(--color-vborange)] mb-4">Portfólio</div>
              <h2 className="text-[var(--color-ink)] font-black leading-[1.1] tracking-tight" style={{ fontSize: 'clamp(1.6rem,3vw,2.5rem)' }}>
                Confira alguns de nossos<br />
                <span className="text-[var(--color-vborange)]">últimos projetos.</span>
              </h2>
              <p className="mt-4 text-[var(--color-slate)] text-lg font-light">Do diagnóstico à desmontagem, tudo sob uma mesma assinatura.</p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-sm font-bold text-[var(--color-slate)]/50 tabular-nums">
                {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button onClick={prev} aria-label="Anterior" className="w-12 h-12 rounded-full border-2 border-[var(--color-ink)]/10 hover:border-[var(--color-vborange)] hover:bg-[var(--color-vborange)] hover:text-white text-[var(--color-ink)] flex items-center justify-center transition-all">
                <ArrowLeft size={18} />
              </button>
              <button onClick={next} aria-label="Próximo" className="w-12 h-12 rounded-full bg-[var(--color-ink)] hover:bg-[var(--color-vborange)] text-white flex items-center justify-center transition-all">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visible.map((it, i) => (
            <a key={`${idx}-${i}`} href={`/gallery.html?id=${it.id}`} className="group block" style={{ animation: 'fadeIn 0.4s ease' }}>
              <div className="relative aspect-[4/3] bg-[var(--color-ink)] rounded-xl overflow-hidden shadow-[0_24px_48px_-20px_rgba(0,0,0,0.35)]">
                <div className="absolute inset-0 bg-[var(--color-ink)]/50 group-hover:scale-105 transition-transform duration-700 ease-out z-0">
                  <img src={it.img} alt={it.t} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/90 via-[var(--color-ink)]/20 to-transparent z-10 pointer-events-none" />
                <div className="absolute top-5 left-5 right-20 flex gap-2 z-20 flex-wrap">
                  <span className="bg-[var(--color-vborange)] text-white text-[10px] tracking-[0.22em] uppercase font-bold px-3 py-1.5 rounded">{it.m}</span>
                  <span className="bg-white/10 backdrop-blur-md text-white text-[10px] tracking-[0.15em] uppercase font-semibold px-3 py-1.5 rounded border border-white/5">{it.tag}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 z-20">
                  <div className="text-[11px] tracking-[0.22em] uppercase font-bold text-[var(--color-vborange)] mb-2">{it.c}</div>
                  <h3 className="text-white text-2xl lg:text-3xl font-black leading-tight group-hover:text-[var(--color-vborange)] transition-colors">{it.t}</h3>
                </div>
                <span className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 backdrop-blur text-white flex items-center justify-center group-hover:bg-[var(--color-vborange)] transition-colors z-20 border border-white/5">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2">
          {items.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`Projeto ${i + 1}`}
              className={`rounded-full transition-all ${i === idx ? 'w-8 h-2 bg-[var(--color-vborange)]' : 'w-2 h-2 bg-[var(--color-ink)]/20 hover:bg-[var(--color-ink)]/40'}`} />
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 text-center">
            <a href="#contato" className="inline-flex items-center gap-2 bg-[var(--color-ink)] text-white px-8 py-4 rounded-md font-bold text-sm tracking-wide hover:bg-[var(--color-vborange)] transition-colors">
              Solicitar orçamento <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
