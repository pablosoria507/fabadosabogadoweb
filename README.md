# Web de Juan Manuel Fabado Valero – Abogado

React 18 + Vite + Tailwind CSS 3. Textos y datos en `src/data.js`; componentes en `src/components/`.

    npm install
    npm run dev       # desarrollo
    npm run build     # producción en /dist

## Antes de publicar (pendiente de confirmar con el despacho)
- [ ] Confirmar los cuatro servicios y poner `SERVICES_PENDING = false` en `src/data.js`.
- [ ] Revisar y aprobar los textos de "El despacho" y "Filosofía" (son provisionales y no contienen datos profesionales).
- [ ] Sustituir `heroImage` y `officeImage` por fotografías con derechos de uso (hoy hay ilustración provisional).
- [ ] Poner el enlace directo a las reseñas de Google en `SITE.reviewsUrl` (hoy es una búsqueda en Google Maps).
- [ ] Conectar el formulario: crear `.env` con `VITE_FORM_ENDPOINT=https://...` (Formspree, Getform…).
- [ ] Redactar Aviso legal, Privacidad y Cookies (ahora muestran un aviso de "pendiente") y valorar un banner de cookies si se añade analítica.
- [ ] Añadir dominio: `url` en el JSON-LD y `<link rel="canonical">` de `index.html`; crear `robots.txt` y `sitemap.xml`.
- [ ] Cuando se hospede, mejorar el SEO con prerenderizado (por ejemplo vite-ssg) y alojar las fuentes en local.
