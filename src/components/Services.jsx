import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SERVICES } from '../content.js'
import { SERVICES_ART } from '../lib/art.js'
import { SERVICES_VIDEO } from '../lib/media.js'
import { reducedMotion } from '../lib/scroll.js'
import { releaseMedia, useReleased } from '../lib/release.js'
import Card from './Card.jsx'
import './services.css'

// The clip is 34 frames at 24fps (1.42 s): far too short for the scroll distance behind this section (about
// 2300px at 1440x900, 70px per frame), so it plays over the middle of the range and holds its first and last
// frame either side. Last frame sits at 33/24 s.
const LAST_FRAME_TIME = 33 / 24
const PLAY_FROM = 0.15
const PLAY_TO = 0.55

const phonePortrait = () => window.matchMedia('(max-width: 767.98px) and (orientation: portrait)').matches

// Ultimate Edition on the live site: a scroll-scrubbed backdrop pinned behind two cards that scroll up over it.
// Pin, fade, brightness and light handoffs are the live chunk's numbers.
export default function Services({ lightRef }) {
  const root = useRef(null)
  const wrap = useRef(null)
  const video = useRef(null)
  const dim = useRef(null)
  const cards = useRef(null)
  const glow = useRef(null)
  const [staticMode] = useState(reducedMotion)
  const [portrait] = useState(phonePortrait)
  // Home page load order (lib/release.js): poster with the page's pictures, the file once the intro has ended
  // (never in reduced motion, which shows the poster only); the city video follows once this one has arrived.
  const showPoster = useReleased('images')
  const loadVideo = useReleased('videos') && !staticMode

  useEffect(() => {
    const el = video.current
    // A portrait crop that is not ready yet (or fails) falls back to the landscape file.
    const onError = () => {
      if (el.currentSrc !== SERVICES_VIDEO.landscape && !el.dataset.fallback) {
        el.dataset.fallback = '1'
        el.poster = SERVICES_VIDEO.poster
        el.src = SERVICES_VIDEO.landscape
        el.load()
      }
    }
    const onReady = () => releaseMedia('city')
    el.addEventListener('error', onError)
    el.addEventListener('canplaythrough', onReady)
    return () => {
      el.removeEventListener('error', onError)
      el.removeEventListener('canplaythrough', onReady)
    }
  }, [])

  useEffect(() => {
    if (staticMode) return
    const light = lightRef.current
    const el = video.current
    const mobile = window.matchMedia('(max-width: 767.98px)').matches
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
    // Smooths the 34 steps a little so scrolling slowly doesn't feel notched.
    const follow = gsap.quickTo(proxy, 't', { duration: 0.25, ease: 'none', onUpdate: () => { wanted = proxy.t; seek() } })

    const ctx = gsap.context(() => {
      gsap.fromTo([el, dim.current], { scale: 1 }, {
        scale: 1.1,
        scrollTrigger: { scrub: true, pinSpacing: false, pin: wrap.current, trigger: wrap.current, start: 'top top', endTrigger: cards.current, end: 'top top' },
      })

      gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none' },
        scrollTrigger: {
          scrub: true, trigger: wrap.current, start: 'top top+=25%', endTrigger: cards.current, end: 'top top',
          onUpdate: ({ progress }) => {
            const p = gsap.utils.clamp(0, 1, (progress - PLAY_FROM) / (PLAY_TO - PLAY_FROM))
            follow(p * LAST_FRAME_TIME)
          },
        },
      })

      const enter = gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none' },
        scrollTrigger: { scrub: true, trigger: wrap.current, start: 'top top+=25%', end: '+=100%' },
      })
      enter.fromTo(wrap.current, { autoAlpha: 0 }, { autoAlpha: 1, ease: 'power3.in', duration: 100 }, 0)
      // Live animates filter: brightness() on the backdrop; a black layer at 1 - brightness gives the same pixels
      // without re-filtering the full-screen video every frame (too much for phones' GPUs).
      enter.fromTo(dim.current, { opacity: 0.8 }, { opacity: 0, ease: 'power1.in', duration: 61 }, 0)

      const leave = gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none' },
        scrollTrigger: { scrub: true, trigger: cards.current, start: mobile ? 'top bottom-=40%' : 'top bottom-=20%', end: 'top top' },
      })
      leave.to(wrap.current, { opacity: 0, duration: 100 }, 0)
      leave.fromTo(dim.current, { opacity: 0 }, { opacity: 0.8, duration: 20 }, 80)
      leave.to(glow.current, { opacity: 0, duration: 20 }, 80)

      if (light) {
        gsap.fromTo(light, { opacity: 0 }, {
          opacity: 0.5, immediateRender: false,
          scrollTrigger: { scrub: true, trigger: cards.current, start: 'top bottom+=25%', end: 'top bottom' },
        })
        gsap.to(light, {
          opacity: 0, immediateRender: false,
          scrollTrigger: { scrub: true, trigger: cards.current, start: 'bottom center-=40%', end: '+=20%' },
        })
      }
    }, root)
    return () => {
      ctx.revert()
      el.removeEventListener('seeked', onSeeked)
      el.removeEventListener('loadedmetadata', seek)
    }
  }, [lightRef, staticMode])

  const [rescue, builds] = SERVICES.cards
  return (
    <section className={`svc${staticMode ? ' is-static' : ''}`} ref={root} aria-label="Services">
      <div className="svc-wrap" ref={wrap} aria-hidden="true">
        <video
          ref={video}
          className="svc-video"
          src={loadVideo ? (portrait ? SERVICES_VIDEO.portrait : SERVICES_VIDEO.landscape) : undefined}
          poster={showPoster ? (portrait ? SERVICES_VIDEO.posterPortrait : SERVICES_VIDEO.poster) : undefined}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
        />
        <div className="svc-dim" ref={dim} />
      </div>
      <div className="svc-cards" ref={cards}>
        <div className="svc-glow" ref={glow} aria-hidden="true" />
        <Card
          kind="tall" side="right" bg="#4b2f54" pill="#ffd4a8" eyebrowColor="#ffd4a8"
          title={rescue.title} text={rescue.text} 
          // button={rescue.button}
          art={SERVICES_ART.tall} href={rescue.link}
        />
        <Card
          kind="wide" side="right" bg="#243152" pill="#e6ffa3" eyebrowColor="#b8f0ea"
          eyebrow={builds.eyebrow} title={builds.title.replace('Full-Stack ', 'Full-Stack ')} text={builds.text}
           button={builds.button}
          art={SERVICES_ART.short} mobilePosition="46% 0%" href={builds.link} className="card--end"
        />
      </div>
    </section>
  )
}
