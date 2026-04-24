const TOOLS = [
  'ERP', 'CRM', 'Excel', 'Drive', 'Módulos de RRHH', 'Inventarios',
  'Logística', 'Contabilidad', 'Marketing', 'IA personales',
  'Sistemas propios', 'Otros módulos',
]

export function IntegrationMarquee() {
  const row = [...TOOLS, ...TOOLS]
  return (
    <section className="relative border-y border-white/5 bg-axon-ink py-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10 mb-5 flex items-center gap-4">
        <span className="eyebrow text-axon-chalk/55">Integramos</span>
        <div className="h-px flex-1 bg-white/5" />
        <span className="font-mono text-[0.7rem] text-axon-chalk/40 uppercase tracking-widest">
          + tus sistemas propios
        </span>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {row.map((t, i) => (
            <TagChip key={`a${i}`} label={t} />
          ))}
        </div>
        <div className="marquee-track" aria-hidden>
          {row.map((t, i) => (
            <TagChip key={`b${i}`} label={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TagChip({ label }) {
  return (
    <div className="flex items-center gap-3 shrink-0">
      <div className="h-1 w-1 rounded-full bg-axon-yellow/70" />
      <span className="font-display text-xl md:text-2xl font-light tracking-tight text-axon-chalk/55">
        {label}
      </span>
    </div>
  )
}
