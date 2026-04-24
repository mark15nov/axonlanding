export function PullQuote() {
  return (
    <section className="relative bg-axon-black py-14 sm:py-20 md:py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10 text-center">
        <span className="section-num mb-6 block">Inteligencia empresarial hecha a tu medida</span>

        <blockquote className="h-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-axon-chalk leading-[1.15]">
          No reemplazamos tus herramientas.
          <br />
          <span className="h-display-accent text-axon-yellow">Las hacemos trabajar juntas.</span>
        </blockquote>
      </div>
    </section>
  )
}
