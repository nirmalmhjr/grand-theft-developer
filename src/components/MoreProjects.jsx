import { useRef } from 'react'
import { PROJECTS } from '../content.js'
import { projectArt } from '../lib/art.js'
import { useCardMotion } from './Card.jsx'
import { useReleased } from '../lib/release.js'
import './more-projects.css'

const ARROW = 'M4 12h14m0 0-5-5m5 5-5 5'

// Strip under the home page's project row that leads to /projects: a fanned stack of screenshots (they spread
// on hover), one line of text and a pill. The whole strip is the link, like the cards around it.
export default function MoreProjects() {
  const root = useRef(null)
  useCardMotion(root)
  // Lazy until the scroll videos have arrived, then loaded outright so a fast flick never meets a blank picture
  // (home page load order, lib/release.js; other pages load them at once).
  const loading = useReleased('city') ? 'eager' : 'lazy'
  const { title, text, button, link, previews } = PROJECTS.more
  return (
    <a className="more" href={link} ref={root}>
      <span className="more-thumbs" aria-hidden="true">
        {previews.map((name, i) => (
          <span className="more-thumb" key={name} style={{ '--i': i, '--n': previews.length }}>
            <img src={projectArt(name).desktop} alt="" loading={loading} decoding="async" draggable="false" />
          </span>
        ))}
      </span>
      <span className="more-text">
        <strong>{title}</strong> {text}
      </span>
      <span className="more-btn">
        {button}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ARROW} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </a>
  )
}
