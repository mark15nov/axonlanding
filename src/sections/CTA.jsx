import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { AxonMark } from '../components/Logo'

export function CTA() {
  return (
    <section id="contacto" className="relative bg-axon-ink py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[320px] w-[620px] bg-axon-yellow/10 blur-3xl rounded-full" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 md:px-10">
        <div className="rounded-lg border border-axon-yellow/20 bg-axon-black p-6 sm:p-10 md:p-16 lg:p-20 relative overflow-hidden">
          <AxonMark size={52} className="mb-10" />

          <h2 className="h-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-axon-chalk leading-[1.02] max-w-4xl">
            Tu empresa ya tiene los datos.
            <br />
            <span className="h-display-accent text-axon-yellow">
              Bienvenido a la IA que trabaja para ti.
            </span>
          </h2>

          <p className="mt-8 text-base md:text-lg text-axon-chalk/70 max-w-2xl leading-relaxed">
            Conoce cómo Axon puede transformar la operación de tu empresa. Agenda una
            sesión de diagnóstico.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="mailto:contacto@axonb2b.ai?subject=Agendar%20diagn%C3%B3stico%20Axon"
              className="btn-primary"
            >
              Agendar diagnóstico
              <ArrowUpRight size={16} strokeWidth={2.2} />
            </a>
            <a href="mailto:contacto@axonb2b.ai" className="btn-ghost">
              <Mail size={15} />
              contacto@axonb2b.ai
            </a>
          </div>

          <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-10">
            <ContactBlock
              Icon={Mail}
              label="Contacto"
              primary="contacto@axonb2b.ai"
              secondary="Respuesta en menos de 24 hrs"
            />
            <ContactBlock
              Icon={Phone}
              label="Teléfono"
              primary="(55) 1503 1158"
              secondary="Lun — Vie · 9:00 a 19:00 CDMX"
            />
            <ContactBlock
              Icon={MapPin}
              label="Oficinas"
              primary={'Bosque de Ciruelos 120, Piso\u00a08'}
              secondary="Bosques de las Lomas, 11700, CDMX"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactBlock({ Icon, label, primary, secondary }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Icon size={14} className="text-axon-yellow" strokeWidth={1.8} />
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-axon-yellow">
          {label}
        </span>
      </div>
      <p className="text-base text-axon-chalk font-medium">{primary}</p>
      <p className="text-sm text-axon-chalk/55 mt-1">{secondary}</p>
    </div>
  )
}
