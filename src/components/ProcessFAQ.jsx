import { useState } from 'react'
import { Plus, Minus, ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'

const faqs = [
  { q: 'Em quanto tempo a Via BR responde a um briefing?',   a: 'Respondemos em até 48 horas úteis. Para projetos com data em menos de 60 dias, priorizamos resposta em 24h.' },
  { q: 'Qual o ticket mínimo de um projeto?',                a: 'Nossos projetos partem de R$ 500 mil. Para ativações pontuais, consulte formatos especiais no contato.' },
  { q: 'Vocês atendem fora do Brasil?',                       a: 'Sim. Operamos em três continentes com estrutura fixa em São Paulo, Lisboa e Miami. Logística e montagem locais.' },
  { q: 'Como funciona a direção criativa?',                   a: 'Cada projeto tem um diretor criativo sênior responsável do briefing à entrega — sem repasse, sem ruído de comunicação.' },
  { q: 'Vocês assinam NDA?',                                  a: 'Sim. Enviamos modelo de NDA antes de qualquer troca de briefing detalhado.' },
  { q: 'E a sustentabilidade dos materiais?',                 a: 'Trabalhamos com fornecedores auditados e uma lista crescente de materiais de reaproveitamento. Pedimos o balanço ao final de cada projeto.' },
]

const steps = [
  { n: '01', t: 'Diagnóstico & Briefing',  d: 'Imersão no território da marca, objetivos, audiência e métricas. Alinhamento em 48h.' },
  { n: '02', t: 'Projeto & Aprovação',      d: 'Conceito, direção criativa e projeto executivo com renders, plantas e cronograma.' },
  { n: '03', t: 'Produção & Logística',     d: 'Fabricação auditada, transporte internacional e montagem com time fixo da Via BR.' },
  { n: '04', t: 'Impacto & Relatório',      d: 'Operação do evento, desmontagem e relatório pós-evento com KPIs de marca.' },
]

export const Process = () => (
  <section id="processo" className="bg-black text-white py-24 lg:py-32 relative overflow-hidden">
    <div aria-hidden className="absolute inset-0 placeholder-stripes opacity-40" />
    <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-[11px] tracking-[0.22em] uppercase font-bold text-[var(--color-vborange)] mb-4">Como Trabalhamos</div>
          <h2 className="font-black leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(2rem,4.5vw,3.5rem)' }}>
            Quatro etapas. <span className="text-[var(--color-vborange)]">Zero surpresas.</span>
          </h2>
          <p className="mt-6 text-white/70 text-lg">Um método refinado em três décadas e três continentes.</p>
        </div>
      </Reveal>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08}>
            <div className="relative bg-white/[0.03] border border-white/10 rounded-xl p-7 h-full hover:border-[var(--color-vborange)] transition-colors duration-500">
              <div className="flex items-start justify-between mb-8">
                <span className="text-[80px] leading-none font-black text-[var(--color-vborange)]/30" style={{ letterSpacing: '-0.05em' }}>{s.n}</span>
                <div className="w-11 h-11 rounded-md bg-[var(--color-vborange)] text-black flex items-center justify-center text-lg font-black">
                  {s.n}
                </div>
              </div>
              <h3 className="font-black text-xl leading-tight">{s.t}</h3>
              <p className="text-white/70 mt-3 leading-relaxed text-[15px]">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <div className="mt-14 text-center">
          <a href="#contato" className="inline-flex items-center gap-2 bg-[var(--color-vborange)] text-black px-7 py-4 rounded-md font-bold text-sm tracking-wide hover:bg-white transition-colors">
            Agendar conversa <ArrowRight size={16} />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
)

export const FAQ = () => {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[900px] px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <div className="text-[11px] tracking-[0.22em] uppercase font-bold text-[var(--color-vborange)] mb-4">FAQ</div>
            <h2 className="font-black text-[var(--color-ink)] leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(2rem,4.5vw,3.25rem)' }}>
              Perguntas frequentes
            </h2>
          </div>
        </Reveal>
        <div className="mt-12 divide-y divide-[var(--color-line)] border-t border-b border-[var(--color-line)]">
          {faqs.map((f, i) => {
            const active = open === i
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <button onClick={() => setOpen(active ? -1 : i)} className="w-full text-left py-6 flex items-center justify-between gap-6 group">
                  <span className={`font-bold text-lg md:text-xl transition-colors ${active ? 'text-[var(--color-vborange)]' : 'text-[var(--color-ink)] group-hover:text-[var(--color-vborange)]'}`}>{f.q}</span>
                  <span className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${active ? 'bg-[var(--color-vborange)] text-white' : 'bg-[var(--color-mist)] text-[var(--color-ink)] group-hover:bg-[var(--color-ink)] group-hover:text-white'}`}>
                    {active ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div className={`grid transition-all duration-500 ${active ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <p className="text-[var(--color-slate)] text-[16px] leading-relaxed max-w-[66ch]">{f.a}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-12 text-center">
            <p className="text-[var(--color-slate)]">Tem outra pergunta?</p>
            <a href="#contato" className="mt-3 inline-flex items-center gap-2 bg-[var(--color-vborange)] text-white px-6 py-3 rounded-md font-bold text-sm tracking-wide hover:bg-[var(--color-vborange-600)] transition-colors">
              Fale com a equipe <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
