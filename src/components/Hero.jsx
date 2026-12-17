import { SITE } from '../data'
import { Icon, Stars, fmt } from './ui'

// Fachada clásica dibujada en línea dorada: se "traza" al cargar (único movimiento de entrada de la página).
function Architecture() {
  const d = ['M60 170L400 40L740 170Z', 'M115 160L400 66L685 160', 'M60 170H740V215H60Z', 'M60 193H740']
  for (let i = 0; i < 6; i++) {
    const x = 94 + i * 112
    d.push(`M${x - 6} 215H${x + 58}V236H${x - 6}Z`, `M${x + 4} 236V508`, `M${x + 18} 236V508`, `M${x + 34} 236V508`, `M${x + 48} 236V508`, `M${x - 6} 508H${x + 58}V530H${x - 6}Z`)
  }
  d.push('M40 530H760V552H40Z', 'M20 552H780V574H20Z', 'M0 574H800V596H0Z')
  return (
    <svg viewBox="0 0 800 600" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2"
      className="absolute -right-32 bottom-0 -z-10 w-[820px] max-w-none text-gold opacity-40 sm:-right-16 lg:right-0 lg:opacity-75">
      {d.map((p, i) => <path key={i} d={p} pathLength="1" className="draw" style={{ animationDelay: `${0.2 + i * 0.04}s` }} />)}
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-deep pb-20 pt-32 text-white">
      {SITE.heroImage && <img src={SITE.heroImage} alt="" fetchpriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />}
      <Architecture />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/90 via-navy/80 to-navy/70 lg:bg-gradient-to-r lg:from-navy-deep lg:via-navy/85 lg:to-transparent" />
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="rise text-xs font-semibold tracking-[0.28em] text-gold">DESPACHO JURÍDICO · PATERNA</p>
          <h1 className="rise mt-6 font-serif text-[2.6rem] font-medium leading-[1.08] sm:text-6xl lg:text-7xl" style={{ animationDelay: '.15s' }}>
            La confianza comienza con un buen asesoramiento.
          </h1>
          <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-white/75" style={{ animationDelay: '.3s' }}>
            Atención jurídica cercana, profesional y personalizada en Paterna y Valencia.
          </p>
          <div className="rise mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: '.45s' }}>
            <a href="#contacto" className="btn-gold">Solicitar información</a>
            <a href={SITE.phoneHref} className="btn-ghost"><Icon name="phone" className="h-4 w-4" />Llamar al despacho</a>
          </div>
          <p className="rise mt-12 flex items-center gap-3 text-sm text-white/65" style={{ animationDelay: '.6s' }}>
            <Stars value={SITE.rating} size="h-4 w-4" base="text-white/20" />
            {fmt(SITE.rating)} de 5 · {SITE.reviews} reseñas en Google
          </p>
        </div>
      </div>
    </section>
  )
}
