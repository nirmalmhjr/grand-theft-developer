import { useEffect, useRef } from 'react'
import './loader.css'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Full-screen loader: our wordmark, sheen sweeping across it. When `ready` (fonts and images loaded) it calls
// onFadeout (the hero intro starts behind it) and fades the logo (1s) and the overlay. Logo timing and easing are
// the live site's; see the two deviations below.
export default function Loader({ ready, onFadeout, onDone }) {
  const overlay = useRef(null)
  const logo = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    if (!ready || started.current) return
    started.current = true
    ;(async () => {
      if (reducedMotion()) {
        onFadeout()
        onDone()
        return
      }
      // Deviation from the live loader, which lets the current sweep finish first (up to 2.15 s more on a fast
      // load): it fades as soon as the hero is ready, with the sheen held where it is.
      const anims = logo.current.getAnimations({ subtree: true })
      anims.forEach((a) => a.pause())
      onFadeout()
      // Deviation from the live loader (logo 1 s, then overlay 1.3 s): the overlay starts clearing while the logo
      // is still fading, so the pieces flying in are visible instead of hidden behind it.
      const fadeLogo = logo.current.animate([{ opacity: 0 }], { fill: 'forwards', easing: 'cubic-bezier(0.2, 0, 0.8, 1)', duration: 1000, iterations: 1 })
      const fadeOverlay = overlay.current.animate([{ opacity: 1 }, { opacity: 0 }], { fill: 'forwards', easing: 'cubic-bezier(0.25, 0, 0.5, 1)', duration: 900, delay: 400, iterations: 1 })
      await Promise.all([fadeLogo.finished, fadeOverlay.finished])
      onDone()
    })()
  }, [ready, onFadeout, onDone])

  return (
    <div className="loader" ref={overlay} role="status" data-testid="loader">
      <span className="sr-only">Loading</span>
      <div className="loader-logo" ref={logo} aria-hidden="true">
        <div className="loader-glow" />
        <div className="loader-mark" />
      </div>
    </div>
  )
}
