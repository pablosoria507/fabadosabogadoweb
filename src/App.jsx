import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Despacho from './components/Despacho'
import Servicios from './components/Servicios'
import Filosofia from './components/Filosofia'
import Opiniones from './components/Opiniones'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import LegalDialog from './components/LegalDialog'

export default function App() {
  const [legal, setLegal] = useState('') // título del documento legal abierto
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Despacho />
        <Servicios />
        <Filosofia />
        <Opiniones />
        <Contacto onLegal={setLegal} />
      </main>
      <Footer onLegal={setLegal} />
      <LegalDialog title={legal} onClose={() => setLegal('')} />
    </>
  )
}
