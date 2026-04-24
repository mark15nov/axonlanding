import { useEffect, useState } from 'react'
import { AxonLogo } from './Logo'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Problema', href: '#problema' },
  { label: 'Axon', href: '#como' },
  { label: 'Método', href: '#metodo' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Seguridad', href: '#seguridad' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-axon-black/95 backdrop-blur-md border-white/10 shadow-[0_1px_0_rgba(244,200,40,0.06)]'
            : 'bg-gradient-to-b from-axon-black via-axon-black/90 to-axon-black/60 border-white/5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10 md:py-5">
          <a href="#top" className="group">
            <AxonLogo size={28} />
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-axon-chalk/70 hover:text-axon-chalk transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="#contacto" className="btn-primary">
              Agendar diagnóstico
              <ArrowUpRight size={16} strokeWidth={2.2} />
            </a>
          </div>

          <button
            className="md:hidden text-axon-chalk p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-x-0 top-[64px] z-40 bg-axon-ink border-b border-white/5 md:hidden">
          <div className="px-6 py-6 flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base text-axon-chalk hover:text-axon-yellow py-2 border-b border-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 justify-center"
            >
              Agendar diagnóstico
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </>
  )
}
