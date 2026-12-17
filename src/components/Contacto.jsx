import { useState } from 'react'
import { SITE } from '../data'
import { Icon } from './ui'

const input = 'mt-1 w-full border-0 border-b border-navy/25 bg-transparent px-0 py-3 text-base text-ink transition-colors placeholder:text-ink/35 focus:border-gold-ink'

const Row = ({ icon, label, children }) => (
  <div className="flex gap-4">
    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold text-gold-ink"><Icon name={icon} className="h-5 w-5" /></span>
    <div><p className="text-sm text-ink/60">{label}</p><div className="mt-0.5 text-lg text-navy">{children}</div></div>
  </div>
)

// El mapa de Google se carga solo al pulsar (privacidad y rendimiento).
function MapBlock() {
  const [on, setOn] = useState(false)
  return (
    <div className="relative mt-10 aspect-[4/3] overflow-hidden bg-navy">
      {on ? (
        <iframe title="Mapa: Carrer Sant Roc, 2, Paterna" src={SITE.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
      ) : (
        <>
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M-20 70L420 130M-20 220L420 170M120-10L170 310M280-10L240 310M-20 140L420 150" stroke="#fff" strokeOpacity=".09" strokeWidth="9" fill="none" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
            <span className="text-gold"><Icon name="pin" className="h-12 w-12" sw={1.2} /></span>
            <p className="text-sm text-white/75">{SITE.street}, {SITE.city}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => setOn(true)} className="btn-gold !px-5 !py-2.5">Ver mapa</button>
              <a href={SITE.mapsDir} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5">Cómo llegar<span className="sr-only"> (pestaña nueva)</span></a>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function Form({ onLegal }) {
  const [status, setStatus] = useState('idle') // idle | sending | ok | error | demo
  const msg = {
    ok: 'Gracias. Hemos recibido su mensaje.',
    error: `No hemos podido enviar el mensaje. Inténtelo de nuevo o llame al ${SITE.phone}.`,
    demo: `El formulario aún no está conectado a un servicio de envío. Mientras tanto, puede llamar al ${SITE.phone}.`,
  }[status]

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('empresa')) return // campo trampa anti-spam
    if (!SITE.formEndpoint) return setStatus('demo')
    setStatus('sending')
    try {
      const r = await fetch(SITE.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!r.ok) throw new Error(r.status)
      form.reset()
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-7 border border-navy/10 bg-ivory p-8 sm:p-10">
      <label className="block"><span className="text-sm font-medium text-navy">Nombre *</span>
        <input name="nombre" required autoComplete="name" className={input} /></label>
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-medium text-navy">Correo electrónico *</span>
          <input name="email" type="email" required autoComplete="email" className={input} /></label>
        <label className="block"><span className="text-sm font-medium text-navy">Teléfono</span>
          <input name="telefono" type="tel" autoComplete="tel" className={input} /></label>
      </div>
      <label className="block"><span className="text-sm font-medium text-navy">Mensaje *</span>
        <textarea name="mensaje" required rows={5} className={`${input} resize-y`} /></label>
      <input name="empresa" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-3 text-sm leading-6 text-ink/75">
        <input type="checkbox" name="privacidad" required className="mt-1 h-4 w-4 shrink-0 accent-navy" />
        <span>He leído y acepto la <button type="button" onClick={() => onLegal('Política de privacidad')} className="underline decoration-gold-ink underline-offset-4 hover:text-navy">política de privacidad</button>. *</span>
      </label>
      <div>
        <button type="submit" disabled={status === 'sending'} className="btn-navy w-full disabled:opacity-60 sm:w-auto">{status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}</button>
        <p role="status" aria-live="polite" className={`mt-4 text-sm ${status === 'error' ? 'text-red-700' : 'text-navy'}`}>{msg}</p>
      </div>
    </form>
  )
}

export default function Contacto({ onLegal }) {
  return (
    <section id="contacto" className="bg-white py-24 lg:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-5 lg:gap-20">
        <div className="lg:col-span-2">
          <h2 className="h2">Contacte con el despacho</h2>
          <p className="mt-5 text-lg leading-8 text-ink/70">Abogado en Paterna. Pida información llamando al despacho o escribiendo con el formulario.</p>
          <div className="mt-10 space-y-7">
            <Row icon="pin" label="Dirección">{SITE.street}<br />{SITE.city}</Row>
            <Row icon="phone" label="Teléfono"><a href={SITE.phoneHref} className="hover:text-gold-ink">{SITE.phone}</a></Row>
          </div>
          <a href={SITE.phoneHref} className="btn-gold mt-9"><Icon name="phone" className="h-4 w-4" />Llamar ahora</a>
          <MapBlock />
        </div>
        <div className="lg:col-span-3"><Form onLegal={onLegal} /></div>
      </div>
    </section>
  )
}
