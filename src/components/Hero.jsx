import { HERO, LINKS } from '../content.js'
import posterDesktop from '../assets/site/hero/desktop/poster.avif'
import logoDesktop from '../assets/site/hero/desktop/poster-logo.avif'
import posterMobile from '../assets/site/hero/mobile/poster.avif'
import logoMobile from '../assets/site/hero/mobile/poster-logo.avif'
import './hero.css'

// Square art for portrait-ish viewports (the live site switches on aspect ratio too).
const SQUARE = '(max-aspect-ratio: 1)'

export default function Hero() {
  const [line1, line2] = HERO.tagline
  return (
    <header className="hero" id="top">
      <div className="hero-stack">
        <h1 className="sr-only">{HERO.title}</h1>

        <div className="hero-poster">
          <picture>
            <source media={SQUARE} srcSet={posterMobile} />
            <img src={posterDesktop} alt="" width="2560" height="1440" draggable="false" />
          </picture>
          <picture>
            <source media={SQUARE} srcSet={logoMobile} />
            <img src={logoDesktop} alt="" width="2560" height="1440" draggable="false" />
          </picture>
        </div>

        <div className="hero-info">
          <div className="hero-row">
            <div className="hero-tagline">
              <p className="hero-line1">{line1}</p>
              <p className="hero-line2">{line2}</p>
            </div>
            <a className="pill hero-button" href={LINKS.hire}>
              {HERO.button}
            </a>
            <ul className="hero-tags" aria-label="Tech">
              {HERO.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="hero-fan">{HERO.disclaimer}</p>
    </header>
  )
}
