import { chromium } from 'playwright-core'
import { mkdirSync, readdirSync } from 'node:fs'
// Usage: node tools/intro-swap.mjs <w> <h> <prefix> [url]
// Pixel-diff material: poster box at the last canvas frame (just before the poster fades in) vs the finished poster.
const [w, h, prefix, url = 'http://localhost:5199/'] = process.argv.slice(2)
const executablePath = (() => { const c = process.env.HOME + '/Library/Caches/ms-playwright'; const d = readdirSync(c).filter(x => x.startsWith('chromium-')).sort().pop(); return `${c}/${d}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing` })()
const browser = await chromium.launch({ executablePath })
const page = await browser.newPage({ viewport: { width: +w, height: +h } })
await page.goto(url, { waitUntil: 'load' })
await page.waitForFunction(() => window.__intro, null, { timeout: 30000 })
console.log('intro ready')
await page.evaluate(() => { window.__intro.timeline.pause(); window.__intro.timeline.time(4.13, false); document.querySelector('.loader')?.remove() })
console.log('seeked')
await page.waitForTimeout(200)
const box = await page.locator('.hero-poster').boundingBox()
const clip = { x: box.x, y: box.y, width: box.width, height: box.height }
mkdirSync('.measure/intro', { recursive: true })
await page.screenshot({ path: `.measure/intro/${prefix}-canvas.png`, clip })
console.log('shot1')
await page.evaluate(() => window.__intro.timeline.progress(1, false))
await page.waitForTimeout(1200)
await page.screenshot({ path: `.measure/intro/${prefix}-poster.png`, clip })
console.log(JSON.stringify(clip))
await browser.close()
