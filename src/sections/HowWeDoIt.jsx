import { SectionHeader } from '../components/SectionHeader'

const LAYERS = [
  {
    num: '01',
    title: 'Integramos',
    body: 'Enlazamos todos tus sistemas actuales a nuestro súper-cerebro Axon para concentrar la información y homologar en un solo idioma.',
  },
  {
    num: '02',
    title: 'Automatizamos',
    body: 'Convertimos tu operación diaria en procesos autónomos para eliminar duplicación, reprocesos, retrabajos y desperdicios.',
  },
  {
    num: '03',
    title: 'Generamos instrucciones',
    body: 'Gracias a los agentes de IA, las instrucciones son exactas y a tiempo, ya que no dependen de personas o procesos internos.',
  },
  {
    num: '04',
    title: 'Visibilidad total',
    body: 'Tú y tu equipo diseñan tanto la visualización como la funcionalidad de sus propios tableros de control, scorecards y dashboards.',
  },
]

export function HowWeDoIt() {
  return (
    <section id="metodo" className="relative bg-axon-black py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-14">
          <div className="col-span-12 md:col-span-7">
            <SectionHeader num="03" kicker="¿Cómo lo hacemos?" />
            <h2 className="h-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-axon-chalk mt-6">
              No reemplazamos ninguno de tus softwares actuales.
              <br />
              <span className="h-display-accent text-axon-yellow">Los integramos.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:pt-10">
            <p className="text-base md:text-lg text-axon-chalk/70 leading-relaxed">
              Los conectamos a través de una capa de IA de última generación, que se
              encarga de hacer el trabajo pesado.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-lg overflow-hidden">
          {LAYERS.map((l) => (
            <article
              key={l.num}
              className="bg-axon-ink p-8 md:p-10 group relative overflow-hidden"
            >
              <div className="flex items-baseline justify-between mb-6">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-axon-yellow">
                  {l.num}
                </span>
                <div className="h-px flex-1 bg-white/5 ml-5" />
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-axon-chalk mb-3">
                {l.title}
              </h3>
              <p className="text-sm md:text-base text-axon-chalk/65 leading-relaxed max-w-md">
                {l.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
