// Piezas reutilizables: iconos, estrellas y logotipo.
const PATHS = {
  scale: 'M12 3v18M6 21h12M7 6h10M7 6l-3.5 7a3.5 3.5 0 007 0L7 6zM17 6l-3.5 7a3.5 3.5 0 007 0L17 6z',
  home: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6',
  check: 'M9 4h6v3H9zM7 5.5H6a1 1 0 00-1 1V20a1 1 0 001 1h12a1 1 0 001-1V6.5a1 1 0 00-1-1h-1M9 14l2 2 4-4',
  chat: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  pin: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  ext: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
}
export const SCALE_PATH = PATHS.scale

export const Icon = ({ name, className = 'h-6 w-6', sw = 1.5 }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
)

const STAR = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z'
const Row = ({ size }) => (
  <span className="flex gap-1">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 24 24" fill="currentColor" className={size} aria-hidden="true"><path d={STAR} /></svg>
    ))}
  </span>
)
// Estrellas con relleno proporcional (4,3 -> 86 % del ancho).
export const Stars = ({ value, size = 'h-6 w-6', base = 'text-navy/15' }) => (
  <span role="img" aria-label={`Valoración de ${fmt(value)} sobre 5`} className="relative inline-block">
    <span className={`block ${base}`}><Row size={size} /></span>
    <span className="absolute left-0 top-0 block overflow-hidden text-gold" style={{ width: `${(value / 5) * 100}%` }}>
      <span className="block w-max"><Row size={size} /></span>
    </span>
  </span>
)
export const fmt = (n) => String(n).replace('.', ',')

export const Logo = () => (
  <span className="inline-flex flex-col leading-none">
    <span className="font-serif text-[1.65rem] font-semibold tracking-[0.32em] text-white">FABADO</span>
    <span className="mt-1.5 text-[0.6rem] font-medium tracking-[0.75em] text-gold">ABOGADO</span>
  </span>
)
