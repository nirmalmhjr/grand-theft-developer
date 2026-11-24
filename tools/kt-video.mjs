// Usage: node tools/kt-video.mjs  (dev server on :5199). Prints the Kathmandu video time and state at scroll offsets.
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.on('pageerror', e => console.log('PAGEERROR', e.message))
page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 200)) })
await page.goto('http://localhost:5199/', { waitUntil: 'networkidle' })
await page.waitForTimeout(9000)
const top = await page.evaluate(() => document.querySelector('.kt').getBoundingClientRect().top + scrollY)
for (const o of [0, 600, 1500, 2400, 3000]) {
  await page.evaluate(v => window.scrollTo(0, v), top + o)
  await page.waitForTimeout(1500)
  console.log(o, await page.evaluate(() => { const v = document.querySelector('.kt-video'); return { t: +v.currentTime.toFixed(2), dur: +v.duration.toFixed(2), rs: v.readyState, src: v.currentSrc.slice(-60), err: v.error?.code } }))
}
await browser.close()
