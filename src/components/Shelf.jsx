import './shelf.css'

const ARROW = 'M4 12h14m0 0-5-5m5 5-5 5'

// Section heading with its "View All" link, shared by Clients and Blog (live: Shop and Featured News).
// On phones the link is only the arrow in a circle; the label stays for screen readers.
export function ShelfHeader({ id, title, linkLabel, href, tone }) {
  return (
    <div className="shelf-head">
      <h2 className={`shelf-title shelf-title--${tone}`} id={id}>{title}</h2>
      <a className="shelf-link" href={href}>
        <span className="shelf-link-label">{linkLabel}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ARROW} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </a>
    </div>
  )
}

export default function Shelf({ id, className = '', children, label }) {
  return (
    <section className={`shelf ${className}`} aria-labelledby={label ? undefined : id} aria-label={label}>
      {children}
    </section>
  )
}
