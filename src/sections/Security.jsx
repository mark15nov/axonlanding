import { Lock, Server, FileCheck } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'

const SEC = [
  {
    Icon: Lock,
    tag: 'Cifrado',
    title: 'Encriptación de grado bancario',
    body: 'AES-256 en reposo y TLS 1.3 en tránsito.',
  },
  {
    Icon: Server,
    tag: 'Infraestructura',
    title: 'Infraestructura privada',
    body: 'Tu sistema vive en servidores dedicados, nunca compartidos.',
  },
  {
    Icon: FileCheck,
    tag: 'Auditoría',
    title: 'Trazabilidad',
    body: 'Cada consulta, conexión y cambio queda registrado.',
  },
]

export function Security() {
  return (
    <section id="seguridad" className="relative bg-axon-ink py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-14">
          <div className="col-span-12 md:col-span-7">
            <SectionHeader num="06" kicker="Seguridad" />
            <h2 className="h-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-axon-chalk mt-6">
              Tus datos{' '}
              <span className="h-display-accent text-axon-yellow">
                protegidos y encriptados
              </span>
              .
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:pt-10">
            <p className="text-base md:text-lg text-axon-chalk/70 leading-relaxed">
              La seguridad de tus datos es nuestra prioridad. Infraestructura dedicada,
              cifrado bancario y trazabilidad total de cada consulta.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-lg overflow-hidden">
          {SEC.map((s, i) => (
            <div key={i} className="bg-axon-black p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-9 w-9 rounded-md bg-axon-yellow/10 border border-axon-yellow/25 flex items-center justify-center">
                  <s.Icon size={16} className="text-axon-yellow" strokeWidth={1.8} />
                </div>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-axon-yellow">
                  {s.tag}
                </span>
              </div>
              <h3 className="font-display text-xl md:text-2xl font-medium tracking-tight text-axon-chalk mb-3">
                {s.title}
              </h3>
              <p className="text-sm md:text-base text-axon-chalk/65 leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
