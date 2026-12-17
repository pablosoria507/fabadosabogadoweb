import { useEffect } from 'react'

// Los textos legales deben redactarse y validarse por el despacho antes de publicar.
export default function LegalDialog({ title, onClose }) {
  useEffect(() => {
    if (!title) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [title, onClose])
  if (!title) return null
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="legal-titulo" onClick={onClose} className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-deep/80 p-6 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="rise w-full max-w-lg bg-ivory p-8 sm:p-10">
        <h2 id="legal-titulo" className="font-serif text-2xl text-navy">{title}</h2>
        <p className="mt-4 leading-7 text-ink/80">Este documento está pendiente de redactar. Debe ser facilitado y validado por el despacho antes de publicar la web.</p>
        <button type="button" autoFocus onClick={onClose} className="btn-gold mt-8">Cerrar</button>
      </div>
    </div>
  )
}
