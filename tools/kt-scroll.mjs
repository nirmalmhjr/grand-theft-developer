// Usage: node tools/kt-scroll.mjs <url> <width> <height> <off,off,...> [--root=sel] [--wrap=sel] [--content=sel] [--live]
// Scrolls to (section top + offset) for each offset (px, or "NNvh") and prints the pinned wrapper's opacity, mask,
// transform and the text block's filter and gradient, so the live site and ours can be compared at the same stops.
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const opts = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true] }))
const [url, width, height, offs] = args.filter(a => !a.startsWith('--'))
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const executablePath = join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')
const browser = await chromium.launch({ executablePath })
const page = await browser.newPage({ viewport: { width: +width, height: +height } })
await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
await page.waitForTimeout(+(opts.wait || 14000))
const rootTop = await page.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return r.top + scrollY }, opts.root)
for (const o of offs.split(',')) {
  const px = o.endsWith('vh') ? Math.round(parseFloat(o) / 100 * +height) : +o
  await page.evaluate(v => window.scrollTo(0, v), Math.round(rootTop + px))
  await page.waitForTimeout(1500)
  const r = await page.evaluate(({ wrap, content }) => {
    const w = document.querySelector(wrap), c = document.querySelector(content)
    const ws = getComputedStyle(w), cs = getComputedStyle(c), wb = w.getBoundingClientRect(), cb = c.getBoundingClientRect()
    return { wrapTop: Math.round(wb.top), op: (+ws.opacity).toFixed(3), vis: ws.visibility, mask: (ws.maskImage || ws.webkitMaskImage || '').replace(/rgba\(0, 0, 0, /g, 'a').slice(0, 90), contentTop: Math.round(cb.top), filter: cs.filter, grad: cs.backgroundImage.replace(/rgb\((\d+), (\d+), (\d+)\)/g, (m, a, b, c2) => '#' + [a, b, c2].map(n => (+n).toString(16).padStart(2, '0')).join('')).slice(0, 80) }
  }, { wrap: opts.wrap, content: opts.content })
  console.log(String(o).padStart(6), JSON.stringify(r))
}
await browser.close()
