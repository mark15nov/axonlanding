import { SectionHeader } from '../components/SectionHeader'

export function HowItLooks() {
  return (
    <section id="como" className="relative bg-axon-ink py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-25" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-12 md:col-span-7">
            <SectionHeader num="02" kicker="¿Cómo funciona Axon?" />
            <h2 className="h-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-axon-chalk mt-6">
              Un súper-cerebro de IA{' '}
              <span className="h-display-accent text-axon-yellow">
                al centro de tu operación
              </span>.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:pt-10">
            <p className="text-base md:text-lg text-axon-chalk/70 leading-relaxed">
              Axon cuenta con su propio súper-cerebro de IA de última generación,
              potenciado por los motores más avanzados del mundo, que se entrena con la
              información de tu empresa y crece contigo.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-5xl">
          <img
            src="/axon-mapa.png"
            alt="Diagrama Axon — cerebro central conectado a tus áreas"
            className="w-full h-auto block"
          />
        </div>
      </div>
    </section>
  )
}
