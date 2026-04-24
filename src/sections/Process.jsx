import { SectionHeader } from '../components/SectionHeader'

const STEPS = [
  {
    num: '01',
    title: 'Maqueta inicial',
    body: 'Hacemos un primer acercamiento para alinear expectativas.',
  },
  {
    num: '02',
    title: 'Trabajo con tu equipo',
    body: 'Entendemos tu operación a detalle, junto con tu equipo gerencial y directivo.',
  },
  {
    num: '03',
    title: 'Maqueta final',
    body: 'Definimos modelos de IA, hosting, mantenimiento, integraciones, interfaces, etc.',
  },
  {
    num: '04',
    title: 'Propuesta y timeline',
    body: 'Establecemos propuesta y timeline del desarrollo, con total transparencia.',
  },
  {
    num: '05',
    title: '¡GO! Entrega y mantenimiento',
    body: 'Entrega final y mantenimiento. Ya tienes tu SIE hecho a la medida, que crecerá junto con las últimas tecnologías.',
  },
]

export function Process() {
  return (
    <section id="proceso" className="relative bg-axon-black py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-14">
          <div className="col-span-12 md:col-span-7">
            <SectionHeader num="05" kicker="Un proceso muy sencillo" />
            <h2 className="h-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-axon-chalk mt-6">
              Cinco etapas, sin{' '}
              <span className="h-display-accent text-axon-yellow">cajas negras</span>.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:pt-10">
            <p className="text-base md:text-lg text-axon-chalk/70 leading-relaxed">
              Tu equipo participa en cada decisión, desde la arquitectura hasta el último
              dashboard.
            </p>
          </div>
        </div>

        <ol className="relative border-l border-white/10 ml-4 md:ml-0">
          {STEPS.map((s, i) => (
            <li
              key={s.num}
              className="relative pl-10 md:pl-14 pb-10 last:pb-0"
            >
              <div className="absolute -left-[17px] top-0 h-8 w-8 rounded-full bg-axon-ink border border-axon-yellow/40 flex items-center justify-center">
                <span className="font-mono text-[0.7rem] font-medium text-axon-yellow">
                  {s.num}
                </span>
              </div>
              <div className="pt-1">
                <h3 className="font-display text-xl md:text-2xl font-medium tracking-tight text-axon-chalk mb-2">
                  {s.title}
                </h3>
                <p className="text-sm md:text-base text-axon-chalk/65 leading-relaxed max-w-2xl">
                  {s.body}
                </p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="absolute left-0 top-8 bottom-0 w-px" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
