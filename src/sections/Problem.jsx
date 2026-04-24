import { SectionHeader } from '../components/SectionHeader'

export function Problem() {
  return (
    <section id="problema" className="relative bg-axon-black py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-12 md:col-span-6">
            <SectionHeader num="01" kicker="El problema hoy" />
            <h2 className="h-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-axon-chalk mt-6">
              Cada software en tu empresa maneja la información{' '}
              <span className="h-display-accent text-axon-yellow">
                de forma distinta
              </span>
              .
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 md:pt-4">
            <p className="text-base md:text-lg text-axon-chalk/70 leading-relaxed">
              Tu equipo pierde horas integrando los datos manualmente. Ahí nacen los
              errores, los retrabajos y la pérdida de tiempo.
            </p>
            <p className="mt-5 text-base md:text-lg text-axon-chalk/70 leading-relaxed">
              ¿Lo peor? Que nadie puede ver el panorama completo para tomar decisiones
              con claridad.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-lg overflow-hidden">
          {PAINS.map((p, i) => (
            <div key={i} className="bg-axon-ink p-8">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-axon-yellow">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-xl md:text-2xl font-medium text-axon-chalk leading-tight tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-axon-chalk/60 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 border-l-2 border-axon-yellow pl-6 max-w-3xl">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-axon-yellow/80">
            En resumen
          </span>
          <p className="h-display h-display-accent mt-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-axon-chalk leading-[1.2]">
            Cada día sin conectividad son{' '}
            <span className="text-axon-yellow">decisiones a ciegas</span>{' '}
            y horas perdidas.
          </p>
        </div>
      </div>
    </section>
  )
}

const PAINS = [
  {
    title: 'Información en 7+ herramientas',
    body: 'ERP, CRM, Excel, Drive, RRHH, inventarios. Cada uno con su propio formato. Nada conversa entre sí.',
  },
  {
    title: 'Horas integrando datos a mano',
    body: 'Gerentes y directores armando reportes en hojas de cálculo en vez de mover la aguja del negocio.',
  },
  {
    title: 'Sin visibilidad completa',
    body: 'Sin un solo lugar donde ver todo, las desviaciones se detectan cuando ya costaron caro.',
  },
]
