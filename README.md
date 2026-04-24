# Axon — Landing Page

Landing page oficial de **Axon** · Sistema de Inteligencia Empresarial.

Una empresa de Grupo Lumatyx.

---

## Stack

- **Vite** + **React 18**
- **Tailwind CSS** (brand tokens configurados)
- **Framer Motion** (animaciones)
- **Lucide React** (iconos)
- Tipografía: **Fraunces** (display editorial) + **Inter Tight** (body) + **JetBrains Mono** (ui/mono)

## Brand

| Token | Valor |
|---|---|
| `axon-yellow` | `#f4c828` |
| `axon-black` | `#0a0a0b` |
| `axon-ink` | `#0f0f11` |
| `axon-chalk` | `#e8e8ea` |

Contacto oficial: `info@axonb2b.ai`

---

## Correr localmente

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`

## Build producción

```bash
npm run build
npm run preview
```

---

## Estructura

```
src/
├── App.jsx                    # Orquesta secciones
├── main.jsx                   # Entry point
├── index.css                  # Variables + utilidades custom
├── components/
│   ├── Logo.jsx               # AxonLogo + AxonMark
│   └── Nav.jsx                # Header con nav sticky
└── sections/
    ├── Hero.jsx               # Headline "Toda tu empresa. Un solo cerebro."
    ├── IntegrationMarquee.jsx # Tags de integraciones en marquee
    ├── Problem.jsx            # "Tus datos están por todos lados"
    ├── HowItLooks.jsx         # Diagrama radial con cerebro Axon
    ├── HowWeDoIt.jsx          # 4 capas: Integramos, Automatizamos, ...
    ├── PullQuote.jsx          # Quote editorial grande
    ├── Benefits.jsx           # Visibilidad, Accountability, Anticipación
    ├── Process.jsx            # 5 pasos del camino con Axon
    ├── Security.jsx           # Cifrado, infra privada, trazabilidad
    ├── CTA.jsx                # Agendar diagnóstico + contacto
    └── Footer.jsx             # Footer con wordmark oversize
```

## Notas de diseño

- **Aesthetic**: editorial dark, maximalismo controlado, mucho negative space
- **Tipografía**: Fraunces para impacto (ver "cerebro" en hero), Inter Tight para legibilidad, JetBrains Mono para etiquetas tipo sistema
- **Amarillo**: usado con moderación (acentos, números de sección, highlights), nunca como fondo masivo
- **Grids sutiles**: textura permanente con `grid-bg` y `grid-bg-dense`
- **Animaciones**: entrance staggered en hero, beams en el diagrama radial, marquee en integraciones, pull/scroll sutil en el resto

## Abrir en Cursor

```bash
cursor .
```

Secciones reutilizables — cada una es autocontenida en `src/sections/`.
