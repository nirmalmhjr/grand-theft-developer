import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { CAREER } from '../content.js'
import { reducedMotion } from '../lib/scroll.js'
import './kit.css'
import './career.css'

const ARROW = 'M4 12h14m0 0-5-5m5 5-5 5'

// The four numbers. They count up from 0 when they scroll into view ("1.8+" keeps its decimal and suffix).
export function Stats({ stats, label }) {
  const ref = useRef(null)
  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      ref.current.querySelectorAll('[data-count]').forEach((el) => {
        const [, num, rest] = el.dataset.count.match(/^([\d.]+)(.*)$/)
        const decimals = num.includes('.') ? num.split('.')[1].length : 0
        const v = { n: 0 }
        gsap.to(v, {
          n: Number(num), duration: 1.6, ease: 'power3.out',
          onUpdate: () => { el.textContent = v.n.toFixed(decimals) + rest },
          scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        })
      })
      gsap.from(ref.current.children, {
        y: 30, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <ul className="cr-stats" aria-label={label} ref={ref}>
      {stats.map((s) => (
        <li key={s.label} className="cr-stat">
          <strong className="cr-stat-value">
            <span className="kit-gradient" data-count={s.value}>{s.value}</span>
            {s.unit && <small>{s.unit}</small>}
          </strong>
          <span className="cr-stat-label">{s.label}</span>
        </li>
      ))}
    </ul>
  )
}

// Each job as a mission, newest first: number, dates and a stamp on one side, what I built on the other.
// The stamp lands as the mission scrolls in.
export function Missions({ jobs, labels, prequel }) {
  const ref = useRef(null)
  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.cr-mission', ref.current).forEach((m) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: m, start: 'top 85%', once: true } })
        tl.from(m, { y: 50, autoAlpha: 0, duration: 1.1, ease: 'power3.out' })
        const stamp = m.querySelector('.cr-stamp')
        if (stamp) tl.from(stamp, { scale: 1.8, autoAlpha: 0, duration: 0.45, ease: 'back.out(2.2)' }, 0.45)
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <ol className="cr-missions" ref={ref}>
      {jobs.map((j, i) => (
        <li key={`${j.role}-${j.company}`} className={`cr-mission${j.current ? ' is-current' : ''}`}>
          <div className="cr-side">
            <span className="cr-num">{labels.mission} {String(jobs.length - i).padStart(2, '0')}</span>
            <span className="cr-date">{j.start} – {j.end}</span>
            <span className="cr-stamp" data-state={j.current ? 'current' : 'done'}>{j.current ? labels.current : labels.done}</span>
          </div>
          <div className="cr-body">
            <h3 className="cr-role">{j.role} <span>· {j.company}</span></h3>
            <ul className="cr-list">{j.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <ul className="kit-chips cr-tech" aria-label="Tech">{j.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </li>
      ))}
      {prequel && (
        <li className="cr-mission cr-mission--prequel">
          <div className="cr-side"><span className="cr-num">{prequel.label}</span></div>
          <div className="cr-body">
            <h3 className="cr-role">{prequel.title}</h3>
            <p className="cr-note">{prequel.text}</p>
          </div>
        </li>
      )}
    </ol>
  )
}

// Home page: Career Mode (our own section, not on the live site): stats, then the jobs as missions.
export default function Career() {
  const head = useRef(null)
  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(head.current.children, {
        y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: head.current, start: 'top 85%', once: true },
      })
    }, head)
    return () => ctx.revert()
  }, [])
  const labels = { mission: CAREER.missionLabel, current: CAREER.currentLabel, done: CAREER.doneLabel }
  return (
    <section className="cr" id={CAREER.id} aria-labelledby="career-title">
      <div className="cr-head" ref={head}>
        <p className="kit-eyebrow">{CAREER.eyebrow}</p>
        <h2 className="kit-title" id="career-title">{CAREER.title}</h2>
        <p className="kit-text">{CAREER.text}</p>
      </div>
      <Stats stats={CAREER.stats} label={CAREER.statsLabel} />
      <Missions jobs={CAREER.jobs} labels={labels} prequel={CAREER.prequel} />
      <a className="kit-btn kit-btn--ghost cr-more" href={CAREER.link}>
        {CAREER.button}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ARROW} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </a>
    </section>
  )
}
