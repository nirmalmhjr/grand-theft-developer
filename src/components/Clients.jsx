import { CLIENTS } from '../content.js'
import { CLIENT_ART } from '../lib/art.js'
import Card from './Card.jsx'
import Carousel from './Carousel.jsx'
import Shelf, { ShelfHeader } from './Shelf.jsx'
import './clients.css'

const STYLE = [
  { bg: '#4b2f54', pill: '#ffd4a8', eyebrow: '#ffd4a8', position: '50% 0%' },
  { bg: '#2a2447', pill: '#fee8ea', eyebrow: '#ffb2c6', position: '50% 0%' },
]

// Live "Shop": two cards side by side from 768px, a swipeable row with a pager on phones.
export default function Clients() {
  return (
    <Shelf className="cli" id="clients-title">
      <ShelfHeader id="clients-title" title={CLIENTS.title} linkLabel={CLIENTS.linkLabel} href={CLIENTS.link} tone="peach" />
      <Carousel
        off={768}
        className="cli-car"
        label="Clients"
        items={CLIENTS.cards.map((c, i) => (
          <Card
            kind="stack" bg={STYLE[i].bg} pill={STYLE[i].pill} eyebrowColor={STYLE[i].eyebrow}
            eyebrow={c.eyebrow} title={c.title} button={c.button} art={CLIENT_ART[i]} href={c.link}
          />
        ))}
      />
    </Shelf>
  )
}
