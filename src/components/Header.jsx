import { useEffect, useState } from 'react'
import { NAV } from '../data'
import { Icon, Logo } from './ui'

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const bg = solid || open ? 'bg-navy/95 shadow-lg shadow-black/20 backdrop-blur' : 'bg-transparent'
  return (
    <header className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-500 ${bg}`}>
      <div className="container-x flex h-20 items-center justify-between">
        <a href="#inicio" aria-label="FABADO Abogado, ir al inicio"><Logo /></a>
        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="group relative py-2 text-sm text-white/80 transition hover:text-white">
              {label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <a href="#contacto" className="btn-gold !px-6 !py-2.5">Contactar</a>
        </nav>
        <button
          type="button" className="p-2 text-white lg:hidden" aria-expanded={open} aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} className="h-7 w-7" />
        </button>
      </div>
      {open && (
        <nav id="menu-movil" aria-label="Móvil" className="rise container-x border-t border-white/10 pb-8 pt-3 lg:hidden">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-serif text-xl text-white">{label}</a>
          ))}
          <a href="#contacto" onClick={() => setOpen(false)} className="btn-gold mt-6 w-full">Contactar</a>
        </nav>
      )}
    </header>
  )
}
