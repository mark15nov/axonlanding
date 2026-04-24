import { AxonLogo } from '../components/Logo'

export function Footer() {
  return (
    <footer className="relative bg-axon-black border-t border-white/5 py-14 md:py-16 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-14">
          <div className="md:col-span-4">
            <AxonLogo size={30} />
            <p className="mt-5 text-sm text-axon-chalk/55 leading-relaxed max-w-xs">
              Sistema de Inteligencia Empresarial que conecta toda tu información,
              la analiza y activa instrucciones inteligentes en tiempo real.
            </p>
            <div className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-axon-chalk/45">
              Una empresa de{' '}
              <span className="text-axon-chalk/80">Grupo Lumatyx</span>
            </div>
          </div>

          <FooterCol
            title="Producto"
            links={[
              ['¿Cómo funciona?', '#como'],
              ['Método', '#metodo'],
              ['Beneficios', '#beneficios'],
              ['Proceso', '#proceso'],
              ['Seguridad', '#seguridad'],
            ]}
          />
          <FooterCol
            title="Contacto"
            links={[
              ['contacto@axonb2b.ai', 'mailto:contacto@axonb2b.ai'],
              ['(55) 1503 1158', 'tel:+525515031158'],
              ['Agendar diagnóstico', '#contacto'],
            ]}
          />
          <FooterCol
            title="Oficinas"
            links={[
              ['Bosque de Ciruelos 120, Piso\u00a08', '#'],
              ['Bosques de las Lomas', '#'],
              ['11700, CDMX, México', '#'],
            ]}
          />
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-axon-chalk/45">
            © {new Date().getFullYear()} Axon · Grupo Lumatyx. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-xs text-axon-chalk/45">
            <a href="#" className="hover:text-axon-yellow transition-colors">Privacidad</a>
            <a href="#" className="hover:text-axon-yellow transition-colors">Términos</a>
            <a href="#" className="hover:text-axon-yellow transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }) {
  return (
    <div className="md:col-span-2">
      <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-axon-yellow mb-5">
        {title}
      </h4>
      <ul className="space-y-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-sm text-axon-chalk/65 hover:text-axon-chalk transition-colors"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
