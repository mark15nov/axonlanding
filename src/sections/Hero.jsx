import { ArrowUpRight } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-axon-black">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-axon-yellow/10 blur-3xl opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-6 sm:pt-36 sm:pb-24 md:px-10 md:pt-44 md:pb-32">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-1.5 w-1.5 rounded-full bg-axon-yellow" />
          <span className="eyebrow">Sistema de Inteligencia Empresarial</span>
          <div className="h-px flex-1 bg-white/10 max-w-[120px]" />
        </div>

        <h1 className="h-display text-[clamp(2.25rem,11vw,6.8rem)] lg:text-[6.4vw] text-axon-chalk">
          <span className="block">Toda tu empresa.</span>
          <span className="block">
            Un solo <span className="h-display-accent text-axon-yellow">cerebro</span>.
          </span>
        </h1>

        <div className="mt-10 md:mt-16 grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 md:col-span-7">
            <p className="text-base sm:text-lg md:text-xl text-axon-chalk/75 leading-[1.5] max-w-2xl">
              Todos tus softwares y herramientas actuales conectadas en un{' '}
              <span className="text-axon-chalk">Sistema de Inteligencia Empresarial (SIE)</span>{' '}
              que trabaja para ti.
            </p>

            <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3">
              <a href="#contacto" className="btn-primary">
                Agendar diagnóstico
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </a>
              <a href="#como" className="btn-ghost">
                Conocer Axon
              </a>
            </div>
          </div>

          <div className="col-span-12 md:col-span-5 md:pl-8 mt-10 md:mt-0">
            <div className="grid grid-cols-3 gap-4 sm:gap-6 border-t border-white/10 pt-6 sm:pt-8">
              {STATS.map((s, i) => (
                <div key={i}>
                  <div className="stat-number text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-axon-yellow leading-none">
                    {s.n}
                  </div>
                  <div className="mt-3 text-[0.65rem] sm:text-[0.7rem] font-mono uppercase tracking-wider text-axon-chalk/60 leading-snug">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-10 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-axon-chalk/40 hidden md:block">
        Una empresa de <span className="text-axon-chalk/70">Grupo Lumatyx</span>
      </div>
    </section>
  )
}

const STATS = [
  { n: '100%', l: 'Ahorro en tiempo vs. integrar manualmente' },
  { n: '10×', l: 'Decisiones más rápidas para la Dirección' },
  { n: '0', l: 'Nuevos softwares que debes instalar' },
]
