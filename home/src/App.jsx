import { SmoothScroll } from './lib'
import Chrome from './components/Chrome'
import Contact from './components/Contact'
import Faq, { Reviews } from './components/Faq'
import Footer from './components/Footer'
import Founders from './components/Founders'
import Hero from './components/Hero'
import Process from './components/Process'
import Services from './components/Services'
import Statement from './components/Statement'
import System from './components/System'
import Values from './components/Values'
import Work from './components/Work'

export default function App() {
  return (
    <SmoothScroll>
      <Chrome />
      <Hero />
      <main id="main">
        <System />
        <Statement />
        <Services />
        <Work />
        <Values />
        <Process />
        <Founders />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
