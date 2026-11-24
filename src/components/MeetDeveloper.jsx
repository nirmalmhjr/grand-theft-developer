import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { MEET } from '../content.js'
import { MEET_ART } from '../lib/art.js'
import { reducedMotion } from '../lib/scroll.js'
import Card, { PlayIcon } from './Card.jsx'
import './meet.css'

const PROJECT_BG = ['#21254c', '#31223e', '#4b2f54']
const PROJECT_EYEBROW = ['#e5ddff', '#cae9f7', '#fbd9e0']

// Live "title size" by title length (project row on wide screens): <=13 chars biggest, then 23, 30, 40.
const titleSize = (t) => (t.length > 40 ? 5 : t.length > 30 ? 4 : t.length > 23 ? 3 : t.length > 13 ? 2 : 1)

// Scene pinned behind the hero's exit: art scales 1.2 -> 1 and the text block 1.05 -> .9 while the featured
// card and project cards scroll up over it. Numbers are the live Launch Trailer chunk's.
export default function MeetDeveloper({ lightRef }) {
  const root = useRef(null)
  const scene = useRef(null)
  const bg = useRef(null)
  const art = useRef(null)
  const content = useRef(null)
  const text = useRef(null)
  const play = useRef(null)
  const cards = useRef(null)
  const [staticMode] = useState(reducedMotion)
  const row = useRef(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(3)

  // Below 1280px the three project cards are a swipeable row (2 per view from 768px, 1 on phones) with a dot pager.
  useEffect(() => {
    const el = row.current
    const count = () => (window.matchMedia('(min-width: 768px)').matches ? 2 : 3)
    const sync = () => {
      const n = count()
      setPages(n)
      const max = el.scrollWidth - el.clientWidth
      setPage(max > 0 ? Math.round((el.scrollLeft / max) * (n - 1)) : 0)
    }
    sync()
    el.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => { el.removeEventListener('scroll', sync); window.removeEventListener('resize', sync) }
  }, [])
  const goTo = (i) => {
    const el = row.current
    el.scrollTo({ left: (el.scrollWidth - el.clientWidth) * (i / (pages - 1)), behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    if (staticMode) return
    const light = lightRef.current
    const ctx = gsap.context(() => {
      const pin = gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none' },
        scrollTrigger: { scrub: true, pinSpacing: false, pin: true, trigger: scene.current, start: 'top top', endTrigger: cards.current, end: 'top top' },
      })
      pin.fromTo(art.current, { scale: 1.2 }, { scale: 1 }, 0)
      pin.fromTo(content.current, { scale: 1.05 }, { scale: 0.9 }, 0)

      const enter = gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none' },
        scrollTrigger: { scrub: true, trigger: scene.current, start: 'top top', end: '+=100%' },
      })
      enter.fromTo(bg.current, { autoAlpha: 0 }, { autoAlpha: 1, ease: 'power3.in' }, 0)
      enter.fromTo(bg.current, { filter: 'brightness(0.2)' }, { filter: 'brightness(1)', ease: 'power1.in', duration: 61 }, 0)
      enter.fromTo(play.current, { opacity: 0, pointerEvents: 'none' }, { opacity: 1, pointerEvents: 'all', duration: 40, ease: 'sine.in' }, 70)
      enter.fromTo(text.current, { autoAlpha: 0 }, { autoAlpha: 1, ease: 'power3.in', duration: 70 }, 30)
      if (light) enter.fromTo(light, { opacity: 0.5 }, { opacity: 0, duration: 61, immediateRender: false }, 0)

      const leave = gsap.timeline({
        paused: true, defaults: { duration: 100, ease: 'none' },
        scrollTrigger: { scrub: true, trigger: cards.current, start: 'top bottom', end: 'top top' },
      })
      leave.to(play.current, { opacity: 0, pointerEvents: 'none', duration: 60, ease: 'sine.out' }, 10)
      leave.to(bg.current, { autoAlpha: 0, duration: 80 }, 0)
      leave.to(text.current, { opacity: 0 }, 0)

      // Cursor light: back when the cards arrive, gone again as they leave.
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
    return () => ctx.revert()
  }, [lightRef, staticMode])

  const { scene: s, featured, projects } = MEET

  return (
    <section className={`mtd${staticMode ? ' is-static' : ''}`} ref={root} aria-labelledby="mtd-title">
      <div className="mtd-scene" ref={scene}>
        <div className="mtd-bg" ref={bg} style={{ '--scene': `url(${MEET_ART.scene})` }}>
          <picture ref={art}>
            <img src={MEET_ART.scene} alt="" width="1672" height="858" draggable="false" />
          </picture>
        </div>
        <div className="mtd-content" ref={content}>
          <div className="mtd-text" ref={text}>
            <p className="mtd-eyebrow">{s.eyebrow}</p>
            <h2 className="mtd-title" id="mtd-title">{s.title}</h2>
          </div>
          <a className="mtd-play" href={featured.link} ref={play} aria-label={`${s.playLabel}: ${s.title}`}>
            <PlayIcon />
          </a>
        </div>
      </div>

      <div className="mtd-cards" ref={cards}>
        <Card
          kind="featured" side="left" bg="#252644" pill="#fdfbff" eyebrowColor="#f1eaff"
          eyebrow={featured.eyebrow} title={featured.title} button={featured.button} icon="play"
          art={MEET_ART.featured} href={featured.link}
        />
        <div className="mtd-row-wrap" ref={row}>
          <ul className="mtd-row">
            {projects.map((p, i) => (
              <li className="mtd-col" key={p.title}>
                <Card
                  kind="project" bg={PROJECT_BG[i]} eyebrowColor={PROJECT_EYEBROW[i]}
                  eyebrow={p.eyebrow} title={p.title} titleSize={titleSize(p.title)} play
                  art={MEET_ART.projects[i]} href={p.link}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="mtd-pager" role="group" aria-label="Projects">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`mtd-dot${i === page ? ' is-active' : ''}`}
              aria-label={`Show projects ${i + 1} of ${pages}`}
              aria-current={i === page}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
