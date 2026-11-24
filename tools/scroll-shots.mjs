// Usage: node tools/scroll-shots.mjs <url> <width> <height> <y,y,y,...> [--out=name] [--wait=14000] [--dump=sel1;sel2]
// Loads the page, waits for the intro, scrolls to each y (px or "NNvh") and saves a screenshot. --dump prints
// each selector's viewport box, opacity, transform and filter at every stop.
import { chromium } from 'playwright-core'
import { readdirSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const opts = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')))
const [url, width, height, ys] = args.filter(a => !a.startsWith('--'))
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const executablePath = join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')
const browser = await chromium.launch({ executablePath })
const page = await browser.newPage({ viewport: { width: +width, height: +height } })
page.on('pageerror', e => console.log('PAGEERROR', e.message))
page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 200)) })
await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
await page.waitForTimeout(+(opts.wait || 14000))
mkdirSync('.measure/scroll', { recursive: true })
const sels = opts.dump ? opts.dump.split(';') : []
for (const y of ys.split(',')) {
  const px = y.endsWith('vh') ? Math.round(parseFloat(y) / 100 * +height) : +y
  await page.evaluate(v => window.scrollTo(0, v), px)
  await page.waitForTimeout(1600)
  await page.screenshot({ path: `.measure/scroll/${opts.out || 'shot'}-${width}-${px}.png` })
  for (const s of sels) {
    const r = await page.evaluate(sel => [...document.querySelectorAll(sel)].slice(0, 3).map(el => {
      const b = el.getBoundingClientRect(), cs = getComputedStyle(el)
      return `${b.x.toFixed(0)},${b.y.toFixed(0)} ${b.width.toFixed(0)}x${b.height.toFixed(0)} op${(+cs.opacity).toFixed(2)} vis:${cs.visibility} tf:${cs.transform.slice(0, 40)} f:${cs.filter.slice(0, 20)}`
    }), s)
    console.log(px, s, r.join(' | '))
  }
}
console.log('scrollHeight', await page.evaluate(() => document.documentElement.scrollHeight))
await browser.close()
