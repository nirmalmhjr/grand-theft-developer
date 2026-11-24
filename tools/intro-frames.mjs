// Usage: node tools/intro-frames.mjs <url> <width> <height> <outPrefix> <t1,t2,...>
// Waits for the intro (dev builds expose window.__intro), pauses it, seeks to each time (seconds) and screenshots.
// The loader overlay is hidden so the hero itself is visible (the recording also has the loader fading over it).
import { chromium } from 'playwright-core'
import { readdirSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const [url, w, h, prefix, times] = process.argv.slice(2)
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
const page = await browser.newPage({ viewport: { width: +w, height: +h } })
page.on('console', m => { if (m.type() === 'error') console.log('console error:', m.text()) })
page.on('pageerror', e => console.log('page error:', e.message))
await page.goto(url, { waitUntil: 'load' })
await page.waitForFunction(() => window.__intro, null, { timeout: 30000 })
await page.evaluate(() => { window.__intro.timeline.pause(); document.querySelector('.loader')?.style.setProperty('display', 'none') })
mkdirSync('.measure/intro', { recursive: true })
for (const t of times.split(',')) {
  await page.evaluate(t => { window.__intro.timeline.time(+t, false); window.__intro.timeline.eventCallback('onUpdate')?.() }, t)
  await page.waitForTimeout(120)
  await page.screenshot({ path: `.measure/intro/${prefix}-${t}.png` })
}
await browser.close()
