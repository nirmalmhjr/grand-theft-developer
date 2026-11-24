import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger, reducedMotion } from '../lib/scroll.js'
import './card.css'

const PLAY = 'M6.5 4.2v15.6a1 1 0 0 0 1.5.86l13-7.8a1 1 0 0 0 0-1.72l-13-7.8a1 1 0 0 0-1.5.86z'
const ARROW = 'M4 12h14m0 0-5-5m5 5-5 5'

export function PlayIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 28 28" aria-hidden="true">
      <path d={PLAY} transform="translate(1.5 2) scale(.9)" fill="currentColor" />
    </svg>
  )
}

// One card, as on the live site: art behind a mask, text block on the side the art leaves room, and two
// scroll effects: scale .985 -> 1 as it enters, and the art drifts and scales slightly (the page's parallax,
// data-speed .97).
// props: kind ("featured" | "tall" | "wide" | "project"), side ("left" | "right"), bg, pill (button colour),
//   eyebrowColor, eyebrow, title, titleSize (1-5, project cards), text, button, icon ("play" | "arrow"),
//   art: { desktop, mobile? }, mobilePosition, href, play (centre play button)
export default function Card({
  kind, side = 'left', bg, pill, eyebrowColor, eyebrow, title, titleSize, text, button, icon = 'arrow',
  art, mobilePosition, href, play, className = '',
}) {
  const root = useRef(null)
  const image = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const el = root.current
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true, defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      tl.fromTo(el, { scale: 0.985 }, { scale: 1, duration: 50 }, 0).to(el, { scale: 1, duration: 50 }, 50)

      // Art parallax: moves by 3% of the trigger distance, scaled up so its edges never show.
      let change = 0
      let scale = 1
      const apply = (p) => gsap.set(image.current, { y: change * (p - 0.5), scale })
      ScrollTrigger.create({
        trigger: el, start: 'top bottom', end: 'bottom top', invalidateOnRefresh: true,
        onRefresh: (self) => {
          change = (self.end - self.start) * 0.03
          scale = (el.clientHeight + change) / el.clientHeight
          apply(self.progress)
        },
        onUpdate: (self) => apply(self.progress),
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const style = { '--card-bg': bg, '--pill-bg': pill, '--eyebrow': eyebrowColor }
  return (
    <a
      className={`card card--${kind} card--${side} ${className}`}
      href={href}
      ref={root}
      style={style}
      data-title-size={titleSize}
    >
      <picture className="card-art" ref={image} style={kind === 'stack' ? { '--art': `url(${art.desktop})` } : undefined}>
        {art.mobile && <source media="(max-width: 767.98px) and (orientation: portrait)" srcSet={art.mobile} />}
        <img src={art.desktop} alt="" draggable="false" style={mobilePosition ? { '--mobile-position': mobilePosition } : undefined} />
      </picture>
      {play && (
        <span className="card-play" aria-hidden="true">
          <PlayIcon />
        </span>
      )}
      <span className="card-text">
        {eyebrow && <span className="card-eyebrow">{eyebrow}</span>}
        <span className="card-title">{title}</span>
        {text && <span className="card-body">{text}</span>}
        {button && (
          <span className="card-btn">
            {icon === 'play' && <PlayIcon />}
            {button}
            {icon === 'arrow' && (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ARROW} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            )}
          </span>
        )}
      </span>
    </a>
  )
}
