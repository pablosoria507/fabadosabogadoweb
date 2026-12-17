import { SITE } from '../data'
import { SCALE_PATH } from './ui'

// Ilustración provisional: sustituir por una fotografía real (SITE.officeImage).
function Placeholder() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-navy-soft to-navy-deep">
      <svg viewBox="0 0 200 250" className="h-full w-full" fill="none" stroke="#C6A568" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M30 235V105a70 70 0 01140 0V235M46 235V107a54 54 0 01108 0V235" strokeWidth="1" opacity=".7" />
        <g transform="translate(58 82) scale(3.4)"><path d={SCALE_PATH} strokeWidth=".45" /></g>
        <path d="M20 235H180M20 243H180" strokeWidth="1" opacity=".5" />
      </svg>
      <span className="absolute left-4 top-4 bg-navy-deep/80 px-3 py-1 text-xs text-white/70">Imagen provisional</span>
    </div>
  )
}

export default function Despacho() {
  return (
    <section id="despacho" className="overflow-x-clip bg-ivory py-24 lg:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -bottom-5 -right-5 h-full w-full border border-gold" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden bg-navy">
            {SITE.officeImage ? <img src={SITE.officeImage} alt="Despacho de Juan Manuel Fabado Valero" loading="lazy" className="h-full w-full object-cover" /> : <Placeholder />}
          </div>
        </div>
        <div>
          <h2 className="h2">El despacho de Juan Manuel Fabado Valero</h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-8 text-ink/80">
            <p>Cuando un asunto jurídico llega a la vida de una persona, lo que más se agradece es poder hablar con alguien de confianza. En este despacho de abogado en Paterna, cada consulta se recibe con atención y se trata con la seriedad que merece.</p>
            <p>El compromiso es explicar cada situación con claridad y sin tecnicismos innecesarios, para que usted pueda decidir con información y con tranquilidad.</p>
            <p>Una atención cercana y profesional para vecinos y clientes de Paterna, Valencia y su entorno.</p>
          </div>
          <a href="#servicios" className="mt-10 inline-flex items-center gap-2 border-b border-gold-ink pb-1 font-medium text-navy transition-all duration-300 hover:gap-4 hover:text-gold-ink">Ver servicios jurídicos</a>
        </div>
      </div>
    </section>
  )
}
