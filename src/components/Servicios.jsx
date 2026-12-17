import { SERVICES, SERVICES_PENDING } from '../data'
import { Icon } from './ui'

export default function Servicios() {
  return (
    <section id="servicios" className="bg-white py-24 lg:py-32">
      <div className="container-x">
        <h2 className="h2 max-w-2xl">Servicios jurídicos</h2>
        <p className="mt-5 max-w-xl text-lg leading-8 text-ink/70">Un primer paso sencillo: cuéntenos su situación y le orientaremos sobre cómo continuar.</p>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <article key={s.title} className="group relative flex flex-col overflow-hidden border border-navy/10 bg-ivory p-8 transition duration-500 hover:-translate-y-1.5 hover:border-navy hover:bg-navy hover:shadow-2xl hover:shadow-navy/25">
              <span className="absolute left-0 top-0 h-0.5 w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              <span className="text-gold-ink transition-colors duration-500 group-hover:text-gold"><Icon name={s.icon} className="h-10 w-10" sw={1.2} /></span>
              <h3 className="mt-8 font-serif text-2xl leading-snug text-navy transition-colors duration-500 group-hover:text-white">{s.title}</h3>
              <p className="mt-4 flex-1 leading-7 text-ink/70 transition-colors duration-500 group-hover:text-white/70">{s.text}</p>
              {SERVICES_PENDING && (
                <span className="mt-6 inline-flex self-start rounded-full border border-gold-ink/50 px-3 py-1 text-xs font-medium text-gold-ink transition-colors duration-500 group-hover:border-gold group-hover:text-gold">Pendiente de confirmar</span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
