import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { LINKS, PROJECTS } from '../content.js'
import { HIGHLIGHT_ART, projectArt } from '../lib/art.js'
import { ScrollTrigger, reducedMotion, scrollToElement, startSmoothScroll, stopSmoothScroll } from '../lib/scroll.js'
import Background from '../components/Background.jsx'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Card, { useCardMotion } from '../components/Card.jsx'
import './projects.css'

const ARROW = 'M4 12h14m0 0-5-5m5 5-5 5'
const EXTERNAL = 'M7 17 17 7m0 0H8.5M17 7v8.5'
const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

// Card colours, cycled (the home page's project row palette plus two from the wide cards).
const TONES = [
  { bg: '#21254c', eyebrow: '#e5ddff' },
  { bg: '#31223e', eyebrow: '#cae9f7' },
  { bg: '#4b2f54', eyebrow: '#fbd9e0' },
  { bg: '#231a4a', eyebrow: '#cbb8ff' },
  { bg: '#1b3b3d', eyebrow: '#b8f0ea' },
  { bg: '#3a2350', eyebrow: '#ffd4a8' },
]
const tone = (i) => TONES[i % TONES.length]
const NAV_ROOM = 120 // px left above a section when a chip scrolls to it

// Fades and lifts the element's direct children in, one after another, when it scrolls into view.
function useReveal(ref, { immediate = false } = {}) {
  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.children, {
        y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.08, delay: immediate ? 0.15 : 0,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [ref, immediate])
}

function SectionHead({ id, section, count }) {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <div className="pj-sec-head" ref={ref}>
      <p className="pj-sec-eyebrow">{section.eyebrow}{count != null && <span> · {count}</span>}</p>
      <h2 className="pj-sec-title" id={`${id}-title`}>{section.title}</h2>
      <p className="pj-sec-text">{section.text}</p>
    </div>
  )
}

// Wide card for a featured client project: a browser window with the full-page screenshot (scrolls on hover)
// beside the text, my contribution as meters that fill when they come into view.
function FeatureCard({ project, reverse, colors }) {
  const root = useRef(null)
  const meters = useRef(null)
  useCardMotion(root)
  useEffect(() => {
    if (reducedMotion() || !meters.current) return
    const ctx = gsap.context(() => {
      gsap.from('.pj-meter-fill', {
        scaleX: 0, duration: 1.4, ease: 'power3.out', stagger: 0.15,
        scrollTrigger: { trigger: meters.current, start: 'top 90%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <a
      className={`pj-feature card--shot${reverse ? ' pj-feature--reverse' : ''}`}
      href={project.link} target="_blank" rel="noopener noreferrer" ref={root}
      style={{ '--card-bg': colors.bg, '--eyebrow': colors.eyebrow }}
    >
      <span className="pj-window" aria-hidden="true">
        <span className="pj-window-bar">
          <span className="pj-window-lights"><i /><i /><i /></span>
          <span className="pj-window-url">{project.url}</span>
        </span>
        <span className="pj-window-shot">
          <img src={projectArt(project.art).desktop} alt="" loading="lazy" draggable="false" />
          <span className="card-hint">{PROJECTS.shotHint} <span>↓</span></span>
        </span>
      </span>
      <span className="pj-feature-text">
        <span className="pj-badges">
          <span className="pj-badge-featured">★ {PROJECTS.featuredLabel}</span>
          <span className="card-status" data-status={project.status}>{project.status}</span>
        </span>
        <span className="card-eyebrow">{project.eyebrow}</span>
        <span className="card-title">{project.title}</span>
        <span className="card-body">{project.text}</span>
        {project.contribution && (
          <span className="pj-meters" ref={meters}>
            <span className="pj-meters-label">{PROJECTS.contributionLabel}</span>
            {project.contribution.map((c) => (
              <span className="pj-meter" key={c.label}>
                <span className="pj-meter-row"><span>{c.label}</span><b>{c.display}</b></span>
                <span className="pj-meter-track" role="meter" aria-label={c.label} aria-valuemin="0" aria-valuemax="100" aria-valuenow={c.value} aria-valuetext={c.display}>
                  <span className="pj-meter-fill" style={{ width: `${c.value}%` }} />
                </span>
              </span>
            ))}
          </span>
        )}
        <span className="card-tech">{project.tech.map((t) => <span key={t}>{t}</span>)}</span>
        <span className="card-btn">{project.button}<Icon d={EXTERNAL} /></span>
        <span className="sr-only"> (opens in a new tab)</span>
      </span>
    </a>
  )
}

function Header() {
  const ref = useRef(null)
  useReveal(ref, { immediate: true })
  const { page, work, learning, steps } = PROJECTS
  const chips = [
    { ...work, count: work.items.length },
    { ...learning, count: learning.items.length },
    { ...steps, count: steps.items.reduce((n, s) => n + s.builds.length, 0) },
  ]
  const jump = (e, id) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    scrollToElement(el, NAV_ROOM)
    history.replaceState(null, '', `#${id}`)
  }
  return (
    <header>
      <a className="pj-back" href={LINKS.homePage}>
        <span className="pj-back-arrow"><Icon d={ARROW} /></span>{page.back}
      </a>
    
    <div className="pj-head" ref={ref}>
      {/* <a className="pj-back text-left" href={LINKS.homePage}>
        <span className="pj-back-arrow"><Icon d={ARROW} /></span>{page.back}
      </a> */}
      <p className="pj-eyebrow">{page.eyebrow}</p>
      <h1 className="pj-title">{page.title}</h1>
      <p className="pj-lead">{page.text}</p>
      <nav className="pj-chips" aria-label="Project sections">
        {chips.map((c) => (
          <a key={c.id} className="pj-chip" href={`#${c.id}`} onClick={(e) => jump(e, c.id)}>
            {c.chip}<span>{c.count}</span>
          </a>
        ))}
      </nav>
      <p className="pj-hint"><span aria-hidden="true">↓</span> {page.hint}</p>
    </div>
    </header>
  )
}

function Soon() {
  const root = useRef(null)
  useCardMotion(root)
  const { more } = PROJECTS.work
  return (
    <div className="pj-soon" ref={root}>
      <span className="pj-soon-bars" aria-hidden="true"><i /><i /><i /></span>
      <span className="pj-soon-text">
        <span className="card-status" data-status={more.status}>{more.status}</span>
        <strong>{more.title}</strong>
        <span>{more.text}</span>
      </span>
    </div>
  )
}

export default function ProjectsApp() {
  const lightRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    startSmoothScroll()
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    // Arriving with a section hash (#learning-builds): land below the navbar.
    const target = location.hash && document.getElementById(location.hash.slice(1))
    if (target) requestAnimationFrame(() => scrollToElement(target, NAV_ROOM))
    return () => {
      window.removeEventListener('load', refresh)
      stopSmoothScroll()
    }
  }, [])

  const { work, learning, steps, contact } = PROJECTS
  const featured = work.items.filter((p) => p.featured)
  const rest = work.items.filter((p) => !p.featured)
  let step = 0

  return (
    <div className="page page--projects">
      <Background lightRef={lightRef} overlayRef={overlayRef} />
      <Navbar homeHref={LINKS.homePage} showPill />
      <main className="pj">
        <Header />

        <section className="pj-sec" id={work.id} aria-labelledby={`${work.id}-title`}>
          <SectionHead id={work.id} section={work} />
          <div className="pj-features">
            {featured.map((p, i) => <FeatureCard key={p.art} project={p} reverse={i % 2 === 1} colors={tone(i)} />)}
          </div>
          <ul className="pj-grid">
            {rest.map((p, i) => (
              <li key={p.art}>
                <Card
                  kind="project" className="pj-card" shot hint={PROJECTS.shotHint} external
                  bg={tone(i + 2).bg} eyebrowColor={tone(i + 2).eyebrow} pill={tone(i + 2).eyebrow}
                  status={p.status} eyebrow={p.eyebrow} title={p.title} text={p.text} tech={p.tech}
                  button={p.button} art={projectArt(p.art)} href={p.link}
                />
              </li>
            ))}
          </ul>
          <Soon />
        </section>

        <section className="pj-sec" id={learning.id} aria-labelledby={`${learning.id}-title`}>
          <SectionHead id={learning.id} section={learning} />
          <ul className="pj-grid pj-grid--two">
            {learning.items.map((p, i) => (
              <li key={p.art}>
                <Card
                  kind="project" className="pj-card pj-card--build" zoom external
                  bg={tone(i + 3).bg} eyebrowColor={tone(i + 3).eyebrow} pill={tone(i + 3).eyebrow}
                  eyebrow={p.eyebrow} title={p.title} text={p.text} tech={p.tech} button={p.button}
                  extra={<span className="pj-learned"><b>{learning.learnedLabel}</b> {p.learned}</span>}
                  art={projectArt(p.art)} href={p.link}
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="pj-sec" id={steps.id} aria-labelledby={`${steps.id}-title`}>
          <SectionHead id={steps.id} section={steps} />
          <ol className="pj-steps">
            {steps.items.map((s, si) => (
              <li className="pj-step" key={s.title}>
                <span className="pj-node" aria-hidden="true" />
                <p className="pj-step-label">{steps.stepLabel} {String(si + 1).padStart(2, '0')}</p>
                <h3 className="pj-step-title">{s.title}</h3>
                <p className="pj-step-note">{s.note}</p>
                <ul className="pj-grid pj-grid--small">
                  {s.builds.map((b) => {
                    const t = tone(step++)
                    return (
                      <li key={b.art}>
                        <Card
                          kind="project" className="pj-card pj-card--build pj-card--small" zoom external
                          bg={t.bg} eyebrowColor={t.eyebrow} pill={t.eyebrow}
                          eyebrow={b.eyebrow} title={b.title} text={b.text} button={steps.button}
                          art={projectArt(b.art)} href={b.link}
                        />
                      </li>
                    )
                  })}
                </ul>
              </li>
            ))}
            <li className="pj-step pj-step--now">
              <span className="pj-node" aria-hidden="true" />
              <p className="pj-step-label">{steps.firstJob.date}</p>
              <h3 className="pj-step-title">{steps.firstJob.title}</h3>
              <p className="pj-step-note">{steps.firstJob.text}</p>
            </li>
          </ol>
        </section>

        <section className="pj-sec pj-sec--contact" aria-label={contact.title}>
          <Card
            kind="wide" side="left" bg="#3a2350" pill="#ffd4a8" eyebrowColor="#ffd4a8" mobilePosition="72% 20%"
            eyebrow={contact.eyebrow} title={contact.title} text={contact.text} button={contact.button}
            art={HIGHLIGHT_ART.openToWork} href={contact.link}
          />
        </section>
      </main>
      <Footer />
    </div>
  )
}
