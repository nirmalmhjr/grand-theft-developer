import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger, reducedMotion } from '../lib/scroll.js'
import { useReleased } from '../lib/release.js'
import './card.css'

const PLAY = 'M6.5 4.2v15.6a1 1 0 0 0 1.5.86l13-7.8a1 1 0 0 0 0-1.72l-13-7.8a1 1 0 0 0-1.5.86z'
const ARROW = 'M4 12h14m0 0-5-5m5 5-5 5'
const EXTERNAL = 'M7 17 17 7m0 0H8.5M17 7v8.5'

export function PlayIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 28 28" aria-hidden="true">
      <path d={PLAY} transform="translate(1.5 2) scale(.9)" fill="currentColor" />
    </svg>
  )
}

// The card's two scroll effects, shared with the /projects page's own cards: scale .985 -> 1 as it enters,
// and the art drifts and scales slightly (the page's parallax, data-speed .97). `image` is optional.
export function useCardMotion(root, image) {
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
      if (!image?.current) return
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
  }, [root, image])
}

// One card, as on the live site: art behind a mask, text block on the side the art leaves room, and two
// scroll effects: scale .985 -> 1 as it enters, and the art drifts and scales slightly (the page's parallax,
// data-speed .97).
// props: kind ("featured" | "tall" | "wide" | "project"), side ("left" | "right"), bg, pill (button colour),
//   eyebrowColor, eyebrow, title, titleSize (1-5, project cards), text, button, icon ("play" | "arrow"),
//   art: { desktop, mobile? }, mobilePosition, href, play (centre play button),
//   shot (art is a full-page screenshot that scrolls top to bottom on hover), hint (label on the shot),
//   tech (list shown under the title), external (opens in a new tab; icon defaults to the diagonal arrow),
//   status (small badge above the eyebrow), zoom (art scales up a little on hover), extra (node after the body)
export default function Card({
  kind, side = 'left', bg, pill, eyebrowColor, eyebrow, title, titleSize, text, button, icon,
  art, mobilePosition, href, play, shot, hint, tech, external, status, zoom, extra, className = '',
}) {
  icon ??= external ? 'external' : 'arrow'
  const root = useRef(null)
  const image = useRef(null)

  useCardMotion(root, image)
  // Home page: the art waits until the hero's has loaded (lib/release.js).
  const show = useReleased('images')

  const style = { '--card-bg': bg, '--pill-bg': pill, '--eyebrow': eyebrowColor }
  return (
    <a
      className={`card card--${kind} card--${side}${shot ? ' card--shot' : ''}${zoom ? ' card--zoom' : ''} ${className}`}
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      ref={root}
      style={style}
      data-title-size={titleSize}
    >
      <picture className="card-art" ref={image} style={kind === 'stack' && show ? { '--art': `url(${art.desktop})` } : undefined}>
        {art.mobile && show && <source media="(max-width: 767.98px) and (orientation: portrait)" srcSet={art.mobile} />}
        <img src={show ? art.desktop : undefined} alt="" decoding="async" draggable="false" style={mobilePosition ? { '--mobile-position': mobilePosition } : undefined} />
      </picture>
      {shot && hint && (
        <span className="card-hint" aria-hidden="true">{hint} <span>↓</span></span>
      )}
      {play && (
        <span className="card-play" aria-hidden="true">
          <PlayIcon />
        </span>
      )}
      <span className="card-text">
        {status && <span className="card-status" data-status={status}>{status}</span>}
        {eyebrow && <span className="card-eyebrow">{eyebrow}</span>}
        <span className="card-title">{title}</span>
        {text && <span className="card-body">{text}</span>}
        {extra}
        {tech && (
          <span className="card-tech">
            {tech.map((t) => <span key={t}>{t}</span>)}
          </span>
        )}
        {button && (
          <span className="card-btn">
            {icon === 'play' && <PlayIcon />}
            {button}
            {(icon === 'arrow' || icon === 'external') && (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon === 'arrow' ? ARROW : EXTERNAL} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            )}
          </span>
        )}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </span>
    </a>
  )
}
