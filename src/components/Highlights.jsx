import { HIGHLIGHTS } from '../content.js'
import { HIGHLIGHT_ART } from '../lib/art.js'
import Card from './Card.jsx'
import './highlights.css'

// Live "feature cards": wide 5:2 cards one under the other, text alternating sides so it sits where the art
// leaves room. Colours are per card (live uses one palette per card).
const STYLE = [
  { art: HIGHLIGHT_ART.openToWork, side: 'left', bg: '#3a2350', pill: '#ffd4a8', eyebrow: '#ffd4a8', position: '72% 20%' },
  { art: HIGHLIGHT_ART.afterHours, side: 'right', bg: '#231a4a', pill: '#e5ddff', eyebrow: '#cbb8ff', position: '25% 20%' },
  { art: HIGHLIGHT_ART.theHeist, side: 'left', bg: '#1b3b3d', pill: '#e6ffa3', eyebrow: '#b8f0ea', position: '60% 20%' },
  { art: HIGHLIGHT_ART.offTheClock, side: 'right', bg: '#0f4565', pill: '#fdfbff', eyebrow: '#d6f3ff', position: '30% 50%' },
]

export default function Highlights() {
  return (
    <section className="hl" aria-label="Highlights">
      <div className="hl-grid">
        {HIGHLIGHTS.cards.map((c, i) => (
          <Card
            key={c.title}
            kind="wide" side={STYLE[i].side} bg={STYLE[i].bg} pill={STYLE[i].pill} eyebrowColor={STYLE[i].eyebrow}
            eyebrow={c.eyebrow} title={c.title} text={c.text} button={c.button}
            art={STYLE[i].art} mobilePosition={STYLE[i].position} href={c.link}
          />
        ))}
      </div>
    </section>
  )
}
