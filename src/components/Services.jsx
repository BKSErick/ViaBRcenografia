import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'

const services = [
  { g: '/assets/service-1.gif', t: 'Cenografia Corporativa Sob Medida',              d: 'Auditórios, convenções e experiências imersivas. Arquitetura efêmera com assinatura permanente.' },
  { g: '/assets/service-2.gif', t: 'Projetos Especiais & Soluções Únicas',            d: 'Pop-ups, instalações artísticas e soluções únicas para eventos globais de grande escala.' },
  { g: '/assets/service-3.gif', t: 'Estandes Personalizados para Feiras & Convenções', d: 'Feiras nacionais e internacionais. Design focado em engajamento e ROI em cada metro quadrado.' },
]

export const Services = () => (
  <section id="servicos" className="bg-black text-white py-24 lg:py-32">
    <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-[11px] tracking-[0.22em] uppercase font-bold text-[var(--color-vborange)] mb-4">Serviços</div>
          <h2 className="font-black leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(2rem,4.5vw,3.5rem)' }}>
            O que a Via BR <span className="text-[var(--color-vborange)]">constrói</span>.
          </h2>
          <div className="mx-auto mt-6 h-1 w-24 bg-[var(--color-vborange)] rounded" />
          <p className="mt-6 text-white/70 text-lg leading-relaxed">Três frentes, uma única assinatura — do convite à desmontagem.</p>
        </div>
      </Reveal>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        {services.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.08}>
            <div className="h-full text-center flex flex-col items-center">
              <div className="relative w-44 h-44 flex items-center justify-center mb-7">
                <img src={it.g} alt={it.t} className="w-full h-full object-contain drop-shadow-[0_12px_30px_rgba(255,102,0,0.35)]" />
              </div>
              <div className="text-[11px] tracking-[0.22em] uppercase font-bold text-[var(--color-vborange)] mb-2">0{i + 1} / 03</div>
              <h3 className="text-xl md:text-2xl font-black leading-tight max-w-[24ch]">{it.t}</h3>
              <p className="text-white/70 mt-4 leading-relaxed max-w-[34ch]">{it.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <div className="mt-16 text-center">
          <a href="#contato" className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-md font-bold text-xs tracking-[0.18em] uppercase hover:bg-white hover:text-black transition-colors">
            Veja o que podemos fazer por você <ArrowRight size={16} />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
)
