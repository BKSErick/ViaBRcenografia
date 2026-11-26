import { useState } from 'react'
import { Mail, Phone, ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { supabase } from '../lib/supabase'

export const ContactForm = () => {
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
          origem: 'Contato - Via BR',
        }])
        if (error) console.error('Supabase:', error)

        const fd = new FormData()
        fd.append('access_key', import.meta.env.VITE_WEB3FORMS_KEY || 'c00360e5-7e9c-448d-94db-b3f87fea3b10')
        fd.append('from_name', 'Via BR Cenografia - Site')
        fd.append('subject', `Novo Lead Contato: ${form.company}`)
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

  const field = 'w-full bg-[var(--color-mist)] border border-transparent rounded-lg px-4 py-3.5 text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-vborange)] outline-none transition-all placeholder:text-[var(--color-slate)]/40'
  const label = 'block text-[10px] font-bold uppercase tracking-widest text-[var(--color-slate)] mb-2'

  return (
    <section id="contato" className="bg-[var(--color-vborange)] text-black py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <Reveal>
          <div>
            <div className="text-[11px] tracking-[0.22em] uppercase font-bold text-black mb-4">Contato</div>
            <h2 className="font-black leading-[0.98] tracking-tight mb-6" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>
              Pronto para construir o próximo projeto?
            </h2>
            <p className="text-black/80 text-lg mb-10 max-w-md leading-relaxed font-medium">
              Conte a data, o volume e o objetivo. Nossa equipe responde em até 48h úteis com um direcionamento inicial.
            </p>
            <div className="flex flex-col gap-6">
              <a href="mailto:contato@viabrcenografia.com.br" className="inline-flex items-center gap-4 text-black hover:opacity-70 transition-opacity font-bold text-lg">
                <span className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </span>
                contato@viabrcenografia.com.br
              </a>
              <a href="https://wa.me/5511963320534" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 text-black hover:opacity-70 transition-opacity font-bold text-lg">
                <span className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </span>
                +55 (11) 96332 0534
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl">
            {status === 'success' ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 rounded-full bg-[var(--color-vborange)]/10 text-[var(--color-vborange)] flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-[var(--color-ink)] mb-4">Quase lá!</h3>
                <p className="text-[var(--color-slate)] text-lg">Abrimos o WhatsApp com seu briefing pronto. Toque em enviar para falar com um especialista agora.</p>
                <button onClick={() => setStatus('idle')} className="mt-8 bg-[var(--color-ink)] text-white px-8 py-3 rounded-md font-bold text-sm tracking-wide hover:bg-[var(--color-vborange)] transition-colors uppercase">
                  Enviar nova mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
                <h3 className="text-2xl font-black text-[var(--color-ink)] mb-2">Envie seu Briefing</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ct-company" className={label}>Nome da Empresa *</label>
                    <input id="ct-company" type="text" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}
                      className={`${field} ${errs.company ? 'ring-2 ring-red-400' : ''}`} placeholder="Sua Marca" />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className={label}>Email Corporativo *</label>
                    <input id="ct-email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className={`${field} ${errs.email ? 'ring-2 ring-red-400' : ''}`} placeholder="nome@empresa.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ct-phone" className={label}>Telefone</label>
                    <input id="ct-phone" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className={field} placeholder="+55 (11) 00000-0000" />
                  </div>
                  <div>
                    <label htmlFor="ct-location" className={label}>Local do evento</label>
                    <input id="ct-location" type="text" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
                      className={field} placeholder="Cidade/Estado" />
                  </div>
                </div>

                <div>
                  <label className={label}>Data do evento</label>
                  <div className="grid grid-cols-3 gap-4">
                    <input id="ct-day" type="text" placeholder="Dia" aria-label="Dia do evento" className={`${field} text-center`} value={form.day} onChange={e => setForm({ ...form, day: e.target.value })} />
                    <select id="ct-month" aria-label="Mês do evento" className={field} value={form.month} onChange={e => setForm({ ...form, month: e.target.value })}>
                      <option value="">Mês</option>
                      {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                    <input id="ct-year" type="text" placeholder="Ano" aria-label="Ano do evento" className={`${field} text-center`} value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
                  </div>
                </div>

                <div>
                  <label htmlFor="ct-budget" className={label}>Qual a verba estimada para o seu evento?</label>
                  <select id="ct-budget" className={field} value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}>
                    <option value="">Selecione o intervalo</option>
                    {['Até R$ 50 mil', 'De R$ 51 mil até R$ 70 mil', 'De R$ 71 mil até R$ 120 mil', 'De R$ 121 mil até R$ 300 mil', 'De R$ 301 mil até R$ 600 mil', 'De R$ 601 mil até R$ 800 mil', 'Acima de R$ 1 Milhão'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="ct-service" className={label}>Como iremos te atender?</label>
                  <select id="ct-service" className={field} value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                    <option value="">Selecione o serviço</option>
                    {['Projeto Cenográfico', 'Mecanismo e Efeitos Especiais', 'Estandes Customizados'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>

                <button type="submit"
                  className="mt-2 w-full bg-[var(--color-ink)] text-white px-8 py-5 rounded-lg font-black text-[13px] tracking-widest hover:bg-black transition-colors uppercase flex items-center justify-center gap-3">
                  Fale com um especialista agora <ArrowRight size={16} />
                </button>
                <p className="text-center text-[9px] uppercase tracking-[0.2em] text-[var(--color-slate)]/50">Atendimento Prioritário, Sigilo Absoluto</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
