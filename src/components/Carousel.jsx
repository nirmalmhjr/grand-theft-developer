import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '../lib/scroll.js'
import './carousel.css'

// The swipeable row with a dot pager under it, first built for the project cards. Items snap into view, N at a
// time (`--per-view`, set per breakpoint by the section's CSS), and the pager has one dot per position.
// `off` is the min-width (px) from which the row stops being a carousel and the items just sit in the layout
// (1280 for the projects, 768 for clients and blog). Gap and per-view are CSS: see carousel.css and the section's file.
// props: items (array of nodes), off (1280 | 768), className (on the row wrapper), label (pager name)
export default function Carousel({ items, off = 1280, className = '', label = 'Items' }) {
  const wrap = useRef(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(items.length)

  useEffect(() => {
    const el = wrap.current
    const sync = () => {
      const perView = Number(getComputedStyle(el).getPropertyValue('--per-view')) || 1
      const n = Math.max(1, items.length - perView + 1)
      setPages(n)
      const max = el.scrollWidth - el.clientWidth
      setPage(max > 0 && n > 1 ? Math.round((el.scrollLeft / max) * (n - 1)) : 0)
    }
    sync()
    el.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => { el.removeEventListener('scroll', sync); window.removeEventListener('resize', sync) }
  }, [items.length])

  const goTo = (i) => {
    const el = wrap.current
    el.scrollTo({ left: (el.scrollWidth - el.clientWidth) * (i / Math.max(1, pages - 1)), behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div className={`car car--off-${off} ${className}`} ref={wrap}>
        <ul className="car-row">
          {items.map((item, i) => <li className="car-col" key={i}>{item}</li>)}
        </ul>
      </div>
      <div className={`car-pager car--off-${off}`} role="group" aria-label={label}>
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            className={`car-dot${i === page ? ' is-active' : ''}`}
            aria-label={`Show ${label.toLowerCase()} ${i + 1} of ${pages}`}
            aria-current={i === page}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </>
  )
}
