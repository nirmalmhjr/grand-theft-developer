// Usage: node tools/diff-hero.mjs  -> compares .measure/ours-<w>.json to .measure/hero-<w>.json / late-<w> (live) for the hero boxes
import { readFileSync } from 'node:fs'
const pairs = [ // [label, live selector-match, ours selector-match]
  ['stack', e => e.cls.startsWith('_191jtbm1') && e.cls.length <= 12, e => e.cls === 'hero-stack'],
  ['poster', e => e.cls.startsWith('_191jtbm3'), e => e.cls === 'hero-poster'],
  ['info', e => e.cls.startsWith('_191jtbmh'), e => e.cls === 'hero-info'],
  ['line1', e => e.tag === 'h4' && e.w > 0 && e.text, e => e.cls === 'hero-line1'],
  ['line2', e => e.tag === 'h5' && e.w > 0 && e.text, e => e.cls === 'hero-line2'],
  ['logo', e => e.cls.startsWith('_1o5pgyx1'), e => e.cls === 'nav-logo'],
  ['menu', e => e.cls.startsWith('g0abma3'), e => e.cls === 'nav-menu'],
]
// Live has a promo banner we don't build: it pushes centred hero content down by banner/2 (nav y is sampled mid-intro, so only x/w/h are compared for nav).
const banner = w => (w === 375 ? 52 : 60)
let bad = 0
for (const w of [375, 768, 1024, 1440, 1920, 2560]) {
  const live = JSON.parse(readFileSync(`.measure/hero-${w}.json`)), ours = JSON.parse(readFileSync(`.measure/ours-${w}.json`))
  for (const [label, lf, of] of pairs) {
    const a = live.find(lf), b = ours.find(of)
    if (!a || !b) { console.log(w, label, 'missing', !!a, !!b); continue }
    const nav = label === 'logo' || label === 'menu'
    const d = ['x', 'y', 'w', 'h'].map(k => +(b[k] - a[k] + (k === 'y' ? (nav ? 0 : banner(w) / 2) : 0)).toFixed(2))
    if (nav) d[1] = 0
    const flag = d.some(v => Math.abs(v) > 1) ? ' <-- OFF' : ''
    if (flag) bad++
    console.log(String(w).padEnd(5), label.padEnd(7), 'live', [a.x, a.y, a.w, a.h].join(' '), '| ours', [b.x, b.y, b.w, b.h].join(' '), '| d', d.join(' '), flag)
  }
}
console.log(bad, 'boxes off by >1px')
