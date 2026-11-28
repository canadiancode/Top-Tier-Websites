import { motion } from 'framer-motion'
import { BUSINESS } from '../config'
import { NAV_LINKS } from '../content'
import { EASE } from '../lib'
import { Button, Logo } from './ui'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="light" />
            <p>
              Asphalt paving, base work, resurfacing and pavement care for homes, stratas and commercial properties across
              Metro Vancouver and the Lower Mainland.
            </p>
            <Button href="#quote" variant="primary">
              Get a free estimate
            </Button>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
              <li>
                <a href="#coverage">Service area</a>
              </li>
            </ul>
          </nav>

          <div className="footer__col">
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </li>
              <li>
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer">
                  {BUSINESS.address.street}
                  <br />
                  {BUSINESS.address.city}, {BUSINESS.address.region} {BUSINESS.address.postal}
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>Property managers</h3>
            <ul>
              <li>
                <a href="#pricing">Pavement care plans</a>
              </li>
              <li>
                <a href="#process">Paving reports</a>
              </li>
              <li>
                <a href="#quote">Book a condition survey</a>
              </li>
            </ul>
          </div>
        </div>

        <motion.p
          className="footer__mark"
          aria-hidden="true"
          initial={{ y: '40%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          Asphalt &amp; Paving Co.
        </motion.p>

        <div className="footer__bottom">
          <span>
            © {year} {BUSINESS.name}. All rights reserved.
          </span>
          <span>Richmond, British Columbia</span>
        </div>
      </div>
    </footer>
  )
}
