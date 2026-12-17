import { SITE } from '../data'
import { Icon, Stars, fmt } from './ui'

export default function Opiniones() {
  return (
    <section id="opiniones" className="bg-ivory py-24 lg:py-32">
      <div className="container-x">
        <div className="grid overflow-hidden border border-navy/10 bg-white lg:grid-cols-5">
          <div className="flex flex-col items-center justify-center bg-navy px-8 py-14 text-center text-white lg:col-span-2">
            <p className="font-serif text-8xl font-medium leading-none text-gold">{fmt(SITE.rating)}<span className="ml-1 text-3xl text-white/50">/5</span></p>
            <div className="mt-6"><Stars value={SITE.rating} base="text-white/20" /></div>
            <p className="mt-4 text-white/75">{SITE.reviews} reseñas en Google</p>
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-3 lg:p-16">
            <h2 className="h2">Valoración de los clientes en Google</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/75">La puntuación media procede de las reseñas publicadas por clientes en Google. Puede leer cada opinión tal y como fue escrita en la ficha original del despacho.</p>
            <a href={SITE.reviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-navy mt-10 self-start">
              Ver reseñas en Google <Icon name="ext" className="h-4 w-4" /><span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
