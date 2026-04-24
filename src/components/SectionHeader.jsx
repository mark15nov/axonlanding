export function SectionHeader({ num, kicker }) {
  return (
    <div className="flex items-baseline gap-3 md:gap-4 mb-3">
      <span className="font-display text-3xl md:text-4xl font-light leading-none text-axon-yellow tracking-tighter">
        {num}
      </span>
      <span className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-axon-chalk/75">
        {kicker}
      </span>
    </div>
  )
}
