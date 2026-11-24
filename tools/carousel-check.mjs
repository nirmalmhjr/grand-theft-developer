// Usage: node tools/carousel-check.mjs <url> <width,width,...>
// Prints every carousel's column boxes, gap and pager visibility at each width (checks the shared Carousel).
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const [url, widths] = process.argv.slice(2)
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
for (const w of widths.split(',')) {
  const page = await browser.newPage({ viewport: { width: +w, height: 900 } })
  await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
  await page.waitForTimeout(500)
  const r = await page.evaluate(() => [...document.querySelectorAll('.car')].map(c => {
    const cols = [...c.querySelectorAll('.car-col')]
    const p = c.nextElementSibling
    return { cls: c.className.split(' ').slice(-1)[0], cols: cols.map(e => [e.offsetLeft - c.offsetLeft, e.offsetWidth, e.offsetHeight]), aspect: +(cols[0].offsetWidth / cols[0].offsetHeight).toFixed(3), dots: p.querySelectorAll('.car-dot').length, pager: getComputedStyle(p).display, overflow: getComputedStyle(c).overflowX }
  }))
  console.log(w, JSON.stringify(r))
  await page.close()
}
await browser.close()
