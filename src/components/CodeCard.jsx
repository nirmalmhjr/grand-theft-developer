import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { reducedMotion } from '../lib/scroll.js'
import './code-card.css'

// Builds the editor lines for `const <name>: <type> = { ... }; export default <name>;` from the content's fields.
// Each line is a list of [kind, text] tokens: kw (keyword), id, type, key, str, p (punctuation).
function toLines({ name, type, fields }) {
  const q = (v) => ['str', `"${v}"`]
  const lines = [{ tokens: [['kw', 'const '], ['id', name], ['p', ': '], ['type', type], ['p', ' = {']] }]
  for (const f of fields) {
    const head = [['p', '  '], ['key', f.key], ['p', ': ']]
    if (Array.isArray(f.value) && f.multiline) {
      lines.push({ tokens: [...head, ['p', '[']] })
      f.value.forEach((v) => lines.push({ tokens: [['p', '    '], q(v), ['p', ',']] }))
      lines.push({ tokens: [['p', '  ],']] })
    } else if (Array.isArray(f.value)) {
      const items = f.value.flatMap((v, i) => (i ? [['p', ', '], q(v)] : [q(v)]))
      lines.push({ tokens: [...head, ['p', '['], ...items, ['p', '],']] })
    } else {
      lines.push({ tokens: [...head, typeof f.value === 'string' ? q(f.value) : ['kw', String(f.value)], ['p', ',']], highlight: f.highlight })
    }
  }
  lines.push({ tokens: [['p', '};']] }, { tokens: [] }, { tokens: [['kw', 'export default '], ['id', name], ['p', ';']] })
  return lines
}

// A small editor window with my profile as a typed object (the old portfolio's hero card). It types itself in
// line by line (GSAP, stepped like keystrokes), then a caret blinks on the last line. It repeats what the page
// says in words, so screen readers skip it. Reduced motion: shown complete, no caret blink.
export default function CodeCard({ code, className = '' }) {
  const root = useRef(null)
  const lines = toLines(code)

  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.cc-line', root.current)
      const tl = gsap.timeline({ delay: 0.4 })
      tl.from(root.current, { y: 50, autoAlpha: 0, duration: 1, ease: 'power3.out' }, 0)
      tl.set(rows, { autoAlpha: 0 }, 0)
      rows.forEach((row, i) => {
        const text = row.querySelector('.cc-text')
        const n = Math.max(1, text.textContent.length)
        tl.set(row, { autoAlpha: 1 }, i === 0 ? 0.5 : '>')
        tl.fromTo(text, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: Math.min(0.2, n * 0.008), ease: `steps(${n})` })
      })
      tl.from('.cc-status', { autoAlpha: 0, duration: 0.5 }, '>-0.1')
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div className={`cc ${className}`} aria-hidden="true" ref={root}>
      <div className="cc-bar">
        <span className="cc-lights"><i /><i /><i /></span>
        <span className="cc-tab"><b>{code.lang}</b>{code.file}</span>
      </div>
      <pre className="cc-code">
        {lines.map((l, i) => (
          <span key={i} className={`cc-line${l.highlight ? ' is-hl' : ''}`}>
            <span className="cc-num">{i + 1}</span>
            <span className="cc-text">
              {l.tokens.map(([k, t], j) => <span key={j} className={`t-${k}`}>{t}</span>)}
              {i === lines.length - 1 && <span className="cc-caret" />}
            </span>
          </span>
        ))}
      </pre>
      <div className="cc-status">
        {code.status.map((s, i) => <span key={s}>{i === 0 && <i />}{s}</span>)}
      </div>
    </div>
  )
}
