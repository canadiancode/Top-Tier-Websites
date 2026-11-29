import { MotionConfig } from 'framer-motion'
import { QuoteProvider, SmoothScroll } from './lib'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Intro, Marquee, Process, Services } from './components/Story'
import { Coverage, FAQ, Plans, Standards, Testimonials } from './components/Offer'
import Inspection from './components/Inspection'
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
            <Inspection />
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
