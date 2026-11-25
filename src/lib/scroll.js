import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export { ScrollTrigger }
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
// Live "mobile" breakpoint (phones): below 768px.
export const isMobile = () => window.matchMedia('(max-width: 767.98px)').matches

let lenis = null

// Smooth scrolling, as the live site sets it up (ScrollProvider chunk): Lenis only when the device is not
// touch-driven; lerp .07 and wheel multiplier 1.2 for a trackpad, .09 and 2 once a mouse wheel is detected
// (the first wheel event with |deltaY| >= 60); Lenis scroll events feed ScrollTrigger; driven by gsap's ticker.
export function startSmoothScroll() {
  if (lenis || reducedMotion() || ScrollTrigger.isTouch === 1) return
  // `anchors`: in-page links ("Hire Me" -> #contact) glide instead of jumping.
  lenis = new Lenis({ lerp: 0.07, wheelMultiplier: 1.2, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis?.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  window.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) >= 60 && lenis) {
      lenis.options.lerp = 0.09
      lenis.options.wheelMultiplier = 2
    }
  }, { passive: true, once: true })
  lenis.__tick = tick
}

export function stopSmoothScroll() {
  if (!lenis) return
  gsap.ticker.remove(lenis.__tick)
  lenis.destroy()
  lenis = null
}

// Scrolls to an element (in-page links): through Lenis when it runs, so the glide matches the wheel; `offset`
// leaves room for the fixed navbar.
export function scrollToElement(el, offset = 0) {
  if (lenis) lenis.scrollTo(el, { offset: -offset })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: reducedMotion() ? 'auto' : 'smooth' })
}
