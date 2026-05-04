import { useState } from 'react'
import { Mail, Phone, ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { supabase } from '../lib/supabase'

export const ContactForm = () => {
  const [formData, setFormData] = useState({ nome: '', email: '', telefone: '', empresa: '', briefing: '' })
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      // 1. Salvar no Supabase
      const { error } = await supabase
        .from('viabr_leads')
        .insert([{
          nome: formData.nome,
          email: formData.email,
          telefone: formData.telefone,
          empresa: formData.empresa,
          mensagem: formData.briefing,
          origem: 'Site Via BR',
        }])
      if (error) console.error('Erro no Supabase:', error)

      // 2. Disparar Email via Web3Forms (gratuito)
      const web3FormData = new FormData()
      web3FormData.append('access_key', import.meta.env.VITE_WEB3FORMS_KEY || 'c00360e5-7e9c-448d-94db-b3f87fea3b10')
      web3FormData.append('from_name', 'Via BR Cenografia - Site')
      web3FormData.append('subject', `Novo Briefing de ${formData.nome} (${formData.empresa})`)
      web3FormData.append('Nome', formData.nome)
      web3FormData.append('Email', formData.email)
      web3FormData.append('Telefone', formData.telefone)
      web3FormData.append('Empresa', formData.empresa)
      web3FormData.append('Briefing/Mensagem', formData.briefing)

      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: web3FormData })
      const web3Result = await response.json()
      if (!web3Result.success) throw new Error('Erro no envio do e-mail')

      setStatus('success')
      setFormData({ nome: '', email: '', telefone: '', empresa: '', briefing: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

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
              <a href="mailto:briefing@viabrcenografia.com" className="inline-flex items-center gap-4 text-black hover:opacity-70 transition-opacity font-bold text-lg">
                <span className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </span>
                briefing@viabrcenografia.com
              </a>
              <a href="tel:+5511941994003" className="inline-flex items-center gap-4 text-black hover:opacity-70 transition-opacity font-bold text-lg">
                <span className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </span>
                +55 11 94.1994-0031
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
                <h3 className="text-2xl font-black text-[var(--color-ink)] mb-4">Briefing Recebido!</h3>
                <p className="text-[var(--color-slate)] text-lg">Nossa equipe de engenharia avaliará as informações e entrará em contato em até 48 horas úteis.</p>
                <button onClick={() => setStatus('idle')} className="mt-8 bg-[var(--color-ink)] text-white px-8 py-3 rounded-md font-bold text-sm tracking-wide hover:bg-[var(--color-vborange)] transition-colors uppercase">
                  Enviar nova mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <h3 className="text-2xl font-black text-[var(--color-ink)] mb-2">Envie seu Briefing</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-nome" className="block text-xs font-bold uppercase tracking-widest text-[var(--color-slate)] mb-2">Nome completo</label>
                    <input id="contact-nome" required type="text" value={formData.nome} onChange={e => setFormData({ ...formData, nome: e.target.value })}
                      className="w-full bg-[var(--color-mist)] border-none rounded-lg px-4 py-4 text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-vborange)] outline-none transition-all placeholder:text-[var(--color-slate)]/40"
                      placeholder="Ex: João Silva" />
                  </div>
                  <div>
                    <label htmlFor="contact-empresa" className="block text-xs font-bold uppercase tracking-widest text-[var(--color-slate)] mb-2">Empresa</label>
                    <input id="contact-empresa" required type="text" value={formData.empresa} onChange={e => setFormData({ ...formData, empresa: e.target.value })}
                      className="w-full bg-[var(--color-mist)] border-none rounded-lg px-4 py-4 text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-vborange)] outline-none transition-all placeholder:text-[var(--color-slate)]/40"
                      placeholder="Sua marca" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-widest text-[var(--color-slate)] mb-2">E-mail corporativo</label>
                    <input id="contact-email" required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[var(--color-mist)] border-none rounded-lg px-4 py-4 text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-vborange)] outline-none transition-all placeholder:text-[var(--color-slate)]/40"
                      placeholder="joao@empresa.com" />
                  </div>
                  <div>
                    <label htmlFor="contact-telefone" className="block text-xs font-bold uppercase tracking-widest text-[var(--color-slate)] mb-2">Telefone / WhatsApp</label>
                    <input id="contact-telefone" required type="tel" value={formData.telefone} onChange={e => setFormData({ ...formData, telefone: e.target.value })}
                      className="w-full bg-[var(--color-mist)] border-none rounded-lg px-4 py-4 text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-vborange)] outline-none transition-all placeholder:text-[var(--color-slate)]/40"
                      placeholder="(11) 99999-9999" />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-briefing" className="block text-xs font-bold uppercase tracking-widest text-[var(--color-slate)] mb-2">Detalhes do Projeto</label>
                  <textarea id="contact-briefing" required value={formData.briefing} onChange={e => setFormData({ ...formData, briefing: e.target.value })}
                    rows={4} className="w-full bg-[var(--color-mist)] border-none rounded-lg px-4 py-4 text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-vborange)] outline-none transition-all placeholder:text-[var(--color-slate)]/40 resize-none"
                    placeholder="Conte-nos sobre a data, formato, metragem esperada e local..." />
                </div>

                {status === 'error' && (
                  <div className="bg-red-50 text-red-500 p-4 rounded-lg text-sm font-semibold">
                    Houve um erro ao enviar. Verifique sua internet ou tente via e-mail.
                  </div>
                )}

                <button disabled={status === 'loading'} type="submit"
                  className="mt-2 w-full bg-[var(--color-ink)] text-white px-8 py-5 rounded-lg font-black text-[13px] tracking-widest hover:bg-black transition-colors uppercase flex items-center justify-center gap-3 disabled:opacity-70">
                  {status === 'loading' ? 'Enviando...' : 'Enviar Solicitação'} <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
