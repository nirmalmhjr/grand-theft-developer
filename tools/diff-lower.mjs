// Usage: node tools/diff-lower.mjs <width> [--h=900] [--ours=http://localhost:5199/]
// Compares layout sizes and offsets (transform-free) of the sections below Services on the live site and ours.
// Every group's offsets are relative to its first element, so the two pages' different heights above don't matter.
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const opts = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')))
const [width] = args.filter(a => !a.startsWith('--'))
const GROUPS = [
  ['kathmandu text', '.n5j5p6a', '.kt-content', ['.n5j5p6d', '.n5j5p6e'], ['.kt-title', '.kt-bio']],
  ['cards', '._15id12y1', '.hl-grid', ['._15id12y1 > a'], ['.hl-grid > .card']],
  ['clients head', '._82fiuk3', '.cli .shelf-head', ['._82fiuk4', '._82fiuk3 a'], ['.cli .shelf-title', '.cli .shelf-link']],
  ['clients cards', '._82fiuk0', '.cli', ['._82fiuk9 > *'], ['.cli .car-col']],
  ['news head', '._10vlklc1', '.blog .shelf-head', ['._10vlklc2'], ['.blog .shelf-title']],
  ['news cards', '._10vlklc0', '.blog', ['._10vlklc6 > *', '._1af9x9y1', '._1af9x9y3'], ['.blog .post', '.blog .post-img', '.blog .post-text']],
  ['footer', '.jjnta25', '.ft', ['.jjnta2g', '._18g0m2t0', '.jjnta2x', '.jjnta2z', '.vne2sz0'], ['.ft-logo', '.ft-pill', '.ft-social', '.ft-links', '.ft-badge']],
]
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const executablePath = join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')
const browser = await chromium.launch({ executablePath })

async function measure(url, which) {
  const page = await browser.newPage({ viewport: { width: +width, height: +(opts.h || 900) } })
  await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
  await page.waitForTimeout(which === 0 ? 14000 : 9000)
  const out = await page.evaluate(({ GROUPS, which }) => {
    const top = el => { let y = 0, x = 0; for (let e = el; e; e = e.offsetParent) { y += e.offsetTop; x += e.offsetLeft } return [x, y] }
    return GROUPS.map(g => {
      const sels = g[which === 0 ? 3 : 4]
      const rootEl = document.querySelector(g[which === 0 ? 1 : 2])
      if (!rootEl) return null
      const [rx, ry] = top(rootEl)
      return sels.map(s => [...document.querySelectorAll(s)].slice(0, 5).map(el => {
        const [x, y] = top(el)
        return [x - rx, y - ry, el.offsetWidth, el.offsetHeight].map(n => Math.round(n * 10) / 10)
      }))
    })
  }, { GROUPS, which })
  await page.close()
  return out
}
const live = await measure('https://www.rockstargames.com/VI', 0)
const ours = await measure(opts.ours || 'http://localhost:5199/', 1)
console.log(`width ${width}   [x, y, w, h] relative to the group's root`)
GROUPS.forEach((g, i) => {
  console.log(`\n== ${g[0]}`)
  const L = live[i], O = ours[i]
  if (!L || !O) return console.log('  missing', !L ? 'live' : 'ours')
  g[3].forEach((s, j) => {
    const l = L[j] || [], o = O[j] || []
    for (let k = 0; k < Math.max(l.length, o.length); k++) {
      const a = l[k], b = o[k]
      const d = a && b ? b.map((v, n) => Math.round((v - a[n]) * 10) / 10) : null
      console.log(`  ${g[4][j].padEnd(22)} live ${JSON.stringify(a)}  ours ${JSON.stringify(b)}  diff ${JSON.stringify(d)}`)
    }
  })
})
await browser.close()
