import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ABOUT, CAREER, CONTACT, LINKS } from '../content.js'
import { ABOUT_PORTRAIT } from '../lib/art.js'
import { reducedMotion } from '../lib/scroll.js'
import { Missions, Stats } from '../components/Career.jsx'
import PageShell from '../components/PageShell.jsx'
import '../components/kit.css'
import '../components/career.css'
import './projects.css'
import './about.css'

const ARROW = 'M4 12h14m0 0-5-5m5 5-5 5'
const DOWNLOAD = 'M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14'
const ICONS = {
  code: 'M9 7 3.5 12 9 17M15 7l5.5 5L15 17M13.5 5 10.5 19',
  dashboard: 'M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z',
  migrate: 'M4 8h12m0 0-3.5-3.5M16 8l-3.5 3.5M20 16H8m0 0 3.5-3.5M8 16l3.5 3.5',
  business: 'M4 20V10m5.3 10V4m5.4 16v-7M20 20V7',
}
const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

function useReveal(ref, { immediate = false, selector } = {}) {
  useEffect(() => {
    if (reducedMotion() || !ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(selector ? ref.current.querySelectorAll(selector) : ref.current.children, {
        y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.08, delay: immediate ? 0.15 : 0,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [ref, immediate, selector])
}

function Head({ section, id, children }) {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <div className="pj-sec-head" ref={ref}>
      <p className="pj-sec-eyebrow">{section.eyebrow}</p>
      <h2 className="pj-sec-title" id={id}>{section.title}</h2>
      {section.text && <p className="pj-sec-text">{section.text}</p>}
      {children}
    </div>
  )
}

// Header: the pitch, and a GTA-style character card (portrait, name, status, stats rows).
function Profile() {
  const text = useRef(null)
  const card = useRef(null)
  const { page, card: c } = ABOUT
  useReveal(text, { immediate: true })
  useEffect(() => {
    if (reducedMotion()) return
    const tw = gsap.from(card.current, { y: 60, rotate: 6, autoAlpha: 0, duration: 1.4, ease: 'power3.out', delay: 0.3 })
    return () => tw.revert()
  }, [])
  return (
    <header className="ab-hero">
      <div className="ab-hero-text" ref={text}>
        <a className="pj-back" href={LINKS.homePage}>
          <span className="pj-back-arrow"><Icon d={ARROW} /></span>{page.back}
        </a>
        <p className="pj-eyebrow">{page.eyebrow}</p>
        <h1 className="pj-title ab-title">{page.title}</h1>
        <p className="pj-lead ab-lead">{page.text}</p>
        <div className="kit-actions">
          <a className="kit-btn" href={CONTACT.resumeLink} download={CONTACT.resumeFile}><Icon d={DOWNLOAD} />{page.primary}</a>
          <a className="kit-btn kit-btn--ghost" href={`#${CONTACT.id}`}>{page.secondary}<Icon d={ARROW} /></a>
        </div>
      </div>
      <figure className="ab-card" ref={card}>
        <span className="ab-card-photo">
          <img src={ABOUT_PORTRAIT} alt={c.portraitAlt} width="840" height="1024" draggable="false" />
          <span className="ab-card-status"><i aria-hidden="true" />{c.status}</span>
        </span>
        <figcaption className="ab-card-body">
          <span className="ab-card-label">{c.label}</span>
          <strong className="ab-card-name">{c.name}</strong>
          <span className="ab-card-role">{c.role}</span>
          <dl className="ab-card-rows">
            {c.rows.map((r) => (
              <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>
            ))}
          </dl>
        </figcaption>
      </figure>
    </header>
  )
}

function Story() {
  const { story } = ABOUT
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section className="pj-sec ab-story" aria-labelledby="story-title">
      <Head section={story} id="story-title" />
      <div className="ab-story-text" ref={ref}>
        {story.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </section>
  )
}

function Strengths() {
  const { strengths } = ABOUT
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section className="pj-sec" aria-labelledby="strengths-title">
      <Head section={strengths} id="strengths-title" />
      <ul className="ab-strengths" ref={ref}>
        {strengths.items.map((s, i) => (
          <li key={s.title} className="ab-strength">
            <span className="ab-strength-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="ab-strength-icon"><Icon d={ICONS[s.icon]} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

// The career before code, as a ledger: period, role, what it taught me, and the balance carried forward.
function Ledger() {
  const { beforeCode: b } = ABOUT
  const ref = useRef(null)
  useReveal(ref, { selector: '.ab-ledger-row' })
  return (
    <section className="pj-sec ab-before" aria-labelledby="before-title">
      <Head section={b} id="before-title" />
      <div className="ab-ledger" ref={ref}>
        <p className="ab-ledger-title">{b.ledgerTitle}</p>
        <table>
          <thead><tr>{b.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>
            {b.rows.map((r) => (
              <tr key={r.period} className="ab-ledger-row">
                <td className="ab-ledger-period">{r.period}</td>
                <td><strong>{r.role}</strong><span>{r.company}</span></td>
                <td>{r.carried}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th scope="row">{b.totalLabel}</th><td colSpan="2">{b.total}</td></tr>
          </tfoot>
        </table>
      </div>
    </section>
  )
}

function Loadout() {
  const { skills } = ABOUT
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section className="pj-sec" aria-labelledby="skills-title">
      <Head section={skills} id="skills-title" />
      <div className="ab-loadout" ref={ref}>
        {skills.groups.map((g, gi) => (
          <div key={g.title} className="ab-slot">
            <p className="ab-slot-title"><span>{String(gi + 1).padStart(2, '0')}</span>{g.title}</p>
            <ul>
              {g.items.map((it) => (
                <li key={it.name} className={it.main ? 'is-main' : it.earlier ? 'is-earlier' : undefined}>
                  {it.name}{it.earlier && <small>{skills.earlier}</small>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Education() {
  const { education } = ABOUT
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section className="pj-sec" aria-labelledby="edu-title">
      <Head section={education} id="edu-title" />
      <div className="ab-edu" ref={ref}>
        {education.groups.map((g) => (
          <div key={g.title} className="ab-edu-group">
            <h3>{g.title}</h3>
            <ul>
              {g.rows.map((r) => (
                <li key={r.title}>
                  <span><strong>{r.title}</strong><span>{r.place}</span></span>
                  <b>{r.year}</b>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function AboutApp() {
  const { experience } = ABOUT
  return (
    <PageShell className="page--about" mainClass="pj ab">
      <Profile />
      <Stats stats={ABOUT.stats} label={CAREER.statsLabel} />
      <Story />
      <Strengths />
      <section className="pj-sec" aria-labelledby="exp-title">
        <Head section={experience} id="exp-title" />
        <Missions jobs={experience.jobs} labels={{ mission: CAREER.missionLabel, current: experience.currentLabel, done: CAREER.doneLabel }} />
      </section>
      <Ledger />
      <Loadout />
      <Education />
    </PageShell>
  )
}
