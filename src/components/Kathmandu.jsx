import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { KATHMANDU } from '../content.js'
import { CITY_VIDEO } from '../lib/media.js'
import { isMobile, reducedMotion } from '../lib/scroll.js'
import { releaseMedia, useReleased } from '../lib/release.js'
import './kathmandu.css'

// The city clip is 149 frames at 24fps (6.2 s) played over the whole pin range (about 3000px at 1440x900, ~20px
// per frame), so it needs no hold. Last frame sits at 148/24 s.
const LAST_FRAME_TIME = 148 / 24

const phonePortrait = () => window.matchMedia('(max-width: 767.98px) and (orientation: portrait)').matches

// "Vice City, USA." on the live site: a scroll-scrubbed video pinned behind a block of text that rises over it.
// Pin, fade, mask, gradient and brightness values are the live chunk's (back-of-box).
export default function Kathmandu({ lightRef }) {
  const root = useRef(null)
  const wrap = useRef(null)
  const video = useRef(null)
  const content = useRef(null)
  const [staticMode] = useState(reducedMotion)
  const [portrait] = useState(phonePortrait)
  // Home page load order (lib/release.js): poster with the page's pictures; the file once the Services video
  // has arrived, or as soon as the visitor is within a screen of this section (never in reduced motion).
  const showPoster = useReleased('images')
  const loadVideo = useReleased('city') && !staticMode

  useEffect(() => {
    if (staticMode) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      releaseMedia('city')
      io.disconnect()
    }, { rootMargin: '100% 0px' })
    io.observe(root.current)
    return () => io.disconnect()
  }, [staticMode])

  useEffect(() => {
    const el = video.current
    // A portrait crop that is not ready yet (or fails) falls back to the landscape file.
    const onError = () => {
      if (el.currentSrc !== CITY_VIDEO.landscape && !el.dataset.fallback) {
        el.dataset.fallback = '1'
        el.poster = CITY_VIDEO.poster
        el.src = CITY_VIDEO.landscape
        el.load()
      }
    }
    el.addEventListener('error', onError)
    return () => el.removeEventListener('error', onError)
  }, [])

  useEffect(() => {
    if (staticMode) return
    const light = lightRef.current
    const el = video.current
    const mobile = isMobile()
    const proxy = { t: 0 }
    let wanted = 0
    let seeking = false
    const seek = () => {
      if (seeking || !Number.isFinite(el.duration)) return
      if (Math.abs(el.currentTime - wanted) < 1e-3) return
      seeking = true
      el.currentTime = wanted
    }
    const onSeeked = () => { seeking = false; seek() }
    el.addEventListener('seeked', onSeeked)
    // The file arrives after the intro (lib/release.js): show the frame for where the page already is.
    el.addEventListener('loadedmetadata', seek)
    const follow = gsap.quickTo(proxy, 't', { duration: 0.25, ease: 'none', onUpdate: () => { wanted = proxy.t; seek() } })

    const ctx = gsap.context(() => {
      // Pinned from the section's top until the text reaches the top; the picture drifts 1 -> 1.1 meanwhile.
      gsap.fromTo(el, { scale: 1 }, {
        scale: 1.1,
        scrollTrigger: { scrub: true, pin: wrap.current, pinSpacing: false, trigger: wrap.current, start: 'top top', endTrigger: content.current, end: 'top top' },
      })

      // Frames follow the pin's progress.
      gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none' },
        scrollTrigger: {
          scrub: true, trigger: root.current, start: 'top top', endTrigger: content.current, end: 'top top', invalidateOnRefresh: true,
          onUpdate: ({ progress }) => follow(progress * LAST_FRAME_TIME),
        },
      })

      const enter = gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none' },
        scrollTrigger: { scrub: true, trigger: root.current, start: 'top top', end: mobile ? '+=100%' : '+=150%' },
      })
      enter.fromTo(wrap.current, { autoAlpha: 0 }, { autoAlpha: 1, ease: 'power3.in', duration: 100 }, 0)

      // The picture closes up into a soft-edged shape and fades as the text arrives.
      const leave = gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none', immediateRender: false },
        scrollTrigger: { scrub: true, trigger: content.current, start: mobile ? 'top-=150% bottom' : 'top-=90% bottom', end: 'top top' },
      })
      leave.fromTo(wrap.current,
        { maskImage: `radial-gradient(${mobile ? '250%' : '150%'} 150% at 50% 50%, rgba(0, 0, 0, 1) 100%, rgba(0, 0, 0, 0.5) 150%)` },
        { maskImage: `radial-gradient(${mobile ? '200%' : '100%'} 100% at 50% ${mobile ? '-40%' : '-50%'}, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 0.25) 90%)`, ease: 'power1.out' }, 0)
      leave.to(wrap.current, { autoAlpha: 0, duration: 50 }, 50)

      if (light) {
        gsap.fromTo(light, { opacity: 0 }, {
          opacity: 0.5, immediateRender: false,
          scrollTrigger: { scrub: true, trigger: content.current, start: 'top bottom', end: '+=30%' },
        })
      }

      // Text colour: dim peach-brown to the live gradient, then on to blue-violet.
      const tint = gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none' },
        scrollTrigger: { scrub: true, trigger: content.current, start: 'top bottom', end: 'bottom top' },
      })
      tint.fromTo(content.current,
        { backgroundImage: 'linear-gradient(0deg, #99743d -10%, #ad4556 90%)', filter: 'brightness(0.8)' },
        { backgroundImage: 'linear-gradient(0deg, #FEC497 10%, #E9639B 100%)', filter: 'brightness(1)', duration: 50 }, 0)
      tint.fromTo(content.current,
        { backgroundImage: 'linear-gradient(0deg, #FEC497 10%, #E9639B 100%)' },
        { backgroundImage: 'linear-gradient(0deg, #99C7FE 30%, #D263E9 110%)', duration: 50 }, 50)
    }, root)
    return () => {
      ctx.revert()
      el.removeEventListener('seeked', onSeeked)
      el.removeEventListener('loadedmetadata', seek)
    }
  }, [lightRef, staticMode])

  return (
    <section className={`kt${staticMode ? ' is-static' : ''}`} ref={root} aria-labelledby="kt-title">
      <div className="kt-wrap" ref={wrap} aria-hidden="true">
        <video
          ref={video}
          className="kt-video"
          src={loadVideo ? (portrait ? CITY_VIDEO.portrait : CITY_VIDEO.landscape) : undefined}
          poster={showPoster ? (portrait ? CITY_VIDEO.posterPortrait : CITY_VIDEO.poster) : undefined}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
        />
      </div>
      <div className="kt-content" ref={content}>
        <h2 className="kt-title" id="kt-title">{KATHMANDU.title}</h2>
        <p className="kt-bio whitespace-pre-line">{KATHMANDU.bio}</p>
      </div>
    </section>
  )
}
