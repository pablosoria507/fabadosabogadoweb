import { NAV, SITE } from '../data'
import { Logo } from './ui'

const LEGAL = ['Aviso legal', 'Política de privacidad', 'Política de cookies']

export default function Footer({ onLegal }) {
  return (
    <footer className="bg-navy-deep pb-[env(safe-area-inset-bottom)] text-white/70">
      <div className="container-x grid gap-12 py-16 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs leading-7">Despacho jurídico en Paterna. Atención cercana, profesional y personalizada.</p>
        </div>
        <div>
          <h3 className="font-serif text-lg text-white">Contacto</h3>
          <address className="mt-5 space-y-2 not-italic leading-7">
            <p>{SITE.street}<br />{SITE.city}</p>
            <p><a href={SITE.phoneHref} className="transition hover:text-gold">{SITE.phone}</a></p>
          </address>
        </div>
        <nav aria-label="Pie de página">
          <h3 className="font-serif text-lg text-white">Navegación</h3>
          <ul className="mt-5 space-y-2">
            {NAV.map(([label, href]) => <li key={href}><a href={href} className="transition hover:text-gold">{label}</a></li>)}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map((t) => <li key={t}><button type="button" onClick={() => onLegal(t)} className="transition hover:text-gold">{t}</button></li>)}
          </ul>
        </div>
      </div>
    </footer>
  )
}
