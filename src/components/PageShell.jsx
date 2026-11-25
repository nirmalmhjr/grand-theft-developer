import { useEffect, useRef } from 'react'
import { LINKS } from '../content.js'
import { ScrollTrigger, scrollToElement, startSmoothScroll, stopSmoothScroll } from '../lib/scroll.js'
import Background from './Background.jsx'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Contact from './Contact.jsx'

export const NAV_ROOM = 120 // px left above a section when an in-page link scrolls to it

// The frame of every page besides the home page (/projects/, /about/, /blog/): the home page's background
// and cursor light, navbar with its "Hire Me" pill showing, smooth scrolling, the contact block and footer.
export default function PageShell({ className = '', mainClass = '', children, contact = true }) {
  const lightRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    startSmoothScroll()
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    // Arriving with a section hash (#learning-builds, #contact): land below the navbar.
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))
    if (target) requestAnimationFrame(() => scrollToElement(target, NAV_ROOM))
    return () => {
      window.removeEventListener('load', refresh)
      stopSmoothScroll()
    }
  }, [])

  return (
    <div className={`page ${className}`} id="top">
      <Background lightRef={lightRef} overlayRef={overlayRef} />
      <Navbar homeHref={LINKS.homePage} showPill />
      <main className={mainClass}>
        {children}
        {contact && <Contact className="ct--page" />}
      </main>
      <Footer />
    </div>
  )
}
