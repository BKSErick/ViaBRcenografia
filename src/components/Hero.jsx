import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Reveal } from './Reveal'
import { supabase } from '../lib/supabase'

export const Hero = () => {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', location: '', day: '', month: '', year: '', budget: '', service: '' })
  const [status, setStatus] = useState('idle')
  const [errs, setErrs] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (!form.email.trim() || !/@/.test(form.email)) x.email = '!'
    if (!form.company.trim()) x.company = '!'
    setErrs(x)
    if (Object.keys(x).length > 0) return

    const dataEvento = [form.day, form.month, form.year].filter(Boolean).join('/')

    // 1. Abrir WhatsApp com mensagem estruturada (gesto direto do usuário, sem await antes)
    const linhas = [
      'Olá! Gostaria de falar com um especialista da Via BR Cenografia.',
      '',
      `*Empresa:* ${form.company || '-'}`,
      `*Email:* ${form.email || '-'}`,
      `*Telefone:* ${form.phone || '-'}`,
      `*Local do evento:* ${form.location || '-'}`,
      `*Data do evento:* ${dataEvento || 'a definir'}`,
      `*Verba estimada:* ${form.budget || '-'}`,
      `*Serviço:* ${form.service || '-'}`,
    ]
    const msg = encodeURIComponent(linhas.join('\n'))
    window.open(`https://wa.me/5511963320534?text=${msg}`, '_blank', 'noopener')

    // 2. Salvar lead em background (best-effort, não bloqueia o WhatsApp)
    const mensagem = linhas.slice(2).join(' | ')
    ;(async () => {
      try {
        const { error } = await supabase.from('viabr_leads').insert([{
          nome: form.company,
          email: form.email,
          telefone: form.phone,
          empresa: form.company,
          mensagem,
          origem: 'Hero - Via BR',
        }])
        if (error) console.error('Supabase:', error)

        const fd = new FormData()
        fd.append('access_key', import.meta.env.VITE_WEB3FORMS_KEY || 'c00360e5-7e9c-448d-94db-b3f87fea3b10')
        fd.append('from_name', 'Via BR Cenografia - Site')
        fd.append('subject', `Novo Lead Hero: ${form.company}`)
        fd.append('Empresa', form.company)
        fd.append('Email', form.email)
        fd.append('replyto', form.email)
        fd.append('Telefone', form.phone)
        fd.append('Local do Evento', form.location)
        fd.append('Data do Evento', dataEvento)
        fd.append('Verba Estimada', form.budget)
        fd.append('Serviço', form.service)
        await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd })
      } catch (err) {
        console.error(err)
      }
    })()

    setStatus('success')
  }

  return (
    <section className="relative bg-[var(--color-ink)] overflow-hidden border-b border-white/5">
      <div aria-hidden className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="h-full w-full" style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '72px 72px' }} />
      </div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-vborange)]/10 blur-[120px] rounded-full -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[var(--color-vborange)]/5 blur-[100px] rounded-full -ml-32 -mb-32" />
      <video
        autoPlay muted loop playsInline
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-[0.08] pointer-events-none"
        src="/assets/hero-bg.mp4"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <Reveal delay={0.04}>
            <div className="inline-flex items-center gap-2 bg-[var(--color-vborange)]/10 border border-[var(--color-vborange)]/20 text-[var(--color-vborange)] px-3 py-1.5 rounded-full text-[11px] tracking-[0.18em] uppercase font-bold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-vborange)] animate-pulse" />
              31 anos, 3 continentes, +420 projetos
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="text-white font-bold leading-[1.15] tracking-tight" style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)' }}>
              35 anos, 3 continentes,<br />
              <span className="text-[var(--color-vborange)]">projetos que definiram<br />o padrão do setor.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-white/60 text-sm md:text-lg mt-7 max-w-[54ch] font-light leading-relaxed">
              São Paulo, Lisboa, Miami, mais de 420 projetos entregues para marcas que exigem estrutura física à altura do seu marketing. Feiras, convenções e ativações globais.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a href="#portfolio" className="inline-flex items-center gap-2 bg-[var(--color-vborange)] text-white px-8 py-4 rounded-md font-bold text-sm tracking-wide hover:bg-[var(--color-vborange)]/90 transition-all shadow-[0_20px_40px_-10px_rgba(255,102,0,0.3)]">
                Ver Portfólio <ArrowRight size={16} />
              </a>
              <a href="#servicos" className="inline-flex items-center gap-2 text-white/80 font-bold text-sm tracking-wide border-b-2 border-white/10 pb-1 hover:border-[var(--color-vborange)] hover:text-white transition-all">
                Conhecer serviços
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-16 grid grid-cols-3 md:flex md:flex-wrap md:gap-12 text-white gap-4">
              {[{ v: '+30', l: 'Anos de Mercado' }, { v: '+420', l: 'Entregas Reais' }, { v: '3', l: 'Continentes' }].map(({ v, l }) => (
                <div key={l}>
                  <div className="text-4xl md:text-5xl font-black leading-none flex items-baseline">
                    {v.startsWith('+') && <span className="text-[var(--color-vborange)] mr-1">+</span>}
                    {v.replace('+', '')}
                  </div>
                  <div className="text-[10px] tracking-[0.25em] uppercase font-bold text-white/40 mt-3">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative group">
            <div className="absolute inset-0 bg-[var(--color-vborange)]/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative bg-white/[0.03] backdrop-blur-3xl rounded-2xl p-7 md:p-10 border border-white/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]">
              {status === 'success' ? (
                <div className="py-20 text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-[var(--color-vborange)] text-white flex items-center justify-center mb-8 shadow-xl shadow-[var(--color-vborange)]/20 animate-bounce">
                    <Check size={40} />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Recebido!</h3>
                  <p className="text-white/50 text-lg leading-relaxed max-w-[24ch] mx-auto">Nossa diretoria de cenografia entrará em contato em até 48h.</p>
                  <button onClick={() => setStatus('idle')} className="mt-10 text-sm font-bold text-[var(--color-vborange)] hover:text-white transition-colors uppercase tracking-widest">
                    Enviar novo briefing
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div className="space-y-1">
                      <label htmlFor="hero-company" className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-vborange)]">Nome da Empresa *</label>
                      <input id="hero-company" type="text" placeholder="Sua Marca"
                        className={`w-full bg-transparent border-b ${errs.company ? 'border-red-500/50' : 'border-white/10'} focus:border-[var(--color-vborange)] py-2 text-white placeholder:text-white/10 transition-all outline-none`}
                        value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="hero-email" className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-vborange)]">Email Corporativo *</label>
                      <input id="hero-email" type="email" placeholder="nome@empresa.com"
                        className={`w-full bg-transparent border-b ${errs.email ? 'border-red-500/50' : 'border-white/10'} focus:border-[var(--color-vborange)] py-2 text-white placeholder:text-white/10 transition-all outline-none`}
                        value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="hero-phone" className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-vborange)]">Telefone</label>
                      <input id="hero-phone" type="tel" placeholder="+55 (11) 00000-0000"
                        className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-vborange)] py-2 text-white placeholder:text-white/10 transition-all outline-none"
                        value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="hero-location" className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-vborange)]">Local do evento</label>
                      <input id="hero-location" type="text" placeholder="Cidade/Estado"
                        className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-vborange)] py-2 text-white placeholder:text-white/10 transition-all outline-none"
                        value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
                    </div>
                  </div>

                  <div className="mt-8">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-vborange)] block mb-3">Data do evento</label>
                    <div className="grid grid-cols-3 gap-6">
                      <input id="hero-day" type="text" placeholder="Dia" aria-label="Dia do evento" className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-vborange)] py-2 text-white text-center outline-none" value={form.day} onChange={e => setForm({ ...form, day: e.target.value })} />
                      <select id="hero-month" aria-label="Mês do evento" className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-vborange)] py-2 text-white/40 outline-none appearance-none" value={form.month} onChange={e => setForm({ ...form, month: e.target.value })}>
                        <option className="bg-[var(--color-ink)]">Mês</option>
                        {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map(m => <option key={m} className="bg-[var(--color-ink)]" value={m}>{m}</option>)}
                      </select>
                      <input id="hero-year" type="text" placeholder="Ano" aria-label="Ano do evento" className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-vborange)] py-2 text-white text-center outline-none" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
                    </div>
                  </div>

                  <div className="mt-8">
                    <label htmlFor="hero-budget" className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-vborange)] block mb-1">Qual a verba estimada para o seu evento?</label>
                    <select id="hero-budget" className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-vborange)] py-3 text-white/40 outline-none appearance-none" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}>
                      <option className="bg-[var(--color-ink)]">Selecione o intervalo</option>
                      {['Até R$ 50 mil', 'De R$ 51 mil até R$ 70 mil', 'De R$ 71 mil até R$ 120 mil', 'De R$ 121 mil até R$ 300 mil', 'De R$ 301 mil até R$ 600 mil', 'De R$ 601 mil até R$ 800 mil', 'Acima de R$ 1 Milhão'].map(o => <option key={o} className="bg-[var(--color-ink)]">{o}</option>)}
                    </select>
                  </div>

                  <div className="mt-8">
                    <label htmlFor="hero-service" className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-vborange)] block mb-1">Como iremos te atender?</label>
                    <select id="hero-service" className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-vborange)] py-3 text-white/40 outline-none appearance-none" value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                      <option className="bg-[var(--color-ink)]">Selecione o serviço</option>
                      {['Projeto Cenográfico', 'Mecanismo e Efeitos Especiais', 'Estandes Customizados'].map(o => <option key={o} className="bg-[var(--color-ink)]">{o}</option>)}
                    </select>
                  </div>

                  {status === 'error' && (
                    <p className="text-red-400 text-xs text-center mt-2">Erro ao enviar. Tente novamente ou contate por e-mail.</p>
                  )}
                  <button type="submit" disabled={status === 'loading'} className="w-full bg-white hover:bg-[var(--color-vborange)] text-[var(--color-ink)] hover:text-white font-black uppercase tracking-widest text-xs py-5 rounded-full transition-all duration-500 shadow-xl shadow-black/20 mt-10 disabled:opacity-60">
                    {status === 'loading' ? 'Enviando...' : 'Fale com um especialista agora'}
                  </button>
                  <p className="text-center text-[9px] uppercase tracking-[0.2em] text-white/20 mt-6">Atendimento Prioritário, Sigilo Absoluto</p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative bg-black text-white">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8 py-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-[11px] tracking-[0.2em] uppercase font-semibold">
          <span className="text-[var(--color-vborange)]">★</span>
          <span>Feiras & Convenções</span>
          <span className="hidden sm:inline text-[var(--color-vborange)]">·</span>
          <span>Ativações de marca</span>
          <span className="hidden sm:inline text-[var(--color-vborange)]">·</span>
          <span>Experiências imersivas</span>
          <span className="hidden sm:inline text-[var(--color-vborange)]">·</span>
          <span>Logística global</span>
          <span className="text-[var(--color-vborange)]">★</span>
        </div>
      </div>
    </section>
  )
}
