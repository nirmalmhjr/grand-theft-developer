import { useEffect } from 'react'
import gsap from 'gsap'
import './background.css'

// Fixed page background: base colour, an overlay the intro fades out, and the cursor light that follows the pointer.
// Pointer behaviour is the live site's: follows with a 0.4s linear lag; brightens to full over links and buttons.
export default function Background({ lightRef, overlayRef }) {
  useEffect(() => {
    const light = lightRef.current
    if (!light || !window.matchMedia('(pointer: fine)').matches) return
    gsap.set(light, { xPercent: -50, yPercent: -50 })
    const qx = gsap.quickTo(light, 'x', { duration: 0.4, ease: 'none' })
    const qy = gsap.quickTo(light, 'y', { duration: 0.4, ease: 'none' })
    const move = (e) => { qx(e.clientX); qy(e.clientY) }
    window.addEventListener('pointermove', move, { passive: true })
    const over = (e) => { if (e.target.closest?.('button, a')) gsap.to(light, { opacity: 1, duration: 0.5, ease: 'sine.inOut', overwrite: 'auto' }) }
    const out = (e) => { if (e.target.closest?.('button, a')) gsap.to(light, { opacity: 0.5, duration: 0.5, ease: 'sine.inOut', overwrite: 'auto' }) }
    document.addEventListener('mouseover', over, { passive: true })
    document.addEventListener('mouseout', out, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
    }
  }, [lightRef])

  return (
    <>
      <div className="bg-light" ref={lightRef} aria-hidden="true" />
      <div className="bg-base" aria-hidden="true" />
      <div className="bg-overlay" ref={overlayRef} aria-hidden="true" />
    </>
  )
}
