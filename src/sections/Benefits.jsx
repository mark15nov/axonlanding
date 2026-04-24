import { Radar, Users, LineChart } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'

const BENEFITS = [
  {
    Icon: Radar,
    title: 'Anticipación inteligente',
    body: 'Axon integra la información para detectar y notificar riesgos, cambios y oportunidades, antes de que sea tarde.',
  },
  {
    Icon: Users,
    title: 'Operación con rendición de cuentas',
    body: 'Cada proceso asigna responsables, seguimiento y fechas, con instrucciones claras, asegurando control y rendición de cuentas en toda la empresa.',
  },
  {
    Icon: LineChart,
    title: 'Visibilidad y análisis en tiempo real',
    body: 'Tableros 100% diseñados por ti y tu equipo de trabajo, según lo que necesites ver y analizar, todo en tiempo real.',
  },
]

export function Benefits() {
  return (
    <section id="beneficios" className="relative bg-axon-ink py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-25" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-12 md:col-span-7">
            <SectionHeader num="04" kicker="Beneficios" />
            <h2 className="h-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-axon-chalk mt-6">
              AXON es un Sistema de Inteligencia Empresarial que conecta toda tu información,
              la analiza y{' '}
              <span className="h-display-accent text-axon-yellow">
                activa instrucciones inteligentes
              </span>{' '}
              en tiempo real.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:pt-10">
            <p className="text-base md:text-lg text-axon-chalk/70 leading-relaxed">
              No necesitas cambiar tus sistemas actuales ni implementar herramientas nuevas.
              Axon integra todo lo que ya tienes y empieza a trabajar desde el primer momento,
              sin detener la operación ni complicar a tu equipo.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-lg overflow-hidden">
          {BENEFITS.map((b, i) => (
            <div
              key={i}
              className="bg-axon-black p-8 md:p-10"
            >
              <div className="h-10 w-10 rounded-md bg-axon-yellow/10 border border-axon-yellow/25 flex items-center justify-center mb-6">
                <b.Icon size={18} className="text-axon-yellow" strokeWidth={1.8} />
              </div>

              <h3 className="font-display text-xl md:text-2xl font-medium tracking-tight text-axon-chalk leading-snug mb-3">
                {b.title}
              </h3>
              <p className="text-sm md:text-base text-axon-chalk/65 leading-relaxed">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
