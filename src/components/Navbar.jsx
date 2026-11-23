import { LINKS, NAVBAR } from '../content.js'
import './navbar.css'

export default function Navbar() {
  return (
    <nav className="nav" aria-label="Main">
      <a className="nav-logo" href={LINKS.home} aria-label={NAVBAR.homeLabel}>
        <span aria-hidden="true">{NAVBAR.monogram}</span>
      </a>
      <div className="nav-end">
        {/* Hidden until the hero scrolls away (scroll behaviour comes with the animation pass). */}
        <a className="pill nav-pill" href={LINKS.hire} hidden aria-hidden="true" tabIndex={-1}>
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
