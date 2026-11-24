// Usage: node tools/light-check.mjs <url> <width> <height> <y,y,...>
// Moves the mouse to the viewport centre at each scroll y and prints the cursor light's opacity and centre.
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const [url, width, height, ys] = process.argv.slice(2)
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
const page = await browser.newPage({ viewport: { width: +width, height: +height } })
await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
await page.waitForTimeout(9000)
for (const y of ys.split(',')) {
  await page.evaluate(v => window.scrollTo(0, v), +y)
  await page.mouse.move(+width / 2 + 100, +height / 2)
  await page.mouse.move(+width / 2, +height / 2, { steps: 5 })
  await page.waitForTimeout(1200)
  console.log(y, await page.evaluate(() => { const l = document.querySelector('.bg-light'), b = l.getBoundingClientRect(); return { op: getComputedStyle(l).opacity, cx: Math.round(b.x + b.width / 2), cy: Math.round(b.y + b.height / 2), tf: getComputedStyle(l).transform.slice(0, 50) } }))
}
await browser.close()
