// Usage: node tools/reduced-shots.mjs <url> <width> <height> <selector,selector,...>
// Loads the page with prefers-reduced-motion: reduce and screenshots each selector's element (scrolled into view).
import { chromium } from 'playwright-core'
import { readdirSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const [url, width, height, sels] = process.argv.slice(2)
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
const ctx = await browser.newContext({ viewport: { width: +width, height: +height }, reducedMotion: 'reduce' })
const page = await ctx.newPage()
page.on('pageerror', e => console.log('PAGEERROR', e.message))
await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
await page.waitForTimeout(4000)
mkdirSync('.measure/reduced', { recursive: true })
for (const s of sels.split(',')) {
  const el = page.locator(s).first()
  await el.scrollIntoViewIfNeeded()
  await page.waitForTimeout(600)
  await el.screenshot({ path: `.measure/reduced/${s.replace(/[^\w]+/g, '_')}-${width}.png` })
  console.log(s, JSON.stringify(await el.boundingBox()))
}
await browser.close()
