// Única fuente de datos del sitio: editar aquí, no en los componentes.
export const SITE = {
  name: 'Juan Manuel Fabado Valero',
  phone: '961 38 58 59',
  phoneHref: 'tel:+34961385859',
  street: 'Carrer Sant Roc, 2',
  city: '46980 Paterna, Valencia',
  rating: 4.3,
  reviews: 12,
  // Sustituir por el enlace directo a las reseñas de Google cuando se disponga de él.
  reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Juan+Manuel+Fabado+Valero+Abogado+Paterna',
  mapsEmbed: 'https://www.google.com/maps?q=Carrer+Sant+Roc+2+46980+Paterna+Valencia&output=embed',
  mapsDir: 'https://www.google.com/maps/dir/?api=1&destination=Carrer+Sant+Roc+2,+46980+Paterna,+Valencia',
  // URL del servicio de envío del formulario (Formspree, Getform, etc.): VITE_FORM_ENDPOINT en .env
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
  // Imágenes reales (URL o ruta en /public). Con null se muestra la ilustración provisional.
  heroImage: null,
  officeImage: null,
}

// true -> las tarjetas muestran "Pendiente de confirmar". Poner false cuando el despacho confirme los servicios.
export const SERVICES_PENDING = true

export const NAV = [
  ['Inicio', '#inicio'], ['El despacho', '#despacho'], ['Servicios', '#servicios'],
  ['Opiniones', '#opiniones'], ['Contacto', '#contacto'],
]

export const SERVICES = [
  { icon: 'scale', title: 'Derecho civil', text: 'Orientación en las cuestiones jurídicas del día a día entre particulares.' },
  { icon: 'home', title: 'Herencias y sucesiones', text: 'Acompañamiento claro en los trámites y decisiones que siguen a un fallecimiento.' },
  { icon: 'check', title: 'Trámites legales', text: 'Gestión ordenada de documentación y gestiones ante las administraciones.' },
  { icon: 'chat', title: 'Asesoramiento jurídico', text: 'Consulta personalizada para entender su situación y valorar los pasos a seguir.' },
]

export const VALUES = [
  { icon: 'user', title: 'Atención personalizada', text: 'Cada consulta se escucha con atención y se trata de forma individual.' },
  { icon: 'eye', title: 'Claridad y transparencia', text: 'Explicaciones sencillas, sin tecnicismos innecesarios, sobre cada paso.' },
  { icon: 'shield', title: 'Compromiso con cada cliente', text: 'Dedicación y seguimiento desde la primera consulta hasta el final del asunto.' },
]
