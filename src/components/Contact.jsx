import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { CONTACT } from '../content.js'
import { reducedMotion } from '../lib/scroll.js'
import './kit.css'
import './contact.css'

const ICON = {
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="m4.5 7.5 7.5 6 7.5-6" /></>,
  GitHub: <path d="M9 7 3.5 12 9 17M15 7l5.5 5L15 17" />,
  LinkedIn: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5v6M8 7.5v.01M12 16.5v-6m0 2.5c0-1.500 1-2.500 2.300-2.500S16.500 11.500 16.500 13v3.500" /></>,
  'Looking for': <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.300-4.300" /></>,
  copy: <><rect x="8.5" y="8.5" width="11" height="11" rx="2" /><path d="M15.500 8.500V6.500a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" /></>,
  check: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  download: <path d="M12 4v11m0 0-4.500-4.500M12 15l4.500-4.500M5 19.500h14" />,
  arrow: <path d="M7 17 17 7m0 0H8.500M17 7v8.500" />,
}
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICON[name]}</svg>
)

const clock = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: CONTACT.timeZone })

// Local time in Kathmandu, updated every 15 s.
function useClock() {
  const [now, setNow] = useState(() => clock.format(new Date()))
  useEffect(() => {
    const id = setInterval(() => setNow(clock.format(new Date())), 15000)
    return () => clearInterval(id)
  }, [])
  return now
}

function CopyEmail() {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setDone(true)
      setTimeout(() => setDone(false), 2000)
    } catch { /* clipboard blocked: the address is still selectable */ }
  }
  return (
    <button type="button" className="ct-copy" onClick={copy} aria-label={`${CONTACT.copy} ${CONTACT.email}`}>
      <Icon name={done ? 'check' : 'copy'} />
      <span aria-live="polite">{done ? CONTACT.copied : CONTACT.copy}</span>
    </button>
  )
}

// The contact block at the end of every page: the pitch on the left, and on the right my contacts as an
// in-game phone (status bar with Kathmandu time, a contact list). Target of every "Hire Me" (#contact).
export default function Contact({ className = '' }) {
  const root = useRef(null)
  const time = useClock()
  const [user, domain] = CONTACT.email.split('@')

  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.ct-reveal > *, .ct-phone', {
        y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 80%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className={`ct ${className}`} id={CONTACT.id} aria-labelledby="contact-title" ref={root}>
      <div className="ct-card">
        <span className="ct-glow" aria-hidden="true" />
        <div className="ct-main ct-reveal">
          <p className="kit-eyebrow"><span className="ct-dot" aria-hidden="true" />{CONTACT.eyebrow}</p>
          <h2 className="ct-title" id="contact-title">{CONTACT.title}</h2>
          <p className="ct-text">{CONTACT.text}</p>
          <div className="kit-actions">
            <a className="kit-btn" href={CONTACT.primaryLink}><Icon name="mail" />{CONTACT.primary}</a>
            <a className="kit-btn kit-btn--ghost" href={CONTACT.resumeLink} download={CONTACT.resumeFile}><Icon name="download" />{CONTACT.secondary}</a>
          </div>
        </div>

        <div className="ct-phone">
          <div className="ct-phone-bar" aria-hidden="true">
            <span>{time}</span>
            <span className="ct-signal"><i /><i /><i /><i /></span>
          </div>
          <p className="ct-phone-time">
            <span className="ct-phone-label">{CONTACT.timeLabel}</span>
            <strong>{time}</strong>
            <span>{CONTACT.timeZoneLabel}</span>
          </p>
          <ul className="ct-list">
            <li className="ct-row">
              <span className="ct-icon"><Icon name="mail" /></span>
              <span className="ct-row-text">
                <span className="ct-row-label">{CONTACT.emailLabel}</span>
                <a className="ct-row-value" href={CONTACT.primaryLink}>{user}@<wbr />{domain}</a>
              </span>
              <CopyEmail />
            </li>
            {CONTACT.rows.map((r) => {
              const body = (
                <>
                  <span className="ct-icon"><Icon name={r.label} /></span>
                  <span className="ct-row-text">
                    <span className="ct-row-label">{r.label}</span>
                    <span className="ct-row-value">{r.value}</span>
                  </span>
                  {r.link && <span className="ct-go"><Icon name="arrow" /></span>}
                  {r.link && <span className="sr-only"> (opens in a new tab)</span>}
                </>
              )
              return (
                <li key={r.label} className="ct-row-wrap">
                  {r.link
                    ? <a className="ct-row ct-row--link" href={r.link} target="_blank" rel="noopener noreferrer">{body}</a>
                    : <div className="ct-row">{body}</div>}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
