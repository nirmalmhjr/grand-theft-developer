import { useEffect, useImperativeHandle, useRef } from 'react'
import gsap from 'gsap'
import { HERO, LINKS } from '../content.js'
import { SQUARE_ART_QUERY, artSet, heroUrl } from '../lib/heroAssets.js'
import { createIntro } from '../lib/intro.js'
import { ScrollTrigger, isMobile } from '../lib/scroll.js'
import './hero.css'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// props: ref (exposes play({ images, set })), navRef, lightRef, overlayRef, onIntroDone, introDone (scroll effects start once true)
export default function Hero({ ref, navRef, lightRef, overlayRef, onIntroDone, introDone }) {
  const stack = useRef(null)
  const box = useRef(null)
  const canvas = useRef(null)
  const posterPic = useRef(null)
  const logoPic = useRef(null)
  const info = useRef(null)
  const button = useRef(null)
  const tagline = useRef(null)
  const tags = useRef(null)
  const fan = useRef(null)
  const intro = useRef(null)
  const root = useRef(null)

  const [line1, line2] = HERO.tagline

  useImperativeHandle(ref, () => ({
    play({ images, set }) {
      const els = {
        canvas: canvas.current, box: box.current, content: stack.current, footer: info.current,
        buttons: [button.current], ui: [tagline.current, tags.current, fan.current],
        nav: navRef.current, light: lightRef.current, overlay: overlayRef.current,
        poster: [posterPic.current, logoPic.current],
      }
      const done = () => onIntroDone?.()
      if (reducedMotion() || !images) {
        // Static, readable end state (reduced motion, or the assets never loaded): no canvas, no motion.
        gsap.set([posterPic.current, logoPic.current], { autoAlpha: 1 })
        gsap.set(canvas.current, { opacity: 0, display: 'none' })
        gsap.set(lightRef.current, { opacity: 0.5 })
        gsap.set(overlayRef.current, { background: 'transparent' })
        done()
        return
      }
      intro.current = createIntro({ els, images, onDone: done })
      intro.current.set = set
      intro.current.play()
      if (import.meta.env.DEV) window.__intro = intro.current
    },
    // Jump to the intro's last frame (the visitor tried to scroll): same end state, no motion left to wait for.
    skip() {
      const i = intro.current
      if (i && i.timeline.progress() < 1) i.finish()
    },
  }))

  // Resize or rotation mid-intro: jump to the finished state (as the live site does).
  useEffect(() => {
    const onResize = () => {
      const i = intro.current
      if (!i) return
      if (i.timeline.progress() < 1 || i.set !== artSet()) i.finish()
      else i.remeasure()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Scroll: the hero pins for one screen while it shrinks and fades (live hero chunk, `exit` timeline), and the
  // navbar pill fades in once the poster box has scrolled 40% of a screen past the top.
  useEffect(() => {
    if (!introDone) return
    const reduced = reducedMotion()
    const pill = navRef.current?.querySelector('.nav-pill')
    const ctx = gsap.context(() => {
      if (pill) {
        if (reduced) {
          ScrollTrigger.create({
            trigger: box.current, start: 'top top-=40%',
            onEnter: () => gsap.set(pill, { autoAlpha: 1 }),
            onLeaveBack: () => gsap.set(pill, { autoAlpha: 0 }),
          })
        } else {
          gsap.fromTo(pill, { autoAlpha: 0 }, {
            autoAlpha: 1, duration: 0.3, ease: 'power2.inOut',
            scrollTrigger: { trigger: box.current, start: 'top top-=40%', toggleActions: 'play none none reverse' },
          })
        }
      }
      if (reduced) return
      const exit = gsap.timeline({
        paused: true,
        defaults: { duration: 100, ease: 'none' },
        scrollTrigger: { trigger: root.current, pin: true, pinSpacing: false, start: 'top top', end: 'bottom top', scrub: true },
      })
      exit.fromTo(root.current, { scale: 1 }, { scale: isMobile() ? 0.85 : 0.9 }, 0)
      exit.fromTo([info.current, fan.current, posterPic.current], { autoAlpha: 1 }, { autoAlpha: 0, duration: 70, ease: 'power3.out' }, 50)
      exit.fromTo(root.current, { pointerEvents: 'auto' }, { pointerEvents: 'none', duration: 0 }, 50)
      exit.fromTo(logoPic.current, { autoAlpha: 1 }, { autoAlpha: 0, duration: 130, ease: 'power3.out' }, 50)
    })
    return () => ctx.revert()
  }, [introDone, navRef])

  // Button: slow glow pulse; hover/focus swaps to the static glow, dims the collage and squeezes the cursor light.
  useEffect(() => {
    const el = button.current
    if (!el || reducedMotion()) return
    const pulse = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 1.75, ease: 'sine.inOut' } })
    pulse.fromTo(el,
      { boxShadow: '0 2px 50px 0 rgba(255, 178, 198, .15)', color: '#2D2B4F', background: '#ffb0c4' },
      { boxShadow: '0 2px 75px 0 hsla(344, 100%, 85%, 0.45)', color: '#693C56', background: '#FED6E3' }, 0)
    const dim = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: 'sine.inOut' } })
    dim.to(posterPic.current, { opacity: 0.6 }, 0)
    const squeeze = gsap.timeline({ paused: true, defaults: { duration: 0.4, ease: 'sine.inOut' } })
    if (lightRef.current) squeeze.fromTo(lightRef.current, { scaleX: 1, scaleY: 1, filter: 'brightness(1)' }, { scaleX: 0.6, scaleY: 0.4, filter: 'brightness(1.3)' }, 0)
    const enter = () => { pulse.revert(); dim.play() }
    const leave = () => { pulse.restart(); dim.reverse(); squeeze.reverse() }
    const down = () => { pulse.revert(); squeeze.play() }
    const up = () => { pulse.restart(); squeeze.reverse() }
    const evs = [['focusin', enter], ['mouseenter', enter], ['mousedown', down], ['focusout', leave], ['mouseleave', leave], ['mouseup', up]]
    evs.forEach(([e, f]) => el.addEventListener(e, f))
    return () => {
      evs.forEach(([e, f]) => el.removeEventListener(e, f))
      pulse.kill(); dim.kill(); squeeze.kill()
    }
  }, [lightRef])

  return (
    <header className="hero" id="top" ref={root}>
      <div className="hero-stack" ref={stack}>
        <h1 className="sr-only">{HERO.title}</h1>

        <div className="hero-poster" ref={box}>
          <canvas className="hero-canvas" ref={canvas} aria-hidden="true" />
          <picture ref={posterPic}>
            <source media={SQUARE_ART_QUERY} srcSet={heroUrl('mobile', 'poster')} />
            <img src={heroUrl('desktop', 'poster')} alt="" width="2560" height="1440" draggable="false" />
          </picture>
          <picture ref={logoPic}>
            <source media={SQUARE_ART_QUERY} srcSet={heroUrl('mobile', 'poster-logo')} />
            <img src={heroUrl('desktop', 'poster-logo')} alt="" width="2560" height="1440" draggable="false" />
          </picture>
        </div>

        <div className="hero-info" ref={info}>
          <div className="hero-row">
            <div className="hero-tagline" ref={tagline}>
              <p className="hero-line1">{line1}</p>
              <p className="hero-line2">{line2}</p>
            </div>
            <a className="pill hero-button" href={LINKS.hire} ref={button}>
              {HERO.button}
            </a>
            <ul className="hero-tags" aria-label="Tech" ref={tags}>
              {HERO.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="hero-fan" ref={fan}>{HERO.disclaimer}</p>
    </header>
  )
}
