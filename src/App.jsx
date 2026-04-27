import './index.css'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Clients, Visionary } from './components/Clients'
import { Showcase } from './components/Showcase'
import { Services } from './components/Services'
import { Process, FAQ } from './components/ProcessFAQ'
import { ContactForm } from './components/ContactForm'
import { Footer } from './components/Footer'

// WhatsApp float
const Whatsapp = () => (
  <a href="#contato" aria-label="Entrar em contato"
    className="fixed bottom-6 right-6 z-40 bg-[var(--color-vborange)] text-white rounded-full shadow-xl w-14 h-14 flex items-center justify-center hover:scale-105 transition-transform">
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />
    </svg>
  </a>
)

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Clients />
        <Visionary />
        <Showcase />
        <Services />
        <Process />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <Whatsapp />
    </>
  )
}
