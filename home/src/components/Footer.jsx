import { COLORS } from '../brand'
import { STUDIO, bookingHref } from '../config'
import { SERVICES, WORK } from '../content'
import { NAV } from './Chrome'
import { Wordmark } from './Pixel'

export default function Footer() {
  const year = 2026
  return (
    <footer className="footer" data-tone="paper">
      <Wordmark className="footer__wordmark" colors={{ 1: COLORS.orange, 5: COLORS.black }} label="Top Tier" />
      <div className="footer__grid">
        <div className="footer__about cut cut--tl">
          <p className="footer__name">Top Tier Websites</p>
          <p>Web design, SEO + AI search, and AI automation for service businesses. Vancouver, British Columbia, Canada.</p>
          <ul className="footer__contact">
            <li>
              <span className="label">Email</span>
              <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
            </li>
            <li>
              <span className="label">Phone</span>
              <a href={STUDIO.phoneHref}>{STUDIO.phoneDisplay}</a>
            </li>
            <li>
              <span className="label">Call</span>
              <a href={bookingHref()}>Book a call</a>
            </li>
          </ul>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} className="footer__cell">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="footer__cols">
          <div>
            <p className="label">Services</p>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href={`#service-${s.id}`}>{s.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">Concept sites</p>
            <ul>
              {WORK.filter((w) => w.live).map((w) => (
                <li key={w.slug}>
                  <a href={`/${w.slug}/`}>{w.name}</a>
                </li>
              ))}
              {WORK.some((w) => !w.live) && <li className="footer__muted">More in the workshop</li>}
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__base">
        <span>© {year} Top Tier Websites</span>
        <span>Designed by Nick. Built by Kevin. Vancouver, BC.</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
