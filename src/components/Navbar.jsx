import { LINKS, NAVBAR } from '../content.js'
import './navbar.css'

// homeHref: where the monogram goes ('#top' on the home page, '/' elsewhere). showPill: the "Hire Me" pill is
// visible from the start (pages without the hero, whose exit fades it in).
export default function Navbar({ ref, homeHref = LINKS.home, showPill = false }) {
  return (
    <nav className={`nav${showPill ? ' nav--pill' : ''}`} aria-label="Main" ref={ref}>
      <a className="nav-logo" href={homeHref} aria-label={NAVBAR.homeLabel}>
        <span aria-hidden="true">{NAVBAR.monogram}</span>
      </a>
      <div className="nav-end">
        {/* Faded in by Hero.jsx once the hero scrolls away (visibility:hidden keeps it out of the tab order until then). */}
        <a className="pill nav-pill" href={LINKS.hire}>
          {NAVBAR.pill}
        </a>
        <button className="nav-menu" type="button" aria-label={NAVBAR.menuLabel}>
          <span className="nav-bars" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>
    </nav>
  )
}
