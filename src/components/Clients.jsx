import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'

const logos = [
  '/assets/logos/bauduco.png',
  '/assets/logos/cerveja-devassa-seeklogo.png',
  '/assets/logos/f1.png',
  '/assets/logos/logo-miami.png',
  '/assets/logos/pubg-mobile-seeklogo.svg',
  '/assets/logos/Riot_Games-Logo.wine.svg',
]

const doubled = [...logos, ...logos, ...logos, ...logos]

export const Clients = () => (
  <section className="bg-[var(--color-ink)] py-16 lg:py-20 border-y border-white/5 relative overflow-hidden">
    <div className="mx-auto max-w-[1280px] px-6 lg:px-8 text-center mb-10">
      <Reveal>
        <div className="text-[10px] tracking-[0.3em] uppercase font-bold text-white/30 mb-4 flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-[var(--color-vborange)]/30" />
          Marcas que confiam na nossa engenharia
          <div className="h-px w-8 bg-[var(--color-vborange)]/30" />
        </div>
      </Reveal>
    </div>
    <div className="overflow-hidden relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[var(--color-ink)] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-[var(--color-ink)] to-transparent z-10" />
      <div className="flex marq whitespace-nowrap gap-24 px-6">
        {doubled.map((logo, i) => (
          <div key={i} className="flex items-center justify-center gap-24 min-w-[200px]">
            <img src={logo} alt="Cliente Via BR" className="max-h-16 md:max-h-20 w-auto object-contain opacity-50 hover:opacity-100 transition-all brightness-0 invert" />
          </div>
        ))}
      </div>
    </div>
  </section>
)

const visionaryItems = [
  { icon: '💡', t: 'Criatividade Estratégica', d: 'Cada projeto nasce de um diagnóstico de marca. Conceito, narrativa espacial e direção criativa integrados.' },
  { icon: '🚀', t: 'Execução Impecável',       d: 'Time fixo do briefing à desmontagem. Cronograma milimétrico, zero repasse, qualidade auditada.' },
  { icon: '🎯', t: 'Impacto Mensurável',       d: 'Relatório pós-evento com tempo de permanência, leads, recall e imagem gerada. Presença em KPI.' },
]

export const Visionary = () => (
  <section className="bg-white py-24 lg:py-32 relative overflow-hidden">
    <div aria-hidden className="absolute inset-0 opacity-[0.03] pointer-events-none">
      <div className="h-full w-full" style={{ backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    </div>
    <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
      <Reveal>
        <div className="text-center max-w-3xl mx-auto">
          <div className="text-[10px] tracking-[0.3em] uppercase font-bold text-[var(--color-vborange)] mb-4">DNA Operacional</div>
          <h2 className="text-[var(--color-ink)] font-black leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(2rem,4.5vw,3.5rem)' }}>
            Por que <span className="text-[var(--color-vborange)]">marcas globais</span>{' '}<br className="hidden md:block" />escolhem a nossa engenharia?
          </h2>
          <p className="mt-6 text-[var(--color-slate)] text-lg leading-relaxed font-light">
            Três décadas entregando presença de marca que atravessa fronteiras. Unimos o rigor da engenharia à sensibilidade da arquitetura efêmera.
          </p>
        </div>
      </Reveal>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {visionaryItems.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.08}>
            <div className="group relative bg-white p-10 border border-[var(--color-line)] rounded-xl hover:border-[var(--color-vborange)]/50 transition-all duration-500 h-full overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-vborange)]/5 rounded-bl-full -mr-12 -mt-12 group-hover:bg-[var(--color-vborange)]/10 transition-colors" />
              <div className="w-14 h-14 rounded-lg bg-[var(--color-ink)] flex items-center justify-center mb-8 shadow-xl shadow-[var(--color-ink)]/10 group-hover:bg-[var(--color-vborange)] transition-all duration-500 text-2xl">
                {it.icon}
              </div>
              <h3 className="font-black text-xl mb-4 tracking-tight">{it.t}</h3>
              <p className="text-[var(--color-slate)]/80 leading-relaxed font-light">{it.d}</p>
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--color-vborange)] group-hover:w-full transition-all duration-700" />
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <div className="mt-16 text-center">
          <a href="#portfolio" className="group inline-flex items-center gap-3 bg-[var(--color-ink)] text-white px-8 py-4 rounded-md font-bold text-sm tracking-wide hover:bg-[var(--color-vborange)] transition-all">
            Explorar Portfólio <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
)
