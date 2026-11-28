import { MotionConfig } from 'framer-motion'
import { QuoteProvider, SmoothScroll } from './lib'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Intro, Marquee, Process, Services } from './components/Story'
import Layers from './components/Layers'
import { Coverage, FAQ, Plans, Standards, Testimonials } from './components/Offer'
import QuoteForm from './components/QuoteForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <QuoteProvider>
          <Nav />
          <main>
            <Hero />
            <Marquee />
            <Intro />
            <Services />
            <Process />
            <Plans />
            <Standards />
            <Layers />
            <Coverage />
            <Testimonials />
            <FAQ />
            <QuoteForm />
          </main>
          <Footer />
        </QuoteProvider>
      </SmoothScroll>
    </MotionConfig>
  )
}
