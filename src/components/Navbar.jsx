import { useState } from 'react'
import { LINKS, NAVBAR } from '../content.js'
import Menu from './Menu.jsx'
import { scrollAfterMenu } from '../lib/scroll.js'
import './navbar.css'

// homeHref: where the monogram goes ('#top' on the home page, '/' elsewhere). showPill: the "Hire Me" pill is
// visible from the start (pages without the hero, whose exit fades it in). The menu icon opens the menu panel
// (Menu.jsx) and turns into a close icon while it is open.
export default function Navbar({ ref, homeHref = LINKS.home, showPill = false }) {
  const [open, setOpen] = useState(false)
  const [phase, setPhase] = useState('closed') // 'open' | 'closing' | 'closed' (set by Menu); closing from the click, not a render later
  return (
    <>
      <nav className={`nav${showPill ? ' nav--pill' : ''}${open ? ' nav--open' : ''}${!open && phase !== 'closed' ? ' nav--closing' : ''}`} aria-label="Main" ref={ref}>
        <a className="nav-logo" href={homeHref} aria-label={NAVBAR.homeLabel}>
          <span aria-hidden="true">{NAVBAR.monogram}</span>
        </a>
        <div className="nav-end">
          {/* Faded in by Hero.jsx once the hero scrolls away (visibility:hidden keeps it out of the tab order until then). */}
          <a
            className="pill nav-pill" href={LINKS.hire}
            onClick={(e) => {
              if (!open) return
              e.preventDefault()
              setOpen(false)
              scrollAfterMenu(document.getElementById(LINKS.hire.slice(1)))
            }}
          >
            {NAVBAR.pill}
          </a>
          <button
            className="nav-menu" type="button" id="menu-button"
            aria-label={open ? NAVBAR.closeLabel : NAVBAR.menuLabel} aria-expanded={open} aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="nav-bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>
      <Menu open={open} onClose={() => setOpen(false)} onPhase={setPhase} />
    </>
  )
}
