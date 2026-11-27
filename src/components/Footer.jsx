import { FOOTER } from '../content.js'
import { FOOTER_LOGO } from '../lib/art.js'
import { useReleased } from '../lib/release.js'
import './footer.css'

// Simple one-colour glyphs on a 24 grid (drawn for this page, not the brands' own marks).
const ICONS = {
  GitHub: <path d="M9 7 3.5 12 9 17M15 7l5.5 5L15 17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />,
  LinkedIn: (
    <>
      <circle cx="6" cy="6.5" r="1.8" fill="currentColor" />
      <path d="M4.5 10h3v9.500h-3zM10 10h2.800v1.400c.6-1 1.700-1.700 3.200-1.700 2.700 0 3.600 1.700 3.600 4.200v5.600h-3v-5c0-1.200-.4-2-1.500-2-1.200 0-2.100.9-2.100 2.2v4.800H10z" fill="currentColor" />
    </>
  ),
  Email: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m4.5 7.5 7.5 6 7.5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
}

// Our own rating badge (a "D" in a box), drawn here: nothing from a real rating board.
function Badge() {
  return (
    <svg className="ft-badge-img" viewBox="0 0 48 72" width="48" height="72" aria-hidden="true">
      <rect x=".5" y=".5" width="47" height="71" fill="#fff" stroke="#000" />
      <rect x="3" y="3" width="42" height="9" fill="#000" />
      <text x="24" y="10" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff" fontFamily="Outfit, sans-serif">DEVELOPER</text>
      <text x="24" y="53" textAnchor="middle" fontSize="40" fontWeight="900" fill="#000" fontFamily="Barlow Condensed, Outfit, sans-serif">D</text>
      <rect x="3" y="60" width="42" height="9" fill="#000" />
      <text x="24" y="67" textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff" fontFamily="Outfit, sans-serif">CODE 17+</text>
    </svg>
  )
}

export default function Footer() {
  const { pill, badge } = FOOTER
  // Home page: lazy until the scroll videos have arrived, then loaded outright (lib/release.js).
  const loading = useReleased('city') ? 'eager' : 'lazy'
  return (
    <footer className="ft">
      <div className="ft-body">
        {/* Top row (768+): logo and tagline on the left, links and socials on the right, on the page gutter. */}
        <div className="ft-top">
          <div className="ft-brand">
            <a className="ft-logo" href="#top" aria-label={`${FOOTER.logoLabel}, back to top`}>
              <img src={FOOTER_LOGO} alt="" width="807" height="540" loading={loading} decoding="async" draggable="false" />
            </a>
            <p className="ft-tagline">{FOOTER.tagline}</p>
          </div>
        {/* <a className="ft-pill" href={pill.link}>
          <strong className="ft-pill-title">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7 3.5 12 9 17M15 7l5.5 5L15 17M13.5 5 10.5 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {pill.title}
          </strong>
          <span className="ft-pill-text">{pill.text}</span>
        </a> */}
        <nav className="ft-nav" aria-label="Footer">
          <ul className="ft-links">
            {FOOTER.links.map((l) => <li key={l.label}><a href={l.link}>{l.label}</a></li>)}
          </ul>
          <ul className="ft-social">
            {FOOTER.socials.map((s) => (
              <li key={s.label}>
                <a href={s.link} aria-label={s.label} {...(s.link.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[s.label]}</svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        </div>
        {/* <a className="ft-badge" href={badge.link}>
          <Badge />
          <span className="ft-badge-text">
            <span>{badge.title}</span>
            <hr />
            <span>{badge.text}</span>
          </span>
        </a> */}
        <p className="ft-legal">
          <span>{FOOTER.copyright}</span> <span>{FOOTER.disclaimer}</span>
        </p>
      </div>
    </footer>
  )
}
