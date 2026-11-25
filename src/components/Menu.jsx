import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { NAVBAR } from '../content.js'
import { lockScroll, reducedMotion, scrollAfterMenu } from '../lib/scroll.js'
import './menu.css'

const here = () => location.pathname.replace(/\/?$/, '/')

// The menu (our own design; the live site's full-page menu is not used, user request): a side sheet that slides
// in from the right over a dimmed page, links easing in one by one. Clicking the dimmed part, Esc or any link
// closes it; focus stays inside while it is open and returns to the menu icon after. The page stops scrolling.
export default function Menu({ open, onClose, onPhase }) {
  const root = useRef(null)
  const tl = useRef(null)
  const { menu } = NAVBAR
  const current = typeof location === 'undefined' ? '' : here()

  // Opening and closing are separate timelines built from where things are now, so a click mid-way turns the
  // sheet around smoothly. Closing is not the opening reversed: reversed expo.out holds the sheet still and then
  // snaps it away, after the icon and pill have already changed. Here the sheet starts moving at once, the icon
  // morphs back over the same time (CSS, 0.45 s) and the pill fades in as the sheet clears (nav--closing).
  useLayoutEffect(() => {
    const q = gsap.utils.selector(root)
    gsap.set(root.current, { autoAlpha: 0 })
    gsap.set(q('.menu-backdrop'), { opacity: 0 })
    gsap.set(q('.menu-sheet'), { xPercent: 100 })
    return () => tl.current?.kill()
  }, [])

  const was = useRef(false) // only act on a real change (also skips StrictMode's repeated mount effect)
  useEffect(() => {
    if (open === was.current) return
    was.current = open
    const q = gsap.utils.selector(root)
    const backdrop = q('.menu-backdrop'), sheet = q('.menu-sheet'), links = q('.menu-links li')
    tl.current?.kill()
    if (open) {
      lockScroll(true)
      onPhase?.('open')
      gsap.set(root.current, { autoAlpha: 1 }) // visible now, so focus can move in
      if (reducedMotion()) gsap.set([backdrop, sheet, links], { opacity: 1, xPercent: 0, x: 0 })
      else {
        tl.current = gsap.timeline()
          .to(backdrop, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 0)
          .to(sheet, { xPercent: 0, duration: 0.7, ease: 'expo.out' }, 0)
          .fromTo(links, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.05 }, 0.15)
      }
      root.current.querySelector('.menu-link')?.focus({ preventScroll: true })
    } else {
      lockScroll(false)
      const done = () => {
        gsap.set(root.current, { autoAlpha: 0 })
        onPhase?.('closed')
      }
      if (reducedMotion()) {
        gsap.set(backdrop, { opacity: 0 })
        gsap.set(sheet, { xPercent: 100 })
        done()
      } else {
        onPhase?.('closing')
        tl.current = gsap.timeline({ onComplete: done })
          .to(links, { opacity: 0, x: 30, duration: 0.25, ease: 'power2.in' }, 0)
          .to(sheet, { xPercent: 100, duration: 0.55, ease: 'power3.inOut' }, 0)
          .to(backdrop, { opacity: 0, duration: 0.55, ease: 'power2.inOut' }, 0)
      }
    }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  // Esc closes; Tab cycles through the menu icon and the links.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        document.getElementById('menu-button')?.focus()
      } else if (e.key === 'Tab') {
        const items = [document.getElementById('menu-button'), ...root.current.querySelectorAll('.menu-link')]
        const i = items.indexOf(document.activeElement)
        const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i === items.length - 1 ? 0 : i + 1)
        e.preventDefault()
        items[next].focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  // In-page targets (#contact, or the page we are on) scroll after the menu has let go of the page.
  const go = (e, l) => {
    const hash = l.link.startsWith('#') ? l.link.slice(1) : null
    if (!hash && l.page !== current) return onClose()
    e.preventDefault()
    onClose()
    scrollAfterMenu(hash ? document.getElementById(hash) : document.body)
  }

  return (
    <div className="menu" id="site-menu" ref={root} inert={!open}>
      <div className="menu-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="menu-sheet" role="dialog" aria-modal="true" aria-label={menu.label}>
        <span className="menu-sheen" aria-hidden="true" />
        <nav aria-label={menu.label}>
          <p className="menu-label">{menu.label}</p>
          <ol className="menu-links">
            {menu.links.map((l, i) => (
              <li key={l.label}>
                <a className="menu-link" href={l.link} onClick={(e) => go(e, l)} aria-current={l.page === current ? 'page' : undefined}>
                  <span className="menu-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="menu-word">{l.label}</span>
                  <span className="menu-text">{l.text}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  )
}
