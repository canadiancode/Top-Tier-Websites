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
              Roof replacement, repairs, flat roofing, siding and gutters for homes, stratas and commercial buildings across
              Metro Vancouver and the Lower Mainland.
            </p>
            <Button href="#quote" variant="light">
              Book a free inspection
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
                <a href="#coverage">Coverage</a>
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
            <h3>Services</h3>
            <ul>
              <li>
                <a href="#services">Roof replacement</a>
              </li>
              <li>
                <a href="#services">Repairs &amp; leaks</a>
              </li>
              <li>
                <a href="#services">Flat roofs</a>
              </li>
              <li>
                <a href="#services">Siding &amp; gutters</a>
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
          Roofing &amp; Siding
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
