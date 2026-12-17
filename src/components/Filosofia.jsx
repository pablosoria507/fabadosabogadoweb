import { VALUES } from '../data'
import { Icon } from './ui'

export default function Filosofia() {
  return (
    <section className="bg-navy py-24 text-white lg:py-32" aria-labelledby="filosofia">
      <div className="container-x">
        <h2 id="filosofia" className="max-w-3xl font-serif text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">Un trato cercano. Una atención profesional.</h2>
        <div className="mt-6 h-px w-24 bg-gold" />
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-0">
          {VALUES.map((v) => (
            <div key={v.title} className="md:border-l md:border-white/15 md:px-10 md:first:border-l-0 md:first:pl-0">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 text-gold"><Icon name={v.icon} className="h-6 w-6" /></span>
              <h3 className="mt-6 font-serif text-2xl">{v.title}</h3>
              <p className="mt-3 max-w-xs leading-7 text-white/65">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
